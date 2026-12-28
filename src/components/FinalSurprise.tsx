import { useState } from "react";
import { motion } from "motion/react";
import Heart from "./Heart";
import FloatingHearts from "./FloatingHearts";
import { love } from "@/data/loveContent";
export default function FinalSurprise() {
  const [burst, setBurst] = useState(0);
  const f = love.final;
  return (
    <section className="min-h-svh flex flex-col items-center justify-center gap-8 overflow-hidden text-center bg-[radial-gradient(circle_at_50%_40%,#E91E63aa,#9F1239_35%,#16050D_80%)]">
      <FloatingHearts fixed={false} />
      <motion.div key={burst} initial={{ scale: burst ? 0.6 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.65, duration: 1.4 }} className="relative">
        <Heart size={190} className="beat" />
        {burst > 0 && Array.from({ length: 32 }, (_, i) => {
          const a = (i / 32) * Math.PI * 2, r = 130 + (i % 4) * 45;
          return (
            <motion.span key={i} aria-hidden className="absolute left-1/2 top-1/2 -ml-3 -mt-3 pointer-events-none" initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: 0 }} transition={{ duration: 2, ease: "easeOut" }}>
              {i % 2 ? <Heart size={24} /> : <span className="block size-2 rounded-full bg-cream shadow-[0_0_12px_4px_#FF80AB]" />}
            </motion.span>
          );
        })}
      </motion.div>
      <p className="relative max-w-xl whitespace-pre-line text-xl leading-[2.2]">{f.message}</p>
      <button className="glow-btn relative text-xl" onClick={() => setBurst((b) => b + 1)}>{f.button}</button>
      <p aria-live="polite" className="relative min-h-12 text-3xl font-black">{burst > 0 ? f.reply : ""}</p>
    </section>
  );
}
