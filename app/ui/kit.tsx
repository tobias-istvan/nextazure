import type { ReactNode } from "react";
import type { StampData } from "../lib/stamp";

const tones = {
  ssr: "bg-amber-500/15 text-amber-300 ring-amber-500/40",
  ssg: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/40",
  isr: "bg-sky-500/15 text-sky-300 ring-sky-500/40",
  stream: "bg-fuchsia-500/15 text-fuchsia-300 ring-fuchsia-500/40",
  cache: "bg-violet-500/15 text-violet-300 ring-violet-500/40",
  parallel: "bg-rose-500/15 text-rose-300 ring-rose-500/40",
  modal: "bg-cyan-500/15 text-cyan-300 ring-cyan-500/40",
  neutral: "bg-zinc-500/15 text-zinc-300 ring-zinc-500/40",
} as const;

export type Tone = keyof typeof tones;

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  tone,
  mode,
  description,
  verify,
}: {
  title: string;
  tone: Tone;
  mode: string;
  description: ReactNode;
  verify: ReactNode[];
}) {
  return (
    <header className="mb-8 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <Badge tone={tone}>{mode}</Badge>
      </div>
      <p className="max-w-2xl text-zinc-400">{description}</p>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          How to verify it works
        </p>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-300">
          {verify.map((v, i) => (
            <li key={i}>{v}</li>
          ))}
        </ol>
      </div>
    </header>
  );
}

export function Card({
  title,
  tone = "neutral",
  tag,
  children,
}: {
  title: string;
  tone?: Tone;
  tag?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-medium">{title}</h2>
        {tag && <Badge tone={tone}>{tag}</Badge>}
      </div>
      {children}
    </section>
  );
}

export function Stamp({ data, label }: { data: StampData; label?: string }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-sm">
      {label && (
        <>
          <dt className="text-zinc-500">source</dt>
          <dd>{label}</dd>
        </>
      )}
      <dt className="text-zinc-500">rendered at</dt>
      <dd className="text-zinc-100">{data.iso}</dd>
      <dt className="text-zinc-500">render id</dt>
      <dd className="text-zinc-100">{data.id}</dd>
    </dl>
  );
}

export function Skeleton({ label, className = "h-16" }: { label?: string; className?: string }) {
  return (
    <div
      className={`flex animate-pulse items-center justify-center rounded-lg bg-zinc-800/70 text-xs text-zinc-500 ${className}`}
    >
      {label ?? "loading…"}
    </div>
  );
}
