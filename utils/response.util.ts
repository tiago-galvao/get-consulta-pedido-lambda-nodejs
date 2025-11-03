export function httpResponse(
  statusCode: number,
  body: Record<string, any>,
  headers: Record<string, string> = {}
) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...headers,
    },
    body: JSON.stringify(body),
  };
}