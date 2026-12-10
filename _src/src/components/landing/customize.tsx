import { useEffect, useRef, useState } from "react";
import { Palette, ListChecks, Trophy, Euro, ShieldCheck, Mail, Check, Plus, GripVertical } from "lucide-react";

type K = "branding" | "status" | "punkte" | "provision" | "rechte" | "vorlagen";
const ITEMS: { k: K; icon: typeof Palette; title: string; text: string }[] = [
  { k: "branding", icon: Palette, title: "Logo & Farben", text: "Euer Logo, eure Akzentfarbe, euer Name – für jeden im Team. Mit der Kauf-Version läuft Callwerk als eigene Instanz unter eurem Namen." },
  { k: "status", icon: ListChecks, title: "Status & Pipeline", text: "Eigene Lead-Status mit Farben und Reihenfolge. Pipeline-Phasen passen sich automatisch an." },
  { k: "punkte", icon: Trophy, title: "Punkte-Regeln", text: "Ihr legt fest, was wie viele Punkte bringt – Anwahl, Entscheider, Termin, Abschluss. Alle sehen die Regeln." },
  { k: "provision", icon: Euro, title: "Provisionen", text: "Prozent vom Deal oder fester Betrag pro Abschluss, getrennt für Caller und Closer. Jede Auszahlung nachvollziehbar." },
  { k: "rechte", icon: ShieldCheck, title: "Rollen & Smart Views", text: "Admin, Vertriebsleitung, Caller, Closer – jeder sieht genau das, was er braucht. Smart Views pro Person zuteilen." },
  { k: "vorlagen", icon: Mail, title: "Vorlagen & Kalender", text: "E-Mail-Vorlagen mit Platzhaltern, Signatur, Buchungszeiten und Termin-Konto für Google Kalender & Meet." },
];
const COLORS = [["#3DD68C", "Grün"], ["#4C6FFF", "Blau"], ["#FF6A6A", "Rot"], ["#A06BFF", "Lila"], ["#FF9F43", "Orange"], ["#22C3D6", "Petrol"]];

function Frame({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="cz-frame overflow-hidden rounded-2xl border border-border bg-background/80 shadow-[0_30px_80px_-40px_oklch(0_0_0/0.9)]">
      <div className="flex items-center gap-2 border-b border-border bg-card/60 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-muted-foreground">Einstellungen · {title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Branding() {
  const [c, setC] = useState(COLORS[0][0]);
  const [name, setName] = useState("Muster Vertrieb");
  return (
    <Frame title="Logo & Farben">
      <div className="grid gap-5 sm:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-muted-foreground">Firmenname
            <input value={name} maxLength={22} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-primary" />
          </label>
          <div>
            <div className="text-xs font-semibold text-muted-foreground">Akzentfarbe</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {COLORS.map(([hex, l]) => (
                <button key={hex} type="button" aria-label={l} aria-pressed={c === hex} onClick={() => setC(hex)}
                  className="grid size-8 place-items-center rounded-full ring-offset-2 ring-offset-background transition-transform hover:scale-110" style={{ background: hex, boxShadow: c === hex ? `0 0 0 2px var(--background), 0 0 0 4px ${hex}` : undefined }}>
                  {c === hex && <Check className="size-4 text-black/70" />}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Probier’s aus – die Vorschau rechts ändert sich sofort.</p>
        </div>
        <div className="cz-preview flex overflow-hidden rounded-xl border border-border text-[11px]" style={{ ["--cz" as string]: c }}>
          <div className="w-[38%] space-y-1 border-r border-border bg-sidebar p-2.5">
            <div className="mb-2 flex items-center gap-1.5 font-display text-[11px] font-black"><span className="grid size-4 place-items-center rounded text-[9px] text-black transition-colors duration-500" style={{ background: c }}>{(name.trim()[0] || "C").toUpperCase()}</span><span className="truncate">{name || "Dein Name"}</span></div>
            {["Inbox", "Leads", "Pipeline", "Gespräche"].map((n, i) => (
              <div key={n} className="rounded-md px-1.5 py-1 transition-colors duration-500" style={i === 1 ? { background: `color-mix(in oklab, ${c} 18%, transparent)`, color: c } : undefined}>{n}</div>
            ))}
          </div>
          <div className="flex-1 space-y-2 p-3">
            <div className="font-display text-sm font-bold">Leads</div>
            {[["Becker Haustechnik", "Termin"], ["Alpenblick Hotels", "Follow-up"]].map(([n, s]) => (
              <div key={n} className="flex items-center justify-between rounded-lg border border-border bg-card/70 px-2 py-1.5">
                <span className="truncate">{n}</span>
                <span className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold transition-colors duration-500" style={{ background: `color-mix(in oklab, ${c} 18%, transparent)`, color: c }}>{s}</span>
              </div>
            ))}
            <div className="rounded-lg py-1.5 text-center text-[11px] font-semibold text-black transition-colors duration-500" style={{ background: c }}>Dialer starten</div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function Status() {
  const base = [["Neu", "#8A93A6"], ["Nicht erreicht", "#E8A700"], ["Follow-up", "#4C6FFF"], ["SC vereinbart", "#3DD68C"], ["Angebot", "#A06BFF"], ["Abschluss", "#1F9D60"]];
  const [list, setList] = useState(base);
  const add = () => setList((l) => l.length > 7 ? base : [...l.slice(0, -1), [l.length === 6 ? "Unterlagen angefordert" : "Zweittermin", l.length === 6 ? "#22C3D6" : "#FF9F43"], l[l.length - 1]]);
  return (
    <Frame title="Status & Pipeline">
      <div className="space-y-1.5">
        {list.map(([n, col], i) => (
          <div key={n} className="cz-row flex items-center gap-3 rounded-lg border border-border bg-card/60 px-3 py-2 text-sm" style={{ animationDelay: `${i * 50}ms` }}>
            <GripVertical className="size-4 text-muted-foreground" /><span className="size-2.5 rounded-full" style={{ background: col }} /><span>{n}</span>
            <span className="ml-auto text-xs text-muted-foreground">{i + 1}</span>
          </div>
        ))}
      </div>
      <button type="button" onClick={add} className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary/50 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"><Plus className="size-3.5" />{list.length > 7 ? "Zurücksetzen" : "Status hinzufügen"}</button>
    </Frame>
  );
}

function Slider({ label, value, set, min, max, step = 1, unit }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step?: number; unit: string }) {
  return (
    <label className="block">
      <div className="flex justify-between text-sm"><span>{label}</span><b className="tabular-nums text-primary">{unit === "€" ? `${value} €` : unit === "%" ? `${value} %` : `+${value}`}</b></div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="cz-range mt-1.5 w-full" />
    </label>
  );
}

function Punkte() {
  const [a, setA] = useState(1), [g, setG] = useState(5), [t, setT] = useState(20), [s, setS] = useState(50);
  const total = 120 * a + 18 * g + 4 * t + 1 * s;
  return (
    <Frame title="Punkte-Regeln">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-4">
          <Slider label="Anwahl" value={a} set={setA} min={0} max={5} unit="" />
          <Slider label="Entscheider erreicht" value={g} set={setG} min={0} max={20} unit="" />
          <Slider label="Termin vereinbart" value={t} set={setT} min={0} max={60} unit="" />
          <Slider label="Abschluss" value={s} set={setS} min={0} max={150} step={5} unit="" />
        </div>
        <div className="flex flex-col justify-center rounded-xl border border-primary/30 bg-primary/5 p-5 text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Beispieltag</div>
          <div className="mt-1 text-xs text-muted-foreground">120 Anwahlen · 18 Entscheider · 4 Termine · 1 Abschluss</div>
          <div key={total} className="cz-num mt-3 font-display text-5xl font-black text-primary tabular-nums">{total}</div>
          <div className="text-sm text-muted-foreground">Punkte</div>
        </div>
      </div>
    </Frame>
  );
}

function Provision() {
  const [mode, setMode] = useState<"pct" | "fix">("pct");
  const [pct, setPct] = useState(10), [fix, setFix] = useState(300), [split, setSplit] = useState(40);
  const deal = 8400; const total = mode === "pct" ? deal * pct / 100 : fix;
  const fmt = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  return (
    <Frame title="Provisionen">
      <div className="mb-4 inline-flex rounded-full border border-border p-1 text-xs">
        {([["pct", "Prozent vom Deal"], ["fix", "Fester Betrag"]] as const).map(([k, l]) => (
          <button key={k} type="button" onClick={() => setMode(k)} className={`rounded-full px-3 py-1 font-semibold transition-colors ${mode === k ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{l}</button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-4">
          {mode === "pct" ? <Slider label="Provision" value={pct} set={setPct} min={1} max={30} unit="%" /> : <Slider label="Pro Abschluss" value={fix} set={setFix} min={50} max={1000} step={25} unit="€" />}
          <Slider label="Anteil Caller" value={split} set={setSplit} min={0} max={100} step={5} unit="%" />
        </div>
        <div className="rounded-xl border border-border bg-card/60 p-4 text-sm">
          <div className="text-xs text-muted-foreground">Abschluss Alpenblick Hotels · {fmt(deal)}</div>
          <div className="mt-3 flex justify-between"><span>Caller (Lisa)</span><b className="tabular-nums">{fmt(total * split / 100)}</b></div>
          <div className="mt-1 flex justify-between"><span>Closer (Jonas)</span><b className="tabular-nums">{fmt(total * (100 - split) / 100)}</b></div>
          <div className="mt-3 flex justify-between border-t border-border pt-3 font-semibold"><span>Provision gesamt</span><span key={total} className="cz-num tabular-nums text-primary">{fmt(total)}</span></div>
        </div>
      </div>
    </Frame>
  );
}

function Rechte() {
  const roles = ["Admin", "Leitung", "Caller", "Closer"];
  const rows: [string, boolean[]][] = [["Alle Leads", [true, true, false, false]], ["Eigene Smart Views", [true, true, true, true]], ["Team-Vergleich", [true, true, false, false]], ["Provisionen aller", [true, true, false, false]], ["Termine legen", [true, true, true, true]], ["Abschluss eintragen", [true, true, false, true]], ["Einstellungen", [true, false, false, false]]];
  return (
    <Frame title="Rollen & Rechte">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-xs text-muted-foreground"><th className="py-2 text-left font-semibold">Darf …</th>{roles.map((r) => <th key={r} className="px-2 py-2 font-semibold">{r}</th>)}</tr></thead>
          <tbody>{rows.map(([n, v], i) => (
            <tr key={n} className="cz-row border-t border-border" style={{ animationDelay: `${i * 50}ms` }}><td className="py-2">{n}</td>{v.map((on, j) => <td key={j} className="px-2 py-2 text-center">{on ? <Check className="mx-auto size-4 text-primary" /> : <span className="text-muted-foreground">–</span>}</td>)}</tr>
          ))}</tbody>
        </table>
      </div>
    </Frame>
  );
}

function Vorlagen() {
  return (
    <Frame title="Vorlagen & Kalender">
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-border bg-card/60 p-4 text-sm">
          <div className="text-xs font-semibold text-muted-foreground">Vorlage „Infos nach Gespräch“</div>
          <div className="mt-2 font-semibold">Unterlagen für <span className="cz-tag">[Firma]</span></div>
          <p className="mt-2 leading-relaxed text-muted-foreground">Hallo <span className="cz-tag">[Ansprechpartner]</span>, danke für das nette Gespräch! Wie besprochen sende ich Ihnen die Infos. Unser Termin: <span className="cz-tag">[Termin]</span>.</p>
        </div>
        <div className="space-y-2 rounded-xl border border-border bg-card/60 p-4 text-sm">
          <div className="text-xs font-semibold text-muted-foreground">Buchungszeiten</div>
          {["Mo", "Di", "Mi", "Do", "Fr"].map((d, i) => (
            <div key={d} className="cz-row flex items-center gap-2" style={{ animationDelay: `${i * 60}ms` }}><span className="w-6 text-muted-foreground">{d}</span><div className="h-2 flex-1 rounded-full bg-secondary"><div className="ml-[15%] h-full w-[60%] rounded-full bg-primary/70" /></div><span className="text-xs text-muted-foreground">9–17</span></div>
          ))}
          <div className="pt-1 text-xs text-muted-foreground">✓ Google Kalender &amp; Meet verbunden</div>
        </div>
      </div>
    </Frame>
  );
}

const PANELS: Record<K, () => React.ReactNode> = { branding: Branding, status: Status, punkte: Punkte, provision: Provision, rechte: Rechte, vorlagen: Vorlagen };

export function Customize() {
  const [k, setK] = useState<K>("branding");
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  // Läuft von allein durch, bis jemand selbst klickt
  useEffect(() => {
    if (!auto) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    const t = setInterval(() => { if (visible && !document.hidden) setK((cur) => ITEMS[(ITEMS.findIndex((x) => x.k === cur) + 1) % ITEMS.length].k); }, 6000);
    return () => { clearInterval(t); io.disconnect(); };
  }, [auto]);
  const P = PANELS[k];
  return (
    <div ref={ref} className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 sm:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]" onPointerDown={() => setAuto(false)} onKeyDown={() => setAuto(false)}>
      <div className="reveal lg:hidden">
        <div className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1" role="tablist" aria-label="Einstellungen">
          {ITEMS.map((it) => {
            const on = it.k === k; const Icon = it.icon;
            return (
              <button key={it.k} role="tab" aria-selected={on} type="button" onClick={() => { setAuto(false); setK(it.k); }}
                className={`relative flex shrink-0 snap-start items-center gap-2 overflow-hidden rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${on ? "border-primary/60 bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>
                <Icon className="size-4" />{it.title}
                {on && auto && <span className="cz-progress absolute bottom-0 left-0 h-0.5 bg-primary" />}
              </button>
            );
          })}
        </div>
        <p key={k} className="cz-panel mt-4 text-sm text-muted-foreground">{ITEMS.find((x) => x.k === k)!.text}</p>
      </div>
      <div className="reveal hidden flex-col gap-2 lg:flex" role="tablist" aria-label="Einstellungen">
        {ITEMS.map((it) => {
          const on = it.k === k; const Icon = it.icon;
          return (
            <button key={it.k} role="tab" aria-selected={on} type="button" onClick={() => { setAuto(false); setK(it.k); }}
              className={`cz-tab group relative overflow-hidden rounded-xl border p-4 text-left transition-colors ${on ? "border-primary/50 bg-card" : "border-border bg-card/30 hover:bg-card/60"}`}>
              {on && auto && <span className="cz-progress absolute bottom-0 left-0 h-0.5 bg-primary" />}
              <div className="flex items-center gap-3">
                <span className={`grid size-9 shrink-0 place-items-center rounded-lg border transition-colors ${on ? "border-primary/50 bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}><Icon className="size-4" /></span>
                <span className="font-display text-base font-bold">{it.title}</span>
              </div>
              <div className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden pl-12 text-sm text-muted-foreground"><span className="block pt-2">{it.text}</span></p>
              </div>
            </button>
          );
        })}
      </div>
      <div className="reveal lg:sticky lg:top-24 lg:self-start">
        <div key={k} className="cz-panel"><P /></div>
      </div>
    </div>
  );
}
