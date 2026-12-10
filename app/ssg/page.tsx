import { cacheLife } from "next/cache";
import { makeStamp } from "../lib/stamp";
import { Card, PageHeader, Stamp } from "../ui/kit";

async function BuildTime() {
  "use cache";
  cacheLife("max");
  return makeStamp();
}

export default async function SsgPage() {
  const stamp = await BuildTime();
  return (
    <>
      <PageHeader
        title="Static Site Generation"
        tone="ssg"
        mode="STATIC · build time"
        description="This whole page is prerendered during `next build` and served as a static file. The timestamp is frozen at build time."
        verify={[
          "Reload several times: timestamp and render id never change.",
          "The timestamp should match when you ran the build / deployed, not 'now'.",
          "Redeploy: the timestamp changes once, to the new build time.",
        ]}
      />
      <Card title="Frozen at build" tone="ssg" tag="static">
        <Stamp data={stamp} />
      </Card>
    </>
  );
}
