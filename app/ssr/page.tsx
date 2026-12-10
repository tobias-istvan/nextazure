import { Suspense } from "react";
import { headers } from "next/headers";
import { connection } from "next/server";
import { makeStamp } from "../lib/stamp";
import { Card, PageHeader, Skeleton, Stamp } from "../ui/kit";

async function Live() {
  // Request-time API: opts this subtree out of prerendering.
  await connection();
  const h = await headers();
  const stamp = makeStamp();
  return (
    <div className="space-y-4">
      <Stamp data={stamp} />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-sm">
        <dt className="text-zinc-500">user-agent</dt>
        <dd className="break-all">{h.get("user-agent")}</dd>
        <dt className="text-zinc-500">host</dt>
        <dd>{h.get("host")}</dd>
        <dt className="text-zinc-500">x-forwarded-for</dt>
        <dd>{h.get("x-forwarded-for") ?? "—"}</dd>
      </dl>
    </div>
  );
}

export default function SsrPage() {
  return (
    <>
      <PageHeader
        title="Server-Side Rendering"
        tone="ssr"
        mode="DYNAMIC · per request"
        description="The shell below is static, but the card is rendered on the server for every request using request-time APIs (connection(), headers())."
        verify={[
          "Reload the page: the timestamp and render id change every time.",
          "View source / curl the URL: the card content is in the HTML (not rendered client-side).",
          "Behind Azure, x-forwarded-for / host show the proxy headers.",
        ]}
      />
      <Card title="Per-request render" tone="ssr" tag="no cache">
        <Suspense fallback={<Skeleton label="rendering on server…" />}>
          <Live />
        </Suspense>
      </Card>
    </>
  );
}
