"use server";

import { revalidateTag, updateTag } from "next/cache";

// ISR demo: stale-while-revalidate. Next visit still serves old, then new.
export async function revalidateIsr() {
  revalidateTag("isr-demo", "max");
}

// Cache Components demo: read-your-own-writes, expires immediately.
export async function expireCachedBlock() {
  updateTag("cc-demo");
}
