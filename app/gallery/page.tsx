import Link from "next/link";
import { photos } from "../lib/photos";
import { PageHeader } from "../ui/kit";

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Intercepting Routes + Modal"
        tone="modal"
        mode="@modal/(.)photo/[id]"
        description="Clicking a photo soft-navigates to /photo/[id], which is intercepted and rendered as a modal in the @modal slot over this page."
        verify={[
          "Click a photo: a modal opens and the URL becomes /photo/N, while the gallery stays visible behind.",
          "Close with ✕, Esc, backdrop click or browser Back: URL returns to /gallery.",
          "With the modal open, press Reload: you get the full /photo/N page (no modal).",
          "Open /photo/N in a new tab: full page as well. Use Forward after Back to reopen the modal.",
        ]}
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {photos.map((p) => (
          <Link
            key={p.id}
            href={`/photo/${p.id}`}
            className="group block overflow-hidden rounded-xl border border-zinc-800"
          >
            <div className={`aspect-square bg-gradient-to-br ${p.gradient} transition group-hover:scale-105`} />
            <p className="bg-zinc-900 px-3 py-2 text-sm">{p.title}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
