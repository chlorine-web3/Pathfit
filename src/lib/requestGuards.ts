// Rejects obviously-oversized request bodies before they're parsed. Relies
// on the Content-Length header, so it's a speed bump against sloppy abuse
// rather than a hard guarantee (a request without that header skips it).
export function isBodyTooLarge(request: Request, maxBytes: number): boolean {
  const length = Number(request.headers.get("content-length") ?? 0);
  return length > maxBytes;
}
