export type Number1To5 = 1 | 2 | 3 | 4 | 5;

export function is1To5(n: unknown): n is Number1To5 {
  if (typeof n !== "number") {
    return false;
  }

  return n >= 1 && n <= 5;
}

export type Number1To10 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
