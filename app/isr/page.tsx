import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { revalidateIsr } from "../actions";
import { makeStamp } from "../lib/stamp";
import { Age } from "../ui/age";
import { Card, PageHeader, Stamp } from "../ui/kit";

async function Regenerated() {
  "use cache";
  cacheLife({ stale: 30, revalidate: 15, expire: 3600 });
  cacheTag("isr-demo");
  return makeStamp();
}

export default async function IsrPage() {
  const stamp = await Regenerated();
  return (
    <>
      <PageHeader
        title="Incremental Static Regeneration"
        tone="isr"
        mode="STATIC + revalidate 15s"
        description="Served from the cache and regenerated in the background at most every 15 seconds (stale-while-revalidate). You can also trigger on-demand revalidation by tag."
        verify={[
          "Note the render id, then reload within 15s: it stays the same.",
          "After 15s, reload once: you still get the OLD page (stale), regeneration runs in background.",
          "Reload again: the new timestamp / render id appears.",
          "Press “Revalidate now”, then reload (maybe twice): same stale-then-fresh behaviour on demand.",
          "On the dynamic route below, ids 1–3 are prebuilt; other ids are generated on first visit.",
        ]}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Regenerated page data" tone="isr" tag="revalidate: 15s">
          <Stamp data={stamp} />
          <p className="mt-3 font-mono text-sm text-zinc-400">
            age: <span className="text-sky-300"><Age since={stamp.ms} /></span>
          </p>
          <form action={revalidateIsr} className="mt-4">
            <button
              type="submit"
              className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-sky-400"
            >
              Revalidate now
            </button>
          </form>
        </Card>
        <Card title="ISR dynamic route /isr/[id]" tone="isr" tag="generateStaticParams">
          <p className="mb-3 text-sm text-zinc-400">
            1, 2, 3 are prerendered at build. 42 and 99 are generated on first
            request, then cached.
          </p>
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "42", "99"].map((id) => (
              <Link
                key={id}
                href={`/isr/${id}`}
                prefetch={true}
                className="rounded-lg border border-zinc-700 px-3 py-1.5 font-mono text-sm transition hover:border-sky-500 hover:text-sky-300"
              >
                /isr/{id}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
