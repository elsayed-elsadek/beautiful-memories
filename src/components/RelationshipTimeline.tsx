import Image from "next/image";
import { motion } from "motion/react";
import Heart from "./Heart";
import { love } from "@/data/loveContent";
export default function RelationshipTimeline() {
  return (
    <section>
      <h2>{love.timelineTitle}</h2>
      <ol className="relative mx-auto max-w-xl border-r-2 border-blush/40 pr-8">
        {love.timeline.map((m) => (
          <motion.li key={m.title} initial={{ opacity: 0.15 }} whileInView={{ opacity: 1 }} viewport={{ amount: 0.8 }} className="relative pb-12">
            <Heart size={28} className="absolute -right-[47px] top-1" />
            <time className="text-sm text-blush">{m.date}</time>
            <h3 className="text-xl font-bold">{m.title}</h3>
            <p className="leading-loose text-cream/75">{m.text}</p>
            {m.image && <Image src={m.image} alt={m.title} width={480} height={360} className="mt-3 rounded-2xl" />}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
