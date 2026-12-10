import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "../ui/kit";

export default function ParallelLayout({
  children,
  stats,
  activity,
}: {
  children: ReactNode;
  stats: ReactNode;
  activity: ReactNode;
}) {
  return (
    <>
      <PageHeader
        title="Parallel Routes"
        tone="parallel"
        mode="@stats + @activity slots"
        description="The layout renders two independent slots next to the page content. Each slot has its own loading state and can navigate independently."
        verify={[
          "Reload: @stats appears after ~1s, @activity after ~2.5s — independently (separate loading.tsx).",
          "Click “Activity history” (soft navigation): only @activity changes, @stats keeps its content.",
          "Now hard-reload on /parallel/history: @stats falls back to its default.tsx (Next can't recover its state).",
        ]}
      />
      <div className="mb-4 flex gap-3 text-sm">
        <Link href="/parallel" className="rounded-lg border border-zinc-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-300">
          Overview
        </Link>
        <Link href="/parallel/history" className="rounded-lg border border-zinc-700 px-3 py-1.5 hover:border-rose-500 hover:text-rose-300">
          Activity history
        </Link>
      </div>
      <div className="mb-4 rounded-xl border border-dashed border-zinc-700 p-4 text-sm text-zinc-400">
        {children}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-rose-500/30 bg-zinc-900/40 p-5">
          <p className="mb-3 font-mono text-xs text-rose-300">@stats</p>
          {stats}
        </div>
        <div className="rounded-xl border border-rose-500/30 bg-zinc-900/40 p-5">
          <p className="mb-3 font-mono text-xs text-rose-300">@activity</p>
          {activity}
        </div>
      </div>
    </>
  );
}
