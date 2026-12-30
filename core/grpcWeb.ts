// Minimal grpc-web unary transport over fetch.
//
// grpc-web wire format: each frame is a 1-byte flag + 4-byte big-endian
// length + payload. Flag 0x00 = protobuf message, 0x80 = text trailers
// ("grpc-status: 0\r\n..."). A unary call sends one message frame and
// receives one message frame followed by a trailers frame (or, on errors,
// the status arrives as HTTP headers with no body).

const MESSAGE_FRAME = 0x00;
const TRAILERS_FRAME = 0x80;
const COMPRESSED_FLAG = 0x01;
const MAX_RESPONSE_BYTES = 16 * 1024 * 1024;

export class GrpcWebError extends Error {
  constructor(
    public readonly grpcStatus: number,
    grpcMessage: string,
    /** Set when the reply carried no gRPC status, whether it failed or was an
     *  ordinary web page: whatever answered does not speak gRPC-web, so it is not
     *  a Starlink device. */
    public readonly httpStatus?: number,
  ) {
    super(`grpc-web call failed (status ${grpcStatus}): ${grpcMessage}`);
    this.name = "GrpcWebError";
  }
}

function encodeFrame(messageBytes: Uint8Array): Uint8Array {
  const frame = new Uint8Array(5 + messageBytes.length);
  frame[0] = MESSAGE_FRAME;
  new DataView(frame.buffer).setUint32(1, messageBytes.length, false);
  frame.set(messageBytes, 5);
  return frame;
}

function safeDecodeMessage(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseStatusNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const parsed = Number(trimmed);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : null;
}

function parseTrailers(trailerText: string): { status: number | null; message: string } {
  let status: number | null = null;
  let message = "";
  for (const line of trailerText.split(/\r?\n/)) {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) continue;
    const key = line.slice(0, separatorIndex).trim().toLowerCase();
    const value = line.slice(separatorIndex + 1).trim();
    if (key === "grpc-status") status = parseStatusNumber(value);
    if (key === "grpc-message") message = safeDecodeMessage(value);
  }
  return { status, message };
}

export interface GrpcWebCallBytes {
  requestBytes: number;
  responseBytes: number;
}

/** "HTTP/1.1 200 OK\r\n" and the blank line that ends a header block. */
const STATUS_LINE_BYTES = 17;

/** Read rather than assumed: undici, Chromium's fetch and Electron's net.fetch
 *  each send a different set, so a constant measured on one decays on the rest. */
function headerBytes(headers: Headers): number {
  let total = 0;
  headers.forEach((value, name) => {
    total += name.length + value.length + 4;
  });
  return total;
}

/** Perform a unary grpc-web call and return the response message bytes. */
export async function grpcWebUnaryCall(
  methodUrl: string,
  requestBytes: Uint8Array,
  abortSignal?: AbortSignal,
  options: {
    fetch?: typeof fetch;
    headers?: Record<string, string>;
    /** Only the headers we set are visible, so the client's own and the TCP/IP
     *  framing below the socket are a known few-percent undercount. */
    onBytes?: (bytes: GrpcWebCallBytes) => void;
  } = {},
): Promise<Uint8Array> {
  const doFetch = options.fetch ?? fetch;
  const requestHeaders = {
    "Content-Type": "application/grpc-web+proto",
    "X-Grpc-Web": "1",
    ...options.headers,
  };
  const requestFrame = encodeFrame(requestBytes);
  const httpResponse = await doFetch(methodUrl, {
    method: "POST",
    headers: requestHeaders,
    body: requestFrame as unknown as BodyInit,
    signal: abortSignal ?? null,
  });
  const reportBytes = (responseBodyBytes: number): void =>
    options.onBytes?.({
      requestBytes:
        requestFrame.length +
        headerBytes(new Headers(requestHeaders)) +
        methodUrl.length +
        STATUS_LINE_BYTES,
      responseBytes: responseBodyBytes + headerBytes(httpResponse.headers) + STATUS_LINE_BYTES,
    });

  // Trailers-only responses carry the status in HTTP headers.
  const rawHeaderStatus = httpResponse.headers.get("grpc-status");
  const headerStatus = rawHeaderStatus === null ? null : parseStatusNumber(rawHeaderStatus);
  if (headerStatus !== null && headerStatus !== 0) {
    reportBytes(0);
    throw new GrpcWebError(
      headerStatus,
      safeDecodeMessage(httpResponse.headers.get("grpc-message") ?? "unknown error"),
    );
  }
  if (!httpResponse.ok) {
    reportBytes(0);
    throw new GrpcWebError(
      httpResponse.status === 401 || httpResponse.status === 403 ? 16 : 2,
      `HTTP ${httpResponse.status}`,
      httpResponse.status,
    );
  }

  const contentLength = Number(httpResponse.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_BYTES) {
    throw new GrpcWebError(8, "grpc-web response exceeded maximum size");
  }

  const body = new Uint8Array(await httpResponse.arrayBuffer());
  if (body.length > MAX_RESPONSE_BYTES) {
    throw new GrpcWebError(8, "grpc-web response exceeded maximum size");
  }
  reportBytes(body.length);
  let responseMessage: Uint8Array | null = null;
  let hasGrpcStatus = headerStatus !== null;
  let readOffset = 0;
  while (readOffset + 5 <= body.length) {
    const frameFlag = body[readOffset];
    const frameLength = new DataView(body.buffer, body.byteOffset + readOffset + 1, 4).getUint32(
      0,
      false,
    );
    if (readOffset + 5 + frameLength > body.length) {
      throw new GrpcWebError(
        2,
        "truncated grpc-web frame",
        hasGrpcStatus ? undefined : httpResponse.status,
      );
    }
    const framePayload = body.subarray(readOffset + 5, readOffset + 5 + frameLength);
    readOffset += 5 + frameLength;

    if (frameFlag & COMPRESSED_FLAG) {
      throw new GrpcWebError(12, "compressed grpc-web frames are not supported");
    }
    if (frameFlag === MESSAGE_FRAME) {
      responseMessage = framePayload;
    } else if (frameFlag === TRAILERS_FRAME) {
      const trailers = parseTrailers(new TextDecoder().decode(framePayload));
      if (trailers.status !== null) {
        hasGrpcStatus = true;
        if (trailers.status !== 0) throw new GrpcWebError(trailers.status, trailers.message);
      }
    }
  }

  if (readOffset !== body.length) {
    throw new GrpcWebError(
      2,
      "truncated grpc-web frame header",
      hasGrpcStatus ? undefined : httpResponse.status,
    );
  }

  if (responseMessage === null) {
    throw new GrpcWebError(
      2,
      "response contained no message frame",
      hasGrpcStatus ? undefined : httpResponse.status,
    );
  }
  if (!hasGrpcStatus) {
    throw new GrpcWebError(2, "response missing grpc-status trailer", httpResponse.status);
  }
  return responseMessage;
}
