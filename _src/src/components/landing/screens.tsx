import { useEffect, useRef, useState } from "react";
import {
  Inbox, LayoutGrid, Users, KanbanSquare, CalendarDays, PhoneCall, Trophy, Euro,
  Search, MicOff, PhoneOff, Pause, Phone, StickyNote, CalendarCheck,
} from "lucide-react";

export type TabId = "dialer" | "lead" | "pipeline" | "gespraeche" | "battle" | "provisionen";

export const TABS: { id: TabId; label: string }[] = [
  { id: "dialer", label: "Power-Dialer" },
  { id: "lead", label: "Lead-Seite" },
  { id: "pipeline", label: "Pipeline" },
  { id: "gespraeche", label: "Gespräche" },
  { id: "battle", label: "Battle & Ranking" },
  { id: "provisionen", label: "Provisionen" },
];

const NAV: { label: string; icon: typeof Inbox; tab?: TabId }[] = [
  { label: "Inbox", icon: Inbox },
  { label: "Übersicht", icon: LayoutGrid },
  { label: "Leads", icon: Users, tab: "lead" },
  { label: "Pipeline", icon: KanbanSquare, tab: "pipeline" },
  { label: "Kalender", icon: CalendarDays },
  { label: "Gespräche", icon: PhoneCall, tab: "gespraeche" },
  { label: "Battle & Ranking", icon: Trophy, tab: "battle" },
  { label: "Provisionen", icon: Euro, tab: "provisionen" },
];

function Card({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`mk-card rounded-lg border border-border bg-card/70 p-2.5 ${className}`}>
      {title && <div className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</div>}
      {children}
    </div>
  );
}

function useCount(target: number, active: boolean, ms = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, ms]);
  return v;
}

function Dialer() {
  const [sec, setSec] = useState(83);
  useEffect(() => { const i = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(i); }, []);
  const lines = [
    ["Lisa", "Guten Tag Herr Becker, hier ist Lisa von Callwerk – passt es kurz?"],
    ["Kunde", "Ja, ich habe zwei Minuten."],
    ["Lisa", "Sie koordinieren aktuell rund 40 Monteure, richtig?"],
    ["Kunde", "Genau, und die Disposition kostet uns viel Zeit."],
    ["Lisa", "Wollen wir uns das Donnerstag um 10 Uhr kurz gemeinsam ansehen?"],
  ];
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 p-2">
        <span className="pulse-dot size-2 rounded-full bg-primary" />
        <span className="text-[10px] font-semibold">Becker Haustechnik GmbH</span>
        <span className="font-mono text-[10px] text-primary tabular-nums">{String(Math.floor(sec / 60)).padStart(2, "0")}:{String(sec % 60).padStart(2, "0")}</span>
        <div className="ml-auto flex gap-1">
          {[[MicOff, "Stumm"], [Pause, "Pause"]].map(([I, l]) => { const Icon = I as typeof Pause; return <span key={l as string} className="flex items-center gap-1 rounded-md bg-secondary px-1.5 py-1 text-[9px]"><Icon className="size-2.5" />{l as string}</span>; })}
          <span className="flex items-center gap-1 rounded-md bg-destructive px-1.5 py-1 text-[9px] text-destructive-foreground"><PhoneOff className="size-2.5" />Auflegen</span>
        </div>
      </div>
      <div className="flex gap-1">
        {["Nicht erreicht", "Termin", "Rückruf"].map((c, i) => (
          <span key={c} className={`rounded-full border px-2 py-0.5 text-[9px] ${i === 1 ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground"}`}>{c}</span>
        ))}
        <span className="ml-auto text-[9px] text-muted-foreground">Lead 12 von 86 · Smart View „Heute“</span>
      </div>
      <div className="grid grid-cols-[1fr_1.6fr] gap-2">
        <Card title="Lead">
          <div className="text-[11px] font-semibold">Thomas Becker</div>
          <div className="text-[9px] text-muted-foreground">Geschäftsführer · Augsburg</div>
          <div className="mt-2 space-y-1 text-[9px] text-muted-foreground">
            <div>Status: <span className="text-foreground">Follow-up</span></div>
            <div>Letzter Kontakt: vor 3 Tagen</div>
            <div>Mitarbeiter: 45</div>
          </div>
        </Card>
        <Card title="Live-Mitschrift">
          <div className="space-y-1">
            {lines.map(([w, t], i) => (
              <div key={i} className="line-in text-[9px] leading-snug" style={{ animationDelay: `${0.3 + i * 0.9}s` }}>
                <span className={w === "Lisa" ? "font-semibold text-primary" : "font-semibold"}>{w}: </span>
                <span className="text-muted-foreground">{t}</span>
              </div>
            ))}
            <div className="line-in mt-1 rounded-md bg-primary/10 p-1.5 text-[9px] text-primary" style={{ animationDelay: "5s" }}>KI: Interesse hoch · Termin Do 10:00 · Follow-up angelegt</div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Lead() {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-2">
      <div className="grid gap-2">
        <Card title="Über den Lead"><div className="text-[11px] font-semibold">Alpenblick Hotels</div><div className="text-[9px] text-muted-foreground">Hotellerie · 4 Häuser · Garmisch</div></Card>
        <Card title="Aufgaben">{["Angebot schicken", "Rückruf Fr 14:00"].map((t, i) => <div key={t} className="flex items-center gap-1.5 text-[9px]"><span className={`size-2 rounded-sm border ${i === 0 ? "border-primary bg-primary" : "border-border"}`} />{t}</div>)}</Card>
        <Card title="Deal & Termine"><div className="text-[11px] font-semibold text-primary">8.400 €</div><div className="text-[9px] text-muted-foreground">SC: Do, 10:00 · Google Meet</div></Card>
        <Card title="Kontakt"><div className="text-[9px]">Miriam Huber · Einkauf</div><div className="text-[9px] text-muted-foreground">+49 8821 000000</div></Card>
      </div>
      <Card title="Aktivitäten">
        <div className="relative space-y-3 pl-4 before:absolute before:left-1 before:top-1 before:h-[calc(100%-0.5rem)] before:w-px before:bg-border">
          {[[Phone, "Anruf · 4:12 min", "Jonas · heute 09:41", "Interesse an Gruppenbuchung"], [StickyNote, "Notiz", "Jonas · heute 09:46", "Budget für Q1 freigegeben"], [CalendarCheck, "Termin vereinbart", "Jonas · heute 09:47", "Do, 10:00 · Strategiegespräch"]].map(([I, t, m, d], i) => {
            const Icon = I as typeof Phone;
            return (
              <div key={i} className="line-in relative" style={{ animationDelay: `${0.2 + i * 0.35}s` }}>
                <span className="absolute -left-4 top-0 grid size-3 place-items-center rounded-full bg-primary/20"><Icon className="size-2 text-primary" /></span>
                <div className="text-[10px] font-semibold">{t as string}</div>
                <div className="text-[8px] text-muted-foreground">{m as string}</div>
                <div className="text-[9px] text-muted-foreground">{d as string}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function Pipeline() {
  const cols = ["Neu", "Nicht erreicht", "Follow-up", "E-Mail versendet", "SC vereinbart", "Angebot", "Abschluss"];
  const cards: Record<number, string[]> = { 0: ["Müller Dachbau", "Nordlicht Optik"], 1: ["Fischer Logistik"], 2: ["Alpenblick Hotels", "Sonnhof Bäckerei"], 3: ["Weber Elektro"], 4: ["Becker Haustechnik GmbH"], 5: ["Kranz Immobilien"], 6: ["Lindner Kfz"] };
  return (
    <div className="grid grid-cols-7 gap-1.5">
      {cols.map((c, i) => (
        <div key={c} className="min-w-0 rounded-lg bg-secondary/50 p-1.5">
          <div className="mb-1.5 truncate text-[8px] font-semibold uppercase tracking-wide text-muted-foreground">{c}</div>
          <div className="space-y-1">
            {(cards[i] ?? []).map((n, j) => (
              <div key={n} className={`relative rounded-md border border-border bg-card p-1.5 ${i === 3 && j === 0 ? "slide-col z-10 border-primary/50 shadow-glow" : ""}`}>
                <div className="truncate text-[8px] font-semibold">{n}</div>
                <div className="text-[7px] text-muted-foreground">{(i + 2) * 1100 + j * 400} €</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Stat({ label, value, fmt, delta }: { label: string; value: number; fmt: (n: number) => string; delta?: string }) {
  const v = useCount(value, true);
  return (
    <Card>
      <div className="text-[8px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-display text-base font-extrabold tabular-nums">{fmt(v)}</div>
      {delta && <div className="text-[8px] text-primary">{delta}</div>}
    </Card>
  );
}

function Reports() {
  const days = [62, 80, 54, 92, 74];
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-2">
        <Stat label="Anwahlen" value={248} fmt={(n) => String(Math.round(n))} delta="▲ 12 %" />
        <Stat label="Erreicht" value={91} fmt={(n) => String(Math.round(n))} />
        <Stat label="Termine" value={14} fmt={(n) => String(Math.round(n))} />
        <Stat label="Gesprächszeit" value={402} fmt={(n) => `${Math.floor(n / 60)}:${String(Math.round(n % 60)).padStart(2, "0")} h`} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Card title="Rangliste Termine">
          {[["Lisa", 92], ["Jonas", 74], ["Mara", 58], ["Deniz", 41]].map(([n, w], i) => (
            <div key={n} className="mb-1 flex items-center gap-2 text-[9px]">
              <span className="w-8">{n}</span>
              <div className="h-1.5 flex-1 rounded-full bg-secondary"><div className="grow-x h-full rounded-full bg-primary" style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }} /></div>
            </div>
          ))}
        </Card>
        <Card title="Anwahlen pro Tag">
          <div className="flex h-16 items-end gap-2">
            {days.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                <div className="grow-y w-full rounded-t bg-primary/80" style={{ height: `${d * 0.55}px`, animationDelay: `${i * 0.08}s` }} />
                <span className="text-[7px] text-muted-foreground">{["Mo", "Di", "Mi", "Do", "Fr"][i]}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Battle() {
  return (
    <div className="grid grid-cols-[1.3fr_1fr] gap-2">
      <Card title="Duell der Woche">
        <div className="space-y-3">
          {[["Lisa", 1240, 82], ["Jonas", 1105, 73]].map(([n, p, w], i) => (
            <div key={n as string}>
              <div className="mb-1 flex justify-between text-[10px]"><span className="font-semibold">{n as string}</span><span className="tabular-nums text-primary">{(p as number).toLocaleString("de-DE")} Pkt.</span></div>
              <div className="h-2.5 rounded-full bg-secondary"><div className={`grow-x h-full rounded-full ${i === 0 ? "bg-primary" : "bg-chart-2"}`} style={{ width: `${w}%`, animationDelay: `${i * 0.15}s` }} /></div>
            </div>
          ))}
          <div className="text-center text-[9px] text-muted-foreground">Noch 2 Tage · Ziel: 1.500 Punkte</div>
        </div>
      </Card>
      <Card title="Punkte-Ranking">
        {[["Lisa", 1240], ["Jonas", 1105], ["Mara", 960], ["Deniz", 820], ["Paul", 610]].map(([n, p], i) => (
          <div key={n as string} className="flex items-center gap-2 border-b border-border py-1 text-[9px] last:border-0">
            <span className={`grid size-4 place-items-center rounded-full text-[8px] ${i === 0 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{i + 1}</span>
            <span>{n as string}</span><span className="ml-auto tabular-nums text-muted-foreground">{p as number}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

function Provisions() {
  const rows: [string, string, string, boolean][] = [
    ["Lindner Kfz", "Lisa", "420,00 €", true], ["Kranz Immobilien", "Jonas", "680,00 €", false],
    ["Sonnhof Bäckerei", "Mara", "190,00 €", true], ["Weber Elektro", "Lisa", "355,00 €", false],
  ];
  return (
    <Card title="Abschlüsse im Dezember">
      <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] border-b border-border pb-1 text-[8px] uppercase tracking-wider text-muted-foreground"><span>Kunde</span><span>Caller</span><span>Provision</span><span>Status</span></div>
      {rows.map(([k, c, p, paid], i) => (
        <div key={k} className="line-in grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center border-b border-border py-1.5 text-[9px]" style={{ animationDelay: `${i * 0.12}s` }}>
          <span className="font-semibold">{k}</span><span className="text-muted-foreground">{c}</span><span className="tabular-nums">{p}</span>
          <span className={`w-fit rounded-full px-1.5 py-0.5 text-[8px] ${paid ? "bg-primary/15 text-primary" : "bg-warning/15 text-warning"}`}>{paid ? "ausgezahlt" : "offen"}</span>
        </div>
      ))}
      <div className="flex justify-between pt-2 text-[10px] font-semibold"><span>Summe</span><span className="tabular-nums text-primary">1.645,00 €</span></div>
    </Card>
  );
}

const SCREENS: Record<TabId, { title: string; el: () => React.ReactNode }> = {
  dialer: { title: "Power-Dialer", el: () => <Dialer /> },
  lead: { title: "Lead · Alpenblick Hotels", el: () => <Lead /> },
  pipeline: { title: "Pipeline", el: () => <Pipeline /> },
  gespraeche: { title: "Gespräche · Diese Woche", el: () => <Reports /> },
  battle: { title: "Battle & Ranking", el: () => <Battle /> },
  provisionen: { title: "Provisionen", el: () => <Provisions /> },
};

export function AppMockup({ active, onSelect }: { active: TabId; onSelect: (t: TabId) => void }) {
  const navActive = active === "dialer" ? "Gespräche" : NAV.find((n) => n.tab === active)?.label;
  // Beim ersten Erscheinen setzt sich die Oberfläche erst zusammen, wenn der Laptop eingefahren ist
  const first = useRef(true);
  useEffect(() => { const t = setTimeout(() => { first.current = false; }, 2500); return () => clearTimeout(t); }, []);
  return (
    <div className="flex h-full w-full select-none bg-background text-left text-foreground">
      <aside className="mk-side flex w-[22%] shrink-0 flex-col gap-0.5 border-r border-sidebar-border bg-sidebar p-2">
        <div className="mb-2 flex items-center gap-1 px-1.5 font-display text-[10px] font-black tracking-wider">CALLWERK<span className="size-1 rounded-full bg-primary" /></div>
        {NAV.map((n) => {
          const on = n.label === navActive;
          return (
            <button key={n.label} type="button" tabIndex={-1} onClick={() => n.tab && onSelect(n.tab)}
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9px] transition-colors ${on ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:text-foreground"}`}>
              <n.icon className={`size-2.5 ${on ? "text-primary" : ""}`} />{n.label}
            </button>
          );
        })}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mk-top flex items-center gap-2 border-b border-border px-3 py-1.5">
          <div className="flex flex-1 items-center gap-1.5 rounded-md bg-secondary/70 px-2 py-1 text-[9px] text-muted-foreground"><Search className="size-2.5" />Leads, Firmen, Notizen suchen …</div>
          <div className="grid size-5 place-items-center rounded-full bg-primary/20 text-[8px] font-semibold text-primary">LS</div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden p-3">
          <div key={active} className="screen-in" style={{ ["--d" as string]: first.current ? "1.7s" : "0s" }}>
            <div className="mb-2 font-display text-[12px] font-bold">{SCREENS[active].title}</div>
            {SCREENS[active].el()}
          </div>
        </div>
      </div>
    </div>
  );
}
