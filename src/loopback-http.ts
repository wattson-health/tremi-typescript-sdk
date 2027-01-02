/** Permit plain HTTP only for canonical loopback hosts. */
export function permitsPlainHttp(host: string, isIPv4: boolean): boolean {
  return (
    host === "localhost" ||
    host === "[::1]" ||
    (isIPv4 && host.startsWith("127."))
  );
}
