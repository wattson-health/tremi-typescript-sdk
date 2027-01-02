/** Permit no plain HTTP destinations when the HTTPS-only condition is active. */
export function permitsPlainHttp(): boolean {
  return false;
}
