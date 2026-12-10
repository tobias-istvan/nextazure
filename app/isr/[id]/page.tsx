import { Suspense } from "react";
import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { makeStamp } from "../../lib/stamp";
import { Age } from "../../ui/age";
import { Card, PageHeader, Skeleton, Stamp } from "../../ui/kit";

const PREBUILT = ["1", "2", "3"];

export function generateStaticParams() {
  return PREBUILT.map((id) => ({ id }));
}

async function getItem(id: string) {
  "use cache";
  cacheLife({ stale: 30, revalidate: 20, expire: 3600 });
  cacheTag("isr-demo", `isr-item-${id}`);
  return makeStamp();
}

async function Item({ params }: Pick<PageProps<"/isr/[id]">, "params">) {
  const { id } = await params;
  const stamp = await getItem(id);
  const prebuilt = PREBUILT.includes(id);
  return (
    <Card
      title={`Item ${id}`}
      tone={prebuilt ? "ssg" : "isr"}
      tag={prebuilt ? "prebuilt at build" : "generated on demand"}
    >
      <Stamp data={stamp} />
      <p className="mt-3 font-mono text-sm text-zinc-400">
        age: <span className="text-sky-300"><Age since={stamp.ms} /></span>
      </p>
      <p className="mt-3 text-sm text-zinc-400">
        {prebuilt
          ? "This id is in generateStaticParams, so it was rendered during the build. Age ≈ time since deploy (until it regenerates)."
          : "This id was NOT prebuilt. First visit rendered it on demand; the age should start near 0 and later visits reuse the cache."}
      </p>
    </Card>
  );
}

export default function IsrItemPage(props: PageProps<"/isr/[id]">) {
  return (
    <>
      <PageHeader
        title="ISR dynamic route"
        tone="isr"
        mode="generateStaticParams + revalidate 20s"
        description="Params are awaited inside Suspense so unlisted ids can serve an app shell immediately and be upgraded into a cached page."
        verify={[
          "Open /isr/1 (prebuilt): age counts from the build / last regeneration.",
          "Open /isr/42 (not prebuilt) for the first time: age is ~0, then keeps growing on reloads.",
          "After 20s, reload twice to see regeneration (new render id).",
        ]}
      />
      <Suspense fallback={<Skeleton label="app shell — resolving params…" className="h-40" />}>
        <Item params={props.params} />
      </Suspense>
      <Link href="/isr" className="mt-6 inline-block text-sm text-sky-300 hover:underline">
        ← back to /isr
      </Link>
    </>
  );
}
