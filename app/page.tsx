import Link from "next/link";
import { Badge, type Tone } from "./ui/kit";

const features: { href: string; title: string; tone: Tone; tag: string; text: string }[] = [
  { href: "/ssr", title: "SSR", tone: "ssr", tag: "per request", text: "Rendered on the server for every request." },
  { href: "/ssg", title: "SSG", tone: "ssg", tag: "build time", text: "Prerendered at build, frozen timestamp." },
  { href: "/isr", title: "ISR", tone: "isr", tag: "revalidate", text: "Time & tag based regeneration, plus on-demand routes." },
  { href: "/streaming", title: "Streaming", tone: "stream", tag: "Suspense", text: "Sections arrive progressively over one response." },
  { href: "/cache-components", title: "Cache Components", tone: "cache", tag: "PPR", text: "Static shell + 'use cache' + dynamic holes." },
  { href: "/parallel", title: "Parallel Routes", tone: "parallel", tag: "@slots", text: "Independent slots that load and navigate separately." },
  { href: "/gallery", title: "Modal (Intercepting)", tone: "modal", tag: "(.)photo", text: "Photo opens in a modal; refresh shows the full page." },
];

export default function Home() {
  return (
    <>
      <header className="mb-10 space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Next.js on Azure — Feature Lab</h1>
        <p className="max-w-2xl text-zinc-400">
          Each page demonstrates one rendering feature and shows timestamps so
          you can tell at a glance whether it behaves correctly on Azure.
        </p>
        <p className="font-mono text-xs text-zinc-500">
          This home page is static (prerendered).
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-600 hover:bg-zinc-900"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-medium group-hover:text-white">{f.title}</h2>
              <Badge tone={f.tone}>{f.tag}</Badge>
            </div>
            <p className="text-sm text-zinc-400">{f.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
