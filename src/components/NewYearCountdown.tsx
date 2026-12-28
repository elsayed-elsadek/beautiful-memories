import { useEffect, useState } from "react";
import { love } from "@/data/loveContent";
export default function NewYearCountdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(love.newYear).getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor((left ?? 0) / 1000);
  const units = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s / 3600) % 24], ["Minutes", Math.floor(s / 60) % 60], ["Seconds", s % 60]] as const;
  const c = love.countdown;
  return (
    <section className="text-center">
      <h2 className="mx-auto max-w-2xl">{c.heading}</h2>
      {left === 0 ? (
        <p className="text-4xl font-black text-blush">{c.arrived}</p>
      ) : (
        <div role="timer" className="mx-auto grid max-w-xl grid-cols-4 gap-2">
          {units.map(([label, v]) => (
            <div key={label} className="border-b border-blush/40 pb-3">
              <div className="text-[clamp(2.2rem,11vw,4.5rem)] font-black tabular-nums [text-shadow:0_0_25px_#E91E63]">{left === null ? "--" : String(v).padStart(2, "0")}</div>
              <div className="text-sm text-blush">{label}</div>
            </div>
          ))}
        </div>
      )}
      <p className="mx-auto mt-10 max-w-lg leading-[2.2]">{c.message}</p>
    </section>
  );
}
