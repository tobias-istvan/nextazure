import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js on Azure — Feature Lab",
  description: "Test bench for Next.js rendering features running on Azure",
};

const links = [
  { href: "/ssr", label: "SSR" },
  { href: "/ssg", label: "SSG" },
  { href: "/isr", label: "ISR" },
  { href: "/streaming", label: "Streaming" },
  { href: "/cache-components", label: "Cache Components" },
  { href: "/parallel", label: "Parallel" },
  { href: "/gallery", label: "Modal" },
];

export default function RootLayout({
  children,
  modal,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-6 py-3 text-sm">
            <Link href="/" className="font-semibold text-zinc-50">
              ▲ Feature Lab
            </Link>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-zinc-400 transition hover:text-zinc-50"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>
        {modal}
      </body>
    </html>
  );
}
