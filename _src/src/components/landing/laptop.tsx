import { useEffect, useRef, useState } from "react";
import { AppMockup, type TabId } from "./screens";

const DESIGN_W = 760;

export function Laptop({ active, onSelect }: { active: TabId; onSelect: (t: TabId) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const lid = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { if (e) setScale(e.contentRect.width / DESIGN_W); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const w = wrap.current, l = lid.current;
    if (!w || !l) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { l.style.transform = "none"; return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = w.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      const e = 1 - Math.pow(1 - p, 2);
      // Ganz aufgeklappt: keine 3D-Transformation mehr, damit der Bildschirm gestochen scharf bleibt
      if (e > 0.995) { l.style.transform = "none"; w.style.transform = "none"; return; }
      l.style.transform = `rotateX(${(1 - e) * -38}deg)`;
      w.style.transform = `translateY(${(1 - e) * 40}px) scale(${0.94 + e * 0.06})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="lap-in relative mx-auto w-full" style={{ perspective: "2200px" }}>
      <div className="glow-blob pointer-events-none absolute -inset-x-10 -top-10 bottom-0 opacity-70" />
      <div ref={wrap} className="relative" style={{ transformStyle: "preserve-3d" }}>
        {/* Deckel */}
        <div ref={lid} className="relative mx-auto w-[86%] origin-bottom" style={{ transform: "rotateX(-38deg)" }}>
          <div className="rounded-t-[1.4rem] bg-linear-to-b from-metal to-metal-dark p-[0.55%] shadow-[0_40px_80px_-30px_oklch(0_0_0/0.8)]">
            <div className="relative rounded-t-[1.1rem] bg-[oklch(0.08_0_0)] p-[2.2%] pb-[3%]">
              <span className="absolute left-1/2 top-[0.9%] size-1.5 -translate-x-1/2 rounded-full bg-[oklch(0.25_0.01_160)]" />
              <div ref={screen} className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-background">
                <div className="absolute left-0 top-0 origin-top-left" style={{ width: DESIGN_W, height: DESIGN_W / 1.6, transform: `scale(${scale})` }}>
                  <AppMockup active={active} onSelect={onSelect} />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-foreground/[0.06] via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
        {/* Unterteil */}
        <div className="relative mx-auto h-3 w-full rounded-b-[1.2rem] rounded-t-sm bg-linear-to-b from-[oklch(0.5_0.008_160)] via-metal to-metal-dark sm:h-4">
          <div className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-lg bg-metal-dark" />
        </div>
        <div className="mx-auto h-6 w-[80%] rounded-[50%] bg-[oklch(0_0_0/0.6)] blur-xl" />
      </div>
    </div>
  );
}
