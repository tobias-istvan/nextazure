import { Suspense } from "react";
import Link from "next/link";
import { photos } from "../../lib/photos";
import { Skeleton } from "../../ui/kit";
import { PhotoView } from "../../ui/photo-view";

export function generateStaticParams() {
  return photos.map((p) => ({ id: p.id }));
}

export default function PhotoPage(props: PageProps<"/photo/[id]">) {
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/gallery" className="mb-4 inline-block text-sm text-cyan-300 hover:underline">
        ← back to gallery
      </Link>
      <Suspense fallback={<Skeleton className="h-72" />}>
        <PhotoView params={props.params} variant="page" />
      </Suspense>
    </div>
  );
}
