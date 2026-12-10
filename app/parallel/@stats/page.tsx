import { connection } from "next/server";
import { makeStamp, sleep } from "../../lib/stamp";
import { Stamp } from "../../ui/kit";

export default async function StatsSlot() {
  await connection();
  await sleep(1000);
  return (
    <div className="space-y-3">
      <p className="text-emerald-300">✓ @stats/page.tsx (1s delay)</p>
      <Stamp data={makeStamp()} />
    </div>
  );
}
