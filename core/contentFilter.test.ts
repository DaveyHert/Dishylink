import { describe, expect, it } from "vitest";
import { CONTENT_FILTER_SERVERS, contentFilterFor } from "./contentFilter";
import { MAX_NAMESERVERS, normalizeNameservers } from "./routerConfigUpdate";

describe("contentFilterFor", () => {
  it("reads the router's own servers as no filter", () => {
    expect(contentFilterFor([])).toBe("off");
  });

  it("recognises each filter in any order", () => {
    expect(contentFilterFor(CONTENT_FILTER_SERVERS.malware)).toBe("malware");
    expect(contentFilterFor([...CONTENT_FILTER_SERVERS.malwareAndAdult].reverse())).toBe(
      "malwareAndAdult",
    );
  });

  it("recognises a filter set without its IPv6 servers", () => {
    expect(contentFilterFor(["1.1.1.3", "1.0.0.3"])).toBe("malwareAndAdult");
  });

  it("recognises an IPv6 server spelled out in full", () => {
    expect(contentFilterFor(["1.1.1.2", "2606:4700:4700:0000:0000:0000:0000:1112"])).toBe(
      "malware",
    );
  });

  it("leaves anyone's own servers alone, mixed lists included", () => {
    expect(contentFilterFor(["9.9.9.9"])).toBeNull();
    expect(contentFilterFor(["1.1.1.1", "1.0.0.1"])).toBeNull();
    expect(contentFilterFor(["1.1.1.3", "8.8.8.8"])).toBeNull();
    expect(contentFilterFor(["1.1.1.2", "1.1.1.3"])).toBeNull();
  });
});

describe("CONTENT_FILTER_SERVERS", () => {
  it.each(Object.values(CONTENT_FILTER_SERVERS))("is a list the router accepts", (...servers) => {
    const list = servers.flat();
    expect(list.length).toBeLessThanOrEqual(MAX_NAMESERVERS);
    expect(normalizeNameservers(list)).toEqual(list);
  });
});
