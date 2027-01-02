import { describe, expect, it } from "vitest";
import { isLocalHostHeader, isLocalOrigin } from "./localOrigin.mts";

describe("isLocalOrigin", () => {
  it("allows loopback, RFC1918, CGNAT, ULA, and local DNS names", () => {
    expect(isLocalOrigin(undefined)).toBe(true);
    expect(isLocalOrigin("http://localhost:5173")).toBe(true);
    expect(isLocalOrigin("http://127.0.0.1:8080")).toBe(true);
    expect(isLocalOrigin("http://[::1]:8080")).toBe(true);
    expect(isLocalOrigin("http://192.168.1.50:8080")).toBe(true);
    expect(isLocalOrigin("http://10.0.0.5:8080")).toBe(true);
    expect(isLocalOrigin("http://172.16.0.10:8080")).toBe(true);
    expect(isLocalOrigin("http://100.64.1.2:8080")).toBe(true);
    expect(isLocalOrigin("http://[fd00::1]:8080")).toBe(true);
    expect(isLocalOrigin("http://raspberrypi:8080")).toBe(true);
    expect(isLocalOrigin("http://nas.local:8080")).toBe(true);
    expect(isLocalOrigin("app://bundle")).toBe(true);
  });

  it("rejects public domains spoofing private IP prefixes", () => {
    expect(isLocalOrigin("https://10.example.com")).toBe(false);
    expect(isLocalOrigin("https://127.example.com")).toBe(false);
    expect(isLocalOrigin("https://192.168.example.com")).toBe(false);
    expect(isLocalOrigin("https://172.16.example.com")).toBe(false);
    expect(isLocalOrigin("https://100.64.example.com")).toBe(false);
    expect(isLocalOrigin("https://169.254.example.com")).toBe(false);
  });

  it("rejects public IPv6 literals, Tailscale Funnel ts.net, and file:// / null origins", () => {
    expect(isLocalOrigin("https://[2606:4700:4700::1111]")).toBe(false);
    expect(isLocalOrigin("https://[2001:4860:4860::8888]")).toBe(false);
    expect(isLocalOrigin("https://attacker.ts.net")).toBe(false);
    expect(isLocalOrigin("file:///Users/victim/evil.html")).toBe(false);
    expect(isLocalOrigin("null")).toBe(false);
    expect(isLocalOrigin("chrome-extension://abcdefghijklmnop")).toBe(false);
  });
});

describe("isLocalHostHeader", () => {
  it("accepts loopback and LAN hosts while rejecting public domains", () => {
    expect(isLocalHostHeader("localhost:8080")).toBe(true);
    expect(isLocalHostHeader("127.0.0.1:8080")).toBe(true);
    expect(isLocalHostHeader("[::1]:8080")).toBe(true);
    expect(isLocalHostHeader("192.168.1.50:8080")).toBe(true);
    expect(isLocalHostHeader("evil.com")).toBe(false);
    expect(isLocalHostHeader("10.attacker.com:8080")).toBe(false);
    expect(isLocalHostHeader("[2606:4700:4700::1111]:8080")).toBe(false);
    expect(isLocalHostHeader(undefined)).toBe(false);
  });
});
