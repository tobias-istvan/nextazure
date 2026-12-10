import { Suspense } from "react";
import { Modal } from "../../../ui/modal";
import { Skeleton } from "../../../ui/kit";
import { PhotoView } from "../../../ui/photo-view";

export default function InterceptedPhoto(props: PageProps<"/photo/[id]">) {
  return (
    <Modal>
      <Suspense fallback={<Skeleton className="h-72" />}>
        <PhotoView params={props.params} variant="modal" />
      </Suspense>
    </Modal>
  );
}
