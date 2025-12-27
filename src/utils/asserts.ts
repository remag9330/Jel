export class AssertionError extends Error {
  constructor(message: string) {
    super(`ASSERTION ERROR: ${message}`);
  }
}

export function fail(message: string): never {
  throw new AssertionError(message);
}

export function exhaustive(obj: never, message: string): never {
  return fail(`[failed exhaustive check] ${message} (${JSON.stringify(obj)})`);
}

export function assert(cond: boolean, message: string): asserts cond is true {
  if (!cond) {
    fail(message);
  }
}

export function assertNonNull<T>(
  obj: T | null | undefined,
  message: string
): asserts obj is T {
  assert(obj != null, message);
}
