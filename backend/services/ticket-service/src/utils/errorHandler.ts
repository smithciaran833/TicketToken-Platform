export function isError(error: unknown): error is Error {
  return error instanceof Error;
}

export function getErrorMessage(error: unknown): string {
  if (isError(error)) {
    return error.message;
  }
  return 'Unknown error occurred';
}

export function handleAsyncError<T>(
  asyncFn: () => Promise<T>
): Promise<{ data?: T; error?: string }> {
  return asyncFn()
    .then(data => ({ data }))
    .catch(error => ({ error: getErrorMessage(error) }));
}
