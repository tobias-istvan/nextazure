// Helpers that produce "proof of render" values. Only call these inside a
// 'use cache' scope (frozen) or after `await connection()` (per request).
export type StampData = { iso: string; ms: number; id: string };

export function makeStamp(): StampData {
  const d = new Date();
  return {
    iso: d.toISOString(),
    ms: d.getTime(),
    id: Math.random().toString(36).slice(2, 8),
  };
}

export const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
