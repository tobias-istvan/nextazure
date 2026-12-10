import { Suspense } from "react";
import { connection } from "next/server";
import { makeStamp, sleep } from "../lib/stamp";
import { Card, PageHeader, Skeleton } from "../ui/kit";

async function Slow({ label, delay }: { label: string; delay: number }) {
  await connection();
  await sleep(delay);
  const s = makeStamp();
  return (
    <div className="space-y-1 font-mono text-sm">
      <p className="text-emerald-300">✓ arrived after ~{delay}ms</p>
      <p className="text-zinc-400">{label}</p>
      <p className="text-zinc-100">{s.iso.slice(11, 23)} UTC</p>
    </div>
  );
}

const chunks = [
  { label: "Fast query", delay: 500 },
  { label: "Medium API call", delay: 1500 },
  { label: "Slow report", delay: 3000 },
  { label: "Very slow service", delay: 5000 },
];

export default function StreamingPage() {
  return (
    <>
      <PageHeader
        title="Streaming"
        tone="stream"
        mode="Suspense · chunked HTML"
        description="Each card has its own Suspense boundary. The static shell is sent instantly and each section streams in when its data is ready."
        verify={[
          "Reload: skeletons show immediately and fill in one by one at ~0.5s, 1.5s, 3s and 5s.",
          <>
            In a terminal run{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs">
              curl -N &lt;url&gt;/streaming
            </code>{" "}
            — HTML arrives in pieces, not all at once.
          </>,
          "If everything appears at once after ~5s, something between the app and you (e.g. Azure proxy / App Gateway / compression) is buffering the response.",
        ]}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {chunks.map((c) => (
          <Card key={c.label} title={c.label} tone="stream" tag={`${c.delay}ms`}>
            <Suspense fallback={<Skeleton label={`waiting ${c.delay}ms…`} />}>
              <Slow {...c} />
            </Suspense>
          </Card>
        ))}
      </div>
    </>
  );
}
