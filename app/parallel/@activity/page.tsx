import { connection } from "next/server";
import { makeStamp, sleep } from "../../lib/stamp";
import { Stamp } from "../../ui/kit";

export default async function ActivitySlot() {
  await connection();
  await sleep(2500);
  return (
    <div className="space-y-3">
      <p className="text-emerald-300">✓ @activity/page.tsx (2.5s delay)</p>
      <Stamp data={makeStamp()} />
    </div>
  );
}
