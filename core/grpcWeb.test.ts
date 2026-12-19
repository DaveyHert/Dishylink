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
});
