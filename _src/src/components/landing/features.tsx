import { useRef } from "react";
import { Check } from "lucide-react";
import { PhoneCall, KanbanSquare, Trophy, CalendarDays } from "lucide-react";


// Kleine, sich bewegende Vorschauen in den großen Kacheln
function Lines() {
  const rows = [["Becker Haustechnik", "verbunden"], ["Alpenblick Hotels", "klingelt"], ["Weber Elektro", "klingelt"]];
  return (
    <div className="space-y-1.5">
      {rows.map(([n, s], i) => (
        <div key={n} className={`fx-line flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs`} style={{ animationDelay: `${i * 0.9}s` }}>
          <span className="fx-ring relative grid size-5 place-items-center rounded-full bg-primary/15"><PhoneCall className="size-2.5 text-primary" /></span>
          <span className="font-semibold">{n}</span>
          <span className="fx-state ml-auto text-[11px] text-muted-foreground" data-s={s}>{s === "verbunden" ? "verbunden · 00:42" : "klingelt …"}</span>
        </div>
      ))}
    </div>
  );
}
function Bars() {
  const v = [38, 62, 45, 80, 58, 92, 70];
  return (
    <div className="flex h-[108px] items-end gap-2">
      {v.map((h, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
          <div className="fx-bar w-full rounded-t-md bg-linear-to-t from-primary/40 to-primary" style={{ height: `${h * 0.85}%`, animationDelay: `${i * 0.08}s` }} />
          <span className="text-[9px] text-muted-foreground">{["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][i]}</span>
        </div>
      ))}
    </div>
  );
}
function ImportBar() {
  return (
    <div className="rounded-lg border border-border bg-background/60 p-3 text-xs">
      <div className="flex justify-between"><span className="font-semibold">leads_dezember.xlsx</span><span className="fx-count text-primary" /></div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="fx-fill h-full rounded-full bg-primary" /></div>
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground"><span>1.248 Leads importiert</span><span className="fx-pop" style={{ animationDelay: "2.2s" }}>3 Dubletten zusammengeführt ✓</span></div>
    </div>
  );
}

function InboxViz() {
  const rows = [["Rückruf Becker Haustechnik", "10:30"], ["Angebot an Alpenblick Hotels", "12:00"], ["Termin mit Weber Elektro", "14:00"]];
  return (
    <div className="space-y-1.5">
      {rows.map(([t, z], i) => (
        <div key={t} className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2 text-xs">
          <span className="fx-check grid size-4 place-items-center rounded border border-primary/60 text-primary-foreground" style={{ animationDelay: `${0.8 + i * 0.8}s` }}><Check className="size-3" /></span>
          <span className="fx-strike font-medium" style={{ animationDelay: `${0.8 + i * 0.8}s` }}>{t}</span>
          <span className="ml-auto text-[11px] text-muted-foreground">{z}</span>
        </div>
      ))}
    </div>
  );
}

type G = { icon: typeof PhoneCall; kicker: string; title: string; text: string; items: [string, string][]; visual: () => React.ReactNode };
const GROUPS: G[] = [
  { icon: PhoneCall, kicker: "Telefonie & KI", title: "Mehr Gespräche pro Stunde", text: "Wählen, sprechen, auswerten – ohne Tippen.", visual: () => <Lines />,
    items: [["Power- & Multi-Dialer", "Lead für Lead oder mehrere Leitungen parallel"], ["Live-Mitschrift & KI-Auswertung", "Zusammenfassung, Einwände, nächster Schritt"], ["Automatische Aufnahme", "Jedes Gespräch nachhörbar im Lead"]] },
  { icon: KanbanSquare, kicker: "Leads & Pipeline", title: "Immer die richtigen Leads", text: "Sauber importiert, klar sortiert, nichts doppelt.", visual: () => <ImportBar />,
    items: [["Smart Views", "Jeder sieht genau seine Leads"], ["Pipeline", "Von „Neu“ bis „Abschluss“ mit Deal-Wert"], ["Import & Dubletten", "Excel/CSV rein, Doppelte automatisch zusammengeführt"], ["E-Mail aus dem Lead", "Vorlagen senden, Status springt mit"]] },
  { icon: Trophy, kicker: "Team & Motivation", title: "Zahlen, die motivieren", text: "Fair, transparent und für alle sichtbar.", visual: () => <Bars />,
    items: [["Gesprächs-Berichte", "Jede Zahl anklickbar bis zum einzelnen Anruf"], ["Battle & Ranking", "Punkte, Ranglisten und Duelle"], ["Provisionen & Rechnungen", "Automatisch berechnet und dokumentiert"]] },
  { icon: CalendarDays, kicker: "Organisation", title: "Nichts fällt durch", text: "Alles Wichtige für heute an einem Ort.", visual: () => <InboxViz />,
    items: [["Inbox & Aufgaben", "Rückrufe, Follow-ups und Termine des Tages"], ["Kalender & Buchungsseite", "Mit Google Kalender und Google Meet"], ["WhatsApp-Benachrichtigungen", "Termine und Tagesziele direkt ans Team"]] },
];

function Group({ g, i }: { g: G; i: number }) {
  const card = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const Icon = g.icon;
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = card.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
    if (glow.current) glow.current.style.transform = `translate(${e.clientX - r.left - 200}px, ${e.clientY - r.top - 200}px)`;
  };
  const leave = () => { if (card.current) card.current.style.transform = ""; };
  return (
    <div className="reveal fx-tile" style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
      <div ref={card} onPointerMove={move} onPointerLeave={leave}
        className="fx-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 transition-[transform,border-color] duration-300 ease-out hover:border-primary/40">
        <div className="fx-border pointer-events-none absolute inset-0 rounded-2xl" />
        <div ref={glow} className="glow-blob pointer-events-none absolute left-0 top-0 size-[400px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex min-h-[184px] items-center border-b border-border bg-background/30 p-5 sm:p-6"><div className="w-full">{g.visual()}</div></div>
        <div className="relative flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3">
            <div className="fx-icon grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10"><Icon className="size-5 text-primary" /></div>
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{g.kicker}</p><h3 className="text-xl font-bold leading-tight">{g.title}</h3></div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{g.text}</p>
          <ul className="mt-5 grid gap-3">
            {g.items.map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15"><Check className="size-3 text-primary" /></span>
                <span className="text-sm"><b className="font-semibold">{t}</b><span className="text-muted-foreground"> – {d}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <div className="mt-14 grid gap-5 md:grid-cols-2">
      {GROUPS.map((g, i) => <Group key={g.kicker} g={g} i={i} />)}
    </div>
  );
}
