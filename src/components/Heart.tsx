import { useId } from "react";
const D = "M50 90C22 71 4 53 4 31C4 16 15 6 29 6c10 0 17 6 21 14C54 12 61 6 71 6c14 0 25 10 25 25c0 22-18 40-46 59Z";
export default function Heart({ size, className = "" }: { size: number | string; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden
      style={{ filter: "drop-shadow(0 8px 14px #e91e6366)", overflow: "visible" }}>
      <defs>
        <radialGradient id={id} cx="35%" cy="28%" r="78%">
          <stop offset="0" stopColor="#ffc1d8" /><stop offset=".3" stopColor="#ff4f8b" />
          <stop offset=".68" stopColor="#d3124f" /><stop offset="1" stopColor="#5c0524" />
        </radialGradient>
      </defs>
      <path d={D} fill={`url(#${id})`} />
      <ellipse cx="27" cy="24" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-35 27 24)" />
      <circle cx="17" cy="39" r="3" fill="#fff" opacity=".6" />
      <path d="M90 37C86 55 70 68 52 82" fill="none" stroke="#ff9cc0" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}
