// A data directory has one writer for exactly as long as that writer's process
// lives: a second collector is refused, and nothing a dead one leaves behind
// (a socket file, an old pidfile naming a reused pid) blocks the next start.

import { afterEach, describe, expect, it } from "vitest";
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  CollectorBusyError,
  lockAddresses,
  lockDataDir,
  type DataDirLock,
} from "./collectorLock.mts";

const dirs: string[] = [];
const locks: DataDirLock[] = [];
const children: ChildProcess[] = [];

function tempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "dl-lock-"));
  dirs.push(dir);
  return dir;
}

async function lock(dir: string): Promise<DataDirLock> {
  const held = await lockDataDir(dir);
  locks.push(held);
  return held;
}

const serve = (address: string) =>
  `require("node:net").createServer((s) => s.end()).listen(${JSON.stringify(address)}, () => console.log("ready"))`;

/** Another process listening at `address`, the way a live collector does. */
function liveOwner(address: string): Promise<ChildProcess> {
  const child = spawn(process.execPath, ["-e", serve(address)], {
    stdio: ["ignore", "pipe", "inherit"],
  });
  children.push(child);
  return new Promise((resolve, reject) => {
    child.stdout?.once("data", () => resolve(child));
    child.once("exit", (code) => reject(new Error(`owner exited early (${code})`)));
  });
}

/** An owner killed outright, which never gets to remove its socket file. */
function killedOwner(address: string): void {
  spawnSync(process.execPath, [
    "-e",
    `${serve(address)}.on("listening", () => process.kill(process.pid, "SIGKILL"))`,
  ]);
}

const exited = (child: ChildProcess) =>
  new Promise<void>((resolve) => {
    if (child.exitCode !== null || child.signalCode !== null) resolve();
    else child.once("exit", () => resolve());
  });

afterEach(() => {
  for (const held of locks.splice(0)) held.release();
  for (const child of children.splice(0)) child.kill("SIGKILL");
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe.skipIf(process.platform === "win32")("lockDataDir", () => {
  it("refuses a second collector while the first holds the folder, and allows one after", async () => {
    const dir = tempDir();
    const first = await lock(dir);
    await expect(lockDataDir(dir)).rejects.toBeInstanceOf(CollectorBusyError);
    first.release();
    await expect(lock(dir)).resolves.toBeDefined();
  });

  it("refuses while a collector in another process owns the folder", async () => {
    const dir = tempDir();
    const owner = await liveOwner(lockAddresses(dir)[0]);
    await expect(lockDataDir(dir)).rejects.toBeInstanceOf(CollectorBusyError);
    owner.kill("SIGKILL");
    await exited(owner);
    await expect(lock(dir)).resolves.toBeDefined();
  });

  it("takes over the socket a killed collector left behind", async () => {
    const dir = tempDir();
    const address = lockAddresses(dir)[0];
    killedOwner(address);
    expect(existsSync(address)).toBe(true);
    await expect(lock(dir)).resolves.toMatchObject({ address });
  });

  it("starts despite an old pidfile naming a live process, and removes it", async () => {
    const dir = tempDir();
    const pidfile = join(dir, "historian.lock");
    // This process and pid 1 (another user's) are both alive; neither is a collector.
    for (const pid of [process.pid, 1]) {
      writeFileSync(pidfile, String(pid));
      const held = await lock(dir);
      expect(existsSync(pidfile)).toBe(false);
      held.release();
    }
  });

  it("removes its socket file on release", async () => {
    const dir = tempDir();
    const held = await lock(dir);
    expect(existsSync(held.address)).toBe(true);
    held.release();
    expect(existsSync(held.address)).toBe(false);
  });

  it("gives one folder one address, whatever path names it", async () => {
    const dir = tempDir();
    const alias = join(tempDir(), "alias");
    symlinkSync(dir, alias);
    expect(lockAddresses(alias)).toEqual(lockAddresses(dir));
    await lock(dir);
    await expect(lockDataDir(alias)).rejects.toBeInstanceOf(CollectorBusyError);
  });

  it("listens at a shared address when the folder's path is too long for a socket", async () => {
    const dir = join(tempDir(), "a-folder-name-long-enough".repeat(4));
    mkdirSync(dir);
    const [address] = lockAddresses(dir);
    expect(address.startsWith("/tmp/dishylink-collector-")).toBe(true);
    await lock(dir);
    await expect(lockDataDir(dir)).rejects.toBeInstanceOf(CollectorBusyError);
  });
});
