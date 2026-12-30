import { describe, expect, it } from "vitest";
import { GrpcWebError, grpcWebUnaryCall } from "./grpcWeb";
import { routerFailureKind } from "./routerEndpoint";

function frame(flag: number, payload: Uint8Array): Uint8Array {
  const bytes = new Uint8Array(5 + payload.length);
  bytes[0] = flag;
  new DataView(bytes.buffer).setUint32(1, payload.length, false);
  bytes.set(payload, 5);
  return bytes;
}

const trailers = (text: string) => frame(0x80, new TextEncoder().encode(text));

async function failure(body: BodyInit, init?: ResponseInit): Promise<GrpcWebError> {
  const call = grpcWebUnaryCall("http://192.168.1.1:9001/x", new Uint8Array(), undefined, {
    fetch: async () => new Response(body, init),
  });
  return call.then(
    () => expect.unreachable("the call should have failed"),
    (error: GrpcWebError) => error,
  );
}

describe("a reply that is not a message", () => {
  it.each([
    ["a web page", "<!DOCTYPE html><html><body>Log in</body></html>"],
    ["an empty page", ""],
  ])("is not taken for a gRPC device's when it is %s", async (_name, body) => {
    const error = await failure(body);
    expect(error).toBeInstanceOf(GrpcWebError);
    expect(error.httpStatus).toBe(200);
    expect(routerFailureKind(error)).toBe("other");
  });

  it.each<[string, BodyInit, ResponseInit | undefined]>([
    ["an error in the headers", "", { headers: { "grpc-status": "7" } }],
    ["an error in the trailers", trailers("grpc-status: 7\r\n") as BodyInit, undefined],
    ["a success with no message, in the headers", "", { headers: { "grpc-status": "0" } }],
    ["a success with no message", trailers("grpc-status: 0\r\n") as BodyInit, undefined],
  ])("is a gRPC device's when it is %s", async (_name, body, init) => {
    const error = await failure(body, init);
    expect(error.httpStatus).toBeUndefined();
    expect(routerFailureKind(error)).toBe("answered");
  });

  it("rejects a truncated frame instead of returning partial payload bytes", async () => {
    const truncated = new Uint8Array([0, 0, 0, 0, 10, 1, 2, 3]);
    const error = await failure(truncated, { headers: { "grpc-status": "0" } });
    expect(error).toBeInstanceOf(GrpcWebError);
    expect(error.grpcStatus).toBe(2);
    expect(error.message).toContain("truncated");
  });

  it("rejects trailing bytes shorter than a 5-byte frame header", async () => {
    const data = frame(0x00, new Uint8Array([1, 2]));
    const withTrailing = new Uint8Array(data.length + 2);
    withTrailing.set(data);
    withTrailing.set([0xde, 0xad], data.length);
    const error = await failure(withTrailing, { headers: { "grpc-status": "0" } });
    expect(error).toBeInstanceOf(GrpcWebError);
    expect(error.grpcStatus).toBe(2);
    expect(error.message).toContain("truncated");
  });

  it("rejects compressed gRPC-Web frames rather than passing compressed bytes to protobuf", async () => {
    const compressed = frame(0x01, new Uint8Array([1, 2, 3]));
    const error = await failure(compressed, { headers: { "grpc-status": "0" } });
    expect(error).toBeInstanceOf(GrpcWebError);
    expect(error.grpcStatus).toBe(12);
    expect(error.message).toContain("compressed");
  });

  it("rejects a data frame with no grpc-status in headers or trailers", async () => {
    const dataOnly = frame(0x00, new Uint8Array([1, 2, 3]));
    const error = await failure(dataOnly);
    expect(error).toBeInstanceOf(GrpcWebError);
    expect(error.httpStatus).toBe(200);
  });

  it("falls back to raw text when grpc-message has malformed percent-encoding", async () => {
    const error = await failure("", {
      headers: { "grpc-status": "13", "grpc-message": "bad%ZZescape" },
    });
    expect(error.grpcStatus).toBe(13);
    expect(error.message).toContain("bad%ZZescape");
  });
});
