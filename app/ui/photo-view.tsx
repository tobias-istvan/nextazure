import { notFound } from "next/navigation";
import { getPhoto } from "../lib/photos";
import { Badge } from "./kit";

export async function PhotoView({
  params,
  variant,
}: {
  params: Promise<{ id: string }>;
  variant: "modal" | "page";
}) {
  const { id } = await params;
  const photo = getPhoto(id);
  if (!photo) notFound();
  return (
    <div className="space-y-4">
      <div className={`aspect-video rounded-xl bg-gradient-to-br ${photo.gradient}`} />
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-semibold">{photo.title}</h2>
        {variant === "modal" ? (
          <Badge tone="modal">INTERCEPTED · modal</Badge>
        ) : (
          <Badge tone="ssg">FULL PAGE · /photo/{photo.id}</Badge>
        )}
      </div>
      <p className="text-sm text-zinc-400">
        {variant === "modal"
          ? "You got here by client-side navigation from the gallery. The URL is /photo/" +
            photo.id +
            " but the gallery stays rendered behind. Reload to see the full page instead."
          : "You loaded this URL directly (or refreshed), so no interception happened — this is the real /photo/" +
            photo.id +
            " page."}
      </p>
    </div>
  );
}
