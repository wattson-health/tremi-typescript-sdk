/** Consume the organization's best-effort feed using the SDK's bearer credential. */
import {
  type AuthenticateFrame,
  type ResourceChangedFrame,
  type ErrorFrame,
  type ServerFrame,
  isAuthenticateFrame,
  isServerFrame,
  wireTypes,
} from "./events-protocol";

export type TremiResourceChanged = ResourceChangedFrame;

type Callback = () => void | Promise<void>;
type Subscriber = {
  event: (event: TremiResourceChanged) => void | Promise<void>;
  onReady?: Callback;
  onError?: (error: TremiEventError) => void;
};

import { resolveApiOrigin } from "./tremi-environment";

export class TremiEventError extends Error {
  constructor(public readonly code: ErrorFrame["code"]) {
    super(`Tremi events connection failed (${code})`);
    this.name = "TremiEventError";
  }
}

function socketUrl(origin: string): URL {
  const url = new URL("/ws/api/public/v1/events/", origin);
  url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
  return url;
}

function parseFrame(data: unknown): ServerFrame | undefined {
  if (typeof data !== "string") return;
  try {
    const frame: unknown = JSON.parse(data);
    if (isServerFrame(frame)) return frame;
  } catch {
    return;
  }
}

function waitToRetry(signal: AbortSignal, attempt: number): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve();
    const finish = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    };
    const timer = setTimeout(
      finish,
      Math.random() * Math.min(30_000, 500 * 2 ** attempt),
    );
    signal.addEventListener("abort", finish, { once: true });
  });
}

export class TremiEvents {
  private subscriptions = new Set<Subscriber>();
  private controller?: AbortController;
  private ready?: AbortSignal;

  constructor(
    private readonly getBaseUrl: () => Promise<string | undefined>,
    private readonly getToken: () => Promise<string | undefined>,
  ) {}

  onEvent(
    event: Subscriber["event"],
    options: Pick<Subscriber, "onReady" | "onError"> = {},
  ): () => void {
    const subscriber = { event, ...options };
    const subscriptions = this.subscriptions;
    subscriptions.add(subscriber);
    if (this.controller === undefined) {
      this.controller = new AbortController();
      void this.run(this.controller.signal);
    } else if (this.ready) {
      const { ready } = this;
      queueMicrotask(() => {
        if (this.ready === ready)
          this.invoke(ready, subscriber, subscriber.onReady);
      });
    }
    return () => {
      if (
        subscriptions.delete(subscriber) &&
        this.subscriptions === subscriptions &&
        !subscriptions.size
      )
        this.close();
    };
  }

  /** Stop the socket, retries, and listener callbacks. A later listener can open a new feed. */
  close(): void {
    this.controller?.abort();
    this.controller = undefined;
    this.subscriptions.clear();
    this.ready = undefined;
  }

  private report(
    signal: AbortSignal,
    subscriber: Subscriber,
    error: TremiEventError,
    subscriptions = this.subscriptions,
  ): void {
    if (signal.aborted || !subscriptions.has(subscriber)) return;
    try {
      subscriber.onError?.(error);
    } catch {
      // User error handlers cannot stop delivery to other listeners.
    }
  }

  private invoke(
    signal: AbortSignal,
    subscriber: Subscriber,
    callback: Callback | undefined,
  ): void {
    if (!callback || !this.subscriptions.has(subscriber)) return;
    Promise.resolve()
      .then(() => {
        if (!signal.aborted && this.subscriptions.has(subscriber))
          return callback();
      })
      .catch(() =>
        this.report(signal, subscriber, new TremiEventError("unavailable")),
      );
  }

  private async getConnectionParameters(): Promise<[URL, AuthenticateFrame]> {
    let baseUrl: string | undefined;
    let token: string | undefined;
    try {
      [baseUrl, token] = await Promise.all([
        this.getBaseUrl(),
        this.getToken(),
      ]);
    } catch {
      throw new TremiEventError("unavailable");
    }

    let url: URL;
    try {
      url = socketUrl(resolveApiOrigin(token, baseUrl));
    } catch {
      throw new TremiEventError("invalid_message");
    }
    const auth = { type: wireTypes.AuthenticateFrame, api_key: token };
    if (!isAuthenticateFrame(auth))
      throw new TremiEventError("authentication_failed");
    return [url, auth];
  }

  private async run(signal: AbortSignal): Promise<void> {
    let attempt = 0;
    while (!signal.aborted) {
      try {
        const [url, auth] = await this.getConnectionParameters();
        if (signal.aborted) return;
        await this.open(signal, url, auth, () => {
          attempt = 0;
        });
      } catch (error) {
        if (signal.aborted) return;
        if (error instanceof TremiEventError) {
          // A callback can replace the credential while other old listeners
          // still need the failure from their original connection.
          const failed = this.subscriptions;
          this.subscriptions = new Set();
          this.controller = undefined;
          this.ready = undefined;
          for (const subscriber of [...failed])
            this.report(signal, subscriber, error, failed);
          return;
        }
      }
      if (signal.aborted) return;
      await waitToRetry(signal, attempt);
      attempt = Math.min(attempt + 1, 6);
    }
  }

  private open(
    signal: AbortSignal,
    url: URL,
    auth: AuthenticateFrame,
    resetBackoff: Callback,
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const socket = new WebSocket(url);
      const connection = new AbortController();
      const timer = setTimeout(() => finish(), 10_000);
      const finish = (error?: TremiEventError) => {
        if (connection.signal.aborted) return;
        connection.abort();
        if (this.ready === connection.signal) this.ready = undefined;
        clearTimeout(timer);
        signal.removeEventListener("abort", abort);
        socket.removeEventListener("open", authenticate);
        socket.removeEventListener("message", receive);
        socket.removeEventListener("close", closed);
        if (socket.readyState < WebSocket.CLOSING) socket.close();
        if (error) reject(error);
        else resolve();
      };
      const abort = () => finish();
      const authenticate = () => {
        // Standard WebSockets reject redirects. Also check the endpoint before
        // sending the first frame when a caller provides a WebSocket polyfill.
        if (socket.url !== url.href) {
          finish(new TremiEventError("invalid_message"));
          return;
        }
        socket.send(JSON.stringify(auth));
      };
      const closed = ({ code }: CloseEvent) => {
        if (code === 4401) finish(new TremiEventError("authentication_failed"));
        else if (code === 4400) finish(new TremiEventError("invalid_message"));
        else if (code === 4403) finish(new TremiEventError("unavailable"));
        else finish();
      };
      const receive = ({ data }: MessageEvent) => {
        const frame = parseFrame(data);
        if (!frame) return;
        if (frame.type === wireTypes.ErrorFrame) {
          finish(new TremiEventError(frame.code));
        } else if (frame.type === wireTypes.ReadyFrame && !this.ready) {
          clearTimeout(timer);
          this.ready = connection.signal;
          void resetBackoff();
          for (const subscriber of [...this.subscriptions])
            this.invoke(connection.signal, subscriber, subscriber.onReady);
        } else if (
          frame.type === wireTypes.ResourceChangedFrame &&
          this.ready === connection.signal
        ) {
          for (const subscriber of [...this.subscriptions]) {
            this.invoke(connection.signal, subscriber, () =>
              subscriber.event(frame),
            );
          }
        }
      };
      signal.addEventListener("abort", abort, { once: true });
      socket.addEventListener("open", authenticate, { once: true });
      socket.addEventListener("message", receive);
      socket.addEventListener("close", closed, { once: true });
    });
  }
}
