import { useEffect, useRef } from "react";
import type { Photo } from "@/data/loveContent";
export default function PhotoLightbox({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (photo) ref.current?.showModal(); }, [photo]);
  if (!photo) return null;
  return (
    <dialog ref={ref} onClose={onClose} onClick={() => ref.current?.close()} aria-label={photo.caption}
      className="m-auto max-w-[94vw] bg-transparent text-cream text-center backdrop:bg-night/95">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={photo.caption} className="mx-auto max-h-[75dvh] rounded-2xl shadow-[0_0_60px_#e91e6366]" />
      <p className="my-4 font-bold">{photo.caption}</p>
      <button className="glow-btn">إغلاق</button>
    </dialog>
  );
}
