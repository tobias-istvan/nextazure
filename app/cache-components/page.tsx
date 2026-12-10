import { Suspense } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { expireCachedBlock } from "../actions";
import { makeStamp } from "../lib/stamp";
import { Card, PageHeader, Skeleton, Stamp } from "../ui/kit";

async function CachedBlock() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  cacheTag("cc-demo");
  return <Stamp data={makeStamp()} />;
}

async function DynamicBlock() {
  await connection();
  return <Stamp data={makeStamp()} />;
}

export default function CacheComponentsPage() {
  return (
    <>
      <PageHeader
        title="Cache Components (PPR)"
        tone="cache"
        mode="static shell + cached + dynamic"
        description="One route, three kinds of content. The shell is prerendered, a 'use cache' block is reused across requests, and a dynamic block streams per request."
        verify={[
          "Reload: STATIC never changes, CACHED stays the same (for up to 60s), DYNAMIC changes every time.",
          "Press “Expire cache (updateTag)”: the CACHED block is recomputed immediately, STATIC is untouched.",
          "The static shell + cached block are in the initial HTML; the dynamic block fills in after the fallback.",
        ]}
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Static shell" tone="ssg" tag="STATIC">
          <p className="text-sm text-zinc-400">
            Plain JSX, no data. Prerendered at build and part of the shell. Nothing here can change per request.
          </p>
        </Card>
        <Card title="Cached component" tone="cache" tag="'use cache'">
          <Suspense fallback={<Skeleton />}>
            <CachedBlock />
          </Suspense>
          <form action={expireCachedBlock} className="mt-4">
            <button
              type="submit"
              className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-violet-400"
            >
              Expire cache (updateTag)
            </button>
          </form>
        </Card>
        <Card title="Dynamic hole" tone="ssr" tag="DYNAMIC">
          <Suspense fallback={<Skeleton label="streaming…" />}>
            <DynamicBlock />
          </Suspense>
        </Card>
      </div>
    </>
  );
}
