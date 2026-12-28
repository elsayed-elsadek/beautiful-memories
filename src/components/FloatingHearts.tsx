import Heart from "./Heart";
// left%, top%, size, seconds
const H = [[6,8,54,9],[82,12,90,12],[14,62,30,7],[90,55,42,10],[70,82,66,11],[4,88,100,14],[45,4,22,8],[55,93,28,9]];
export default function FloatingHearts({ fixed = true }: { fixed?: boolean }) {
  return (
    <div aria-hidden className={`${fixed ? "fixed" : "absolute"} inset-0 pointer-events-none overflow-hidden`}
      style={fixed ? { background: "radial-gradient(circle at 80% 10%,#9F123955,transparent 45%),radial-gradient(circle at 10% 80%,#4B071Eaa,transparent 55%)" } : undefined}>
      {H.map(([x, y, s, t], i) => (
        <div key={i} className={`float ${i > 4 ? "hidden sm:block" : ""}`} style={{ left: `${x}%`, top: `${y}%`, "--t": `${t}s`, opacity: s > 60 ? 0.45 : 0.75 } as React.CSSProperties}>
          <Heart size={s} className={i % 3 === 0 ? "beat" : ""} />
        </div>
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="twinkle" style={{ left: `${(i * 37 + 11) % 100}%`, top: `${(i * 53 + 7) % 100}%`, animationDelay: `${(i % 7) * 0.6}s` }} />
      ))}
    </div>
  );
}
