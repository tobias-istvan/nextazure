"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const t = setInterval(cb, 1000);
  return () => clearInterval(t);
}

// Live "seconds since" counter. Renders "…" on the server / first paint.
export function Age({ since }: { since: number }) {
  const nowSec = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
  if (nowSec === null) return <span>…</span>;
  return <span>{Math.max(0, nowSec - Math.floor(since / 1000))}s</span>;
}
