import { motion } from "motion/react";
import Heart from "./Heart";
import { love } from "@/data/loveContent";
export default function LoveLetter() {
  return (
    <section id="letter">
      <motion.article initial={{ opacity: 0, rotateX: 35, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.2 }}
        style={{ transformPerspective: 1000 }}
        className="relative mx-auto max-w-2xl rounded-[2rem_2rem_.5rem_.5rem] border border-blush/40 bg-gradient-to-b from-wine to-[#2a0512] px-6 py-12 sm:px-14 shadow-[0_0_70px_#e91e6344]">
        <Heart size={64} className="absolute -top-8 left-1/2 -translate-x-1/2" />
        <Heart size={34} className="absolute -left-3 top-1/3 -rotate-12" />
        <Heart size={26} className="absolute -right-2 bottom-12 rotate-12" />
        <h2>{love.letter.heading}</h2>
        <p className="whitespace-pre-line text-lg leading-[2.3]">{love.letter.body}</p>
        <p className="mt-8 text-left font-bold text-blush">{love.myName}</p>
      </motion.article>
    </section>
  );
}
