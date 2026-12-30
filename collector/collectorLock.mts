import { createHash } from "node:crypto";
import {
  closeSync,
  constants as fsConstants,
  lstatSync,
  mkdirSync,
  openSync,
  realpathSync,
  rmSync,
  statSync,
  unlinkSync,
} from "node:fs";
import { createConnection, createServer, type Server } from "node:net";
import { dirname, join } from "node:path";

/**
 * Raised when a live collector already owns the data directory.
 *
 * Its own module so a host can catch it without importing the recorder whose
 * loading is what raises it — a module that throws while evaluating never
 * exposes its exports.
 */
export class CollectorBusyError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "CollectorBusyError";
  }
}

// One collector owns a data directory by listening on a local socket tied to it:
// a Unix socket in the directory, or a named pipe on Windows. Ownership lasts
// exactly as long as the owner's process, because the OS stops the socket
// answering the moment that process ends, however it ends. A starter that finds
// one answering is refused; one that finds a dead socket file takes it over.
// Liveness never rests on a pid: pids are reused, belong to other users, and are
// 1 in every container.

/** What earlier versions locked the directory with. Removed once the socket is held. */
const LEGACY_PIDFILE = "historian.lock";

const SOCKET_NAME = "collector.sock";

/** sun_path is 104 bytes on macOS and 108 on Linux, each including the terminator. */
const MAX_SOCKET_PATH_BYTES = 103;

/** Codes for a location that cannot hold a socket at all, rather than one already in use. */
const NO_SOCKETS_HERE = new Set(["EACCES", "EPERM", "ENOTSUP", "EOPNOTSUPP", "EROFS"]);

const PROBE_TIMEOUT_MS = 1_000;
const STALE_RECLAIM_MS = 5_000;

const idOf = (path: string) => createHash("sha256").update(path).digest("hex").slice(0, 32);

function sharedSocketDir(): string {
  const uid = typeof process.getuid === "function" ? process.getuid() : 0;
  return `/tmp/dishylink-collector-${uid}`;
}

function ensurePrivateSocketDir(dir: string): void {
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (typeof process.getuid === "function") {
    const info = lstatSync(dir);
    if (!info.isDirectory() || info.isSymbolicLink() || info.uid !== process.getuid()) {
      throw new Error(`refusing untrusted socket directory ${dir}`);
    }
  }
}

/**
 * Where a collector for `dataDir` listens, in the order to try. Derived from the
 * directory's real path alone, so every process that records there, however it
 * names the directory and whatever its environment, arrives at the same address.
 */
export function lockAddresses(dataDir: string): string[] {
  const real = realpathSync(dataDir);
  if (process.platform === "win32") {
    // Windows paths are case-insensitive; one directory must give one pipe.
    return [`\\\\.\\pipe\\dishylink-collector-${idOf(real.toLowerCase())}`];
  }
  // Per-user 0700 dir under /tmp so launchd and a terminal find the same socket
  // without exposing a predictable filename in world-writable /tmp to other users.
  const shared = join(sharedSocketDir(), `${idOf(real)}.sock`);
  const inside = join(real, SOCKET_NAME);
  return Buffer.byteLength(inside) <= MAX_SOCKET_PATH_BYTES ? [inside, shared] : [shared];
}

export interface DataDirLock {
  address: string;
  release(): void;
}

/**
 * Make this process the only collector writing to `dataDir`.
 *
 * @throws CollectorBusyError when another live collector owns it.
 */
export async function lockDataDir(dataDir: string): Promise<DataDirLock> {
  mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  const [primary, ...fallbacks] = lockAddresses(dataDir);
  let address = primary;
  let server: Server;
  try {
    if (process.platform !== "win32" && primary.startsWith("/tmp/dishylink-collector-")) {
      ensurePrivateSocketDir(dirname(primary));
    }
    server = await claim(primary, dataDir);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code ?? "";
    if (!fallbacks.length || !NO_SOCKETS_HERE.has(code)) throw error;
    address = fallbacks[0];
    if (process.platform !== "win32") ensurePrivateSocketDir(dirname(address));
    server = await claim(address, dataDir);
  }
  rmSync(join(dataDir, LEGACY_PIDFILE), { force: true });

  // Closing removes the socket file, so a clean exit leaves nothing to reclaim.
  const close = () => server.close();
  process.once("exit", close);
  return {
    address,
    release() {
      process.off("exit", close);
      close();
    },
  };
}

/** Acquire a short-lived atomic reclaim guard so two concurrent starters cannot
 *  both probe a stale socket, let starter A bind, and have starter B unlink A's
 *  brand-new live socket. */
function tryAcquireReclaimGuard(guardPath: string): boolean {
  const noFollow = typeof fsConstants.O_NOFOLLOW === "number" ? fsConstants.O_NOFOLLOW : 0;
  try {
    const fd = openSync(
      guardPath,
      fsConstants.O_CREAT | fsConstants.O_EXCL | fsConstants.O_WRONLY | noFollow,
      0o600,
    );
    closeSync(fd);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    try {
      if (Date.now() - statSync(guardPath).mtimeMs > STALE_RECLAIM_MS) {
        rmSync(guardPath, { force: true });
      }
    } catch {
      // already gone
    }
    return false;
  }
}

async function claim(address: string, dataDir: string): Promise<Server> {
  const guardPath = `${address}.reclaim`;
  for (let attempt = 0; attempt < 10; attempt++) {
    try {
      return await listen(address);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EADDRINUSE") throw error;
      if (await answers(address)) {
        throw new CollectorBusyError(`another collector already owns ${dataDir}`);
      }
      if (process.platform === "win32") {
        await new Promise((wait) => setTimeout(wait, 25));
        continue;
      }
      if (!tryAcquireReclaimGuard(guardPath)) {
        await new Promise((wait) => setTimeout(wait, 25));
        continue;
      }
      try {
        // Re-check under the reclaim guard before unlinking anything.
        if (await answers(address)) {
          throw new CollectorBusyError(`another collector already owns ${dataDir}`);
        }
        try {
          unlinkSync(address);
        } catch (unlinkError) {
          if ((unlinkError as NodeJS.ErrnoException).code !== "ENOENT") throw unlinkError;
        }
        return await listen(address);
      } finally {
        rmSync(guardPath, { force: true });
      }
    }
  }
  throw new Error(`could not claim ${dataDir}`);
}

function listen(address: string): Promise<Server> {
  return new Promise((resolve, reject) => {
    // Nothing is exchanged: a connection being accepted is the whole answer.
    const server = createServer((socket) => socket.end());
    server.once("error", reject);
    server.listen(address, () => {
      server.off("error", reject);
      // The lock must never be what keeps a process running.
      server.unref();
      resolve(server);
    });
  });
}

/** True when a live process accepts connections at `address`. */
function answers(address: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    const socket = createConnection(address);
    const timer = setTimeout(() => {
      socket.destroy();
      // A hung socket is treated as live so we never unlink a stalled owner.
      finish(() => resolve(true));
    }, PROBE_TIMEOUT_MS);
    socket.once("connect", () => {
      socket.destroy();
      finish(() => resolve(true));
    });
    socket.once("error", (error: NodeJS.ErrnoException) => {
      if (error.code === "ECONNREFUSED" || error.code === "ENOENT") finish(() => resolve(false));
      else if (error.code === "EAGAIN") finish(() => resolve(true));
      else finish(() => reject(error));
    });
  });
}
