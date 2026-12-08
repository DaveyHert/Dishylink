import { createHash } from "node:crypto";
import { mkdirSync, realpathSync, rmSync, unlinkSync } from "node:fs";
import { createConnection, createServer, type Server } from "node:net";
import { join } from "node:path";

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

const idOf = (path: string) => createHash("sha256").update(path).digest("hex").slice(0, 32);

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
  // /tmp rather than os.tmpdir(): a launchd job and a terminal can be given
  // different temp directories, and both must find the same socket.
  const shared = `/tmp/dishylink-collector-${idOf(real)}.sock`;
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
  mkdirSync(dataDir, { recursive: true });
  const [primary, ...fallbacks] = lockAddresses(dataDir);
  let address = primary;
  let server: Server;
  try {
    server = await claim(primary, dataDir);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code ?? "";
    if (!fallbacks.length || !NO_SOCKETS_HERE.has(code)) throw error;
    address = fallbacks[0];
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

async function claim(address: string, dataDir: string): Promise<Server> {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await listen(address);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EADDRINUSE") throw error;
      if (await answers(address)) {
        throw new CollectorBusyError(`another collector already owns ${dataDir}`);
      }
      // Its owner ended without closing it (a crash, a forced quit, power loss).
      // A named pipe vanishes with its owner, so only a socket file is left over.
      if (process.platform !== "win32") {
        try {
          unlinkSync(address);
        } catch (unlinkError) {
          if ((unlinkError as NodeJS.ErrnoException).code !== "ENOENT") throw unlinkError;
        }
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
    const socket = createConnection(address);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("error", (error: NodeJS.ErrnoException) => {
      if (error.code === "ECONNREFUSED" || error.code === "ENOENT") resolve(false);
      else reject(error);
    });
  });
}
