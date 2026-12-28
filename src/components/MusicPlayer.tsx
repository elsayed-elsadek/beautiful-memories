import { useRef, useState } from "react";
import { love } from "@/data/loveContent";
export default function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const toggle = () => { const a = audio.current!; if (a.paused) a.play().catch(() => setOn(false)); else a.pause(); };
  return (
    <>
      <audio ref={audio} src={love.music} loop preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button onClick={toggle} aria-pressed={on} aria-label={on ? "إيقاف الموسيقى" : "تشغيل الموسيقى"} className="glow-btn fixed bottom-4 left-4 z-20 !p-0 size-14 text-2xl">
        <span className={`block ${on ? "beat" : ""}`}>{on ? "❚❚" : "♫"}</span>
      </button>
    </>
  );
}
