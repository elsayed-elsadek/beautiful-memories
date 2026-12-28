import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import PhotoLightbox from "./PhotoLightbox";
import { love, type Photo } from "@/data/loveContent";
// بولارويد، إطار متوهج، فيلم، سكراب بوك
const styles = [
  { card: "bg-[#fff6f2] text-wine p-3 pb-4 -rotate-3", img: "" },
  { card: "p-2 rounded-[2rem] border border-blush/60 shadow-[0_0_40px_#e91e6355] rotate-1 sm:mt-24", img: "rounded-[1.6rem]" },
  { card: "bg-black px-3 py-6 border-y-[10px] border-dashed border-cream/50 rotate-2 sm:-mt-10", img: "" },
  { card: "bg-rouge p-4 rounded-sm -rotate-2 sm:mt-10 before:absolute before:-top-3 before:left-1/3 before:h-6 before:w-24 before:-rotate-6 before:bg-blush/60", img: "" },
];
export default function MemoriesGallery() {
  const [open, setOpen] = useState<Photo | null>(null);
  return (
    <section>
      <h2>{love.galleryTitle}</h2>
      <div className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-2">
        {love.photos.map((p, i) => {
          const s = styles[i % styles.length];
          return (
            <motion.div key={p.src} initial={{ opacity: 0, x: i % 2 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9 }}>
              <button onClick={() => setOpen(p)} className={`relative block w-full shadow-2xl transition duration-500 hover:scale-[1.03] hover:rotate-0 ${s.card}`}>
                <span className={`relative block aspect-[4/5] overflow-hidden ${s.img}`}>
                  <Image src={p.src} alt={p.caption} fill sizes="(max-width:640px) 90vw, 380px" className="object-cover" style={{ objectPosition: p.position }} />
                </span>
                <span className="block pt-3 px-2 font-bold leading-relaxed">{p.caption}</span>
              </button>
            </motion.div>
          );
        })}
      </div>
      <PhotoLightbox photo={open} onClose={() => setOpen(null)} />
    </section>
  );
}
