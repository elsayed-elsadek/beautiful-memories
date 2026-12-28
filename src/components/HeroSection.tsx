import { motion } from "motion/react";
import Heart from "./Heart";
import { love } from "@/data/loveContent";
const fade = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 1 } });
export default function HeroSection() {
  const h = love.hero;
  return (
    <section className="min-h-svh flex flex-col items-center justify-center text-center gap-6">
      <motion.div initial={{ scale: 0.05, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease: [0.2, 0.8, 0.2, 1] }}>
        <Heart size={170} className="beat" />
      </motion.div>
      <motion.p {...fade(1.6)} dir="ltr" className="rounded-full border border-blush/40 px-4 py-1 text-xs text-blush">{h.badge}</motion.p>
      <motion.p {...fade(1.8)} className="text-blush font-bold">{love.herName}</motion.p>
      <motion.h1 {...fade(2)} className="max-w-3xl text-[clamp(2.1rem,9vw,4.5rem)]">{h.title}</motion.h1>
      <motion.p {...fade(2.6)} className="max-w-md leading-loose text-cream/80">{h.subtitle}</motion.p>
      <motion.div {...fade(3.2)}>
        <button className="glow-btn" onClick={() => document.getElementById("letter")?.scrollIntoView()}>{h.button}</button>
      </motion.div>
    </section>
  );
}
