import { connection } from "next/server";
import { makeStamp, sleep } from "../../../lib/stamp";
import { Stamp } from "../../../ui/kit";

export default async function ActivityHistory() {
  await connection();
  await sleep(800);
  return (
    <div className="space-y-3">
      <p className="text-sky-300">✓ @activity/history/page.tsx — this slot navigated on its own</p>
      <Stamp data={makeStamp()} />
    </div>
  );
}
