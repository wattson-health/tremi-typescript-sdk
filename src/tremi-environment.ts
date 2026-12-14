/** Select the Tremi API origin for one resolved credential. */
import { TremiApiEnvironment } from "./http/environment";

const origins = {
  local: "http://localhost:8000",
  staging: "https://staging.tremi.ai",
  live: TremiApiEnvironment.Default,
};

export class TremiConfigurationError extends Error {}

function parseAuthorization(authorization: string): string | undefined {
  // Header implementations may trim CR/LF or include the input in their error.
  if (
    ["\r", "\n", "\0"].some((character) => authorization.includes(character))
  ) {
    throw new TremiConfigurationError("Invalid Tremi authorization header.");
  }
  const parsed = /^[ \t]*bearer[ \t](.*)$/i.exec(authorization);
  if (parsed) {
    if (parsed[1].trim() !== parsed[1]) {
      throw new TremiConfigurationError("Invalid Tremi authorization header.");
    }
    return parsed[1];
  }
  if (/wk_/i.test(authorization) || /^\s*bearer\s*$/i.test(authorization)) {
    throw new TremiConfigurationError("Invalid Tremi authorization header.");
  }
}

export function bearerToken(headers?: HeadersInit): string | undefined {
  const authorization =
    headers instanceof Headers
      ? headers.get("Authorization")
      : (Array.isArray(headers) ? headers : Object.entries(headers ?? {}))
          .slice()
          .reverse()
          .find(([name]) => name.toLowerCase() === "authorization")?.[1];
  return authorization ? parseAuthorization(authorization) : undefined;
}

export function setRequestHeader(
  headers: Headers,
  key: string,
  value: string,
): void {
  if (key.toLowerCase() === "authorization") parseAuthorization(value);
  try {
    headers.set(key, value);
  } catch {
    throw new TremiConfigurationError("Invalid Tremi request header.");
  }
}

function normalizeOrigin(origin: string): string {
  // URL accepts inputs such as a missing slash, backslashes and dot-segment
  // paths. An explicit API origin must contain only a scheme and authority.
  const authority =
    /^https?:\/\/([a-z0-9.-]+|\[[a-f0-9:.]+\])(?::[0-9]+)?\/?$/i.exec(origin);
  const error = () =>
    new TremiConfigurationError(
      "Expected an HTTPS API origin or a loopback HTTP origin.",
    );
  if (!authority || origin.trim() !== origin) throw error();

  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    throw error();
  }
  const host = url.hostname;
  if (!host || host.includes("..") || url.port === "0") throw error();
  // Reject alternate numeric spellings that different HTTP runtimes normalize
  // differently, including integer and shortened IPv4 addresses.
  const isIPv4 = /^\d+\.\d+\.\d+\.\d+$/.test(host);
  if (isIPv4 && host !== authority[1]) throw error();
  const loopback =
    host === "localhost" ||
    host === "[::1]" ||
    (isIPv4 && host.startsWith("127."));
  if (url.protocol !== "https:" && !loopback) throw error();
  return url.origin;
}

export function resolveApiOrigin(
  token?: string,
  explicitOrigin?: string,
): string {
  let inferred: string | undefined;
  if (token !== undefined) {
    const credential =
      /^wk_(local|staging|live)_[0-9a-fA-F]{32}_[A-Za-z0-9_-]{43}$/.exec(token);
    if (!credential || credential[0] !== token) {
      throw new TremiConfigurationError("Invalid Tremi API key format.");
    }
    inferred = origins[credential[1] as keyof typeof origins];
  }

  const origin =
    explicitOrigin === undefined ? undefined : normalizeOrigin(explicitOrigin);
  if (origin && inferred && inferred !== origins.local && origin !== inferred) {
    throw new TremiConfigurationError(
      "The API origin does not match the Tremi key environment.",
    );
  }
  return origin ?? inferred ?? origins.live;
}

/** Prevent absolute raw URLs or transport URL changes from redirecting authentication. */
export function assertApiDestination(url: string, origin: string): void {
  let destination: URL;
  try {
    destination = new URL(url);
  } catch {
    throw new TremiConfigurationError("Invalid Tremi request URL.");
  }
  if (
    (destination.protocol !== "https:" && destination.protocol !== "http:") ||
    destination.origin !== origin ||
    destination.username ||
    destination.password
  ) {
    throw new TremiConfigurationError(
      "Refusing to send credentials outside the Tremi API origin.",
    );
  }
}
