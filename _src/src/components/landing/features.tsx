import { useRef } from "react";
import {
  PhoneCall, Mic, Filter, KanbanSquare, Inbox, BarChart3, Trophy, Receipt, CalendarDays, Mail, Upload, MessageCircle,
} from "lucide-react";

type F = { icon: typeof PhoneCall; title: string; text: string; cls?: string; visual?: () => React.ReactNode };

// Kleine, sich bewegende Vorschauen in den großen Kacheln
function Lines() {
  const rows = [["Becker Haustechnik", "verbunden"], ["Alpenblick Hotels", "klingelt"], ["Weber Elektro", "klingelt"]];
  return (
    <div className="mt-5 space-y-1.5">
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
function Transcript() {
  const l = [["Lisa", "Passt es Ihnen kurz?"], ["Kunde", "Ja, zwei Minuten."], ["Kunde", "Was kostet das?"], ["Lisa", "Donnerstag 10 Uhr?"]];
  return (
    <div className="mt-5 space-y-2">
      {l.map(([w, t], i) => (
        <div key={i} className="fx-type text-xs" style={{ animationDelay: `${0.4 + i * 0.7}s` }}>
          <span className={w === "Lisa" ? "font-semibold text-primary" : "font-semibold"}>{w}: </span><span className="text-muted-foreground">{t}</span>
        </div>
      ))}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {["Einwand: Preis", "Stimmung: positiv", "Termin: Do 10:00"].map((t, i) => (
          <span key={t} className="fx-pop rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary" style={{ animationDelay: `${3.2 + i * 0.25}s` }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
function Bars() {
  const v = [38, 62, 45, 80, 58, 92, 70];
  return (
    <div className="mt-5 flex h-20 items-end gap-2">
      {v.map((h, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div className="fx-bar w-full rounded-t-md bg-linear-to-t from-primary/40 to-primary" style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />
          <span className="text-[9px] text-muted-foreground">{["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][i]}</span>
        </div>
      ))}
    </div>
  );
}
function ImportBar() {
  return (
    <div className="mt-5 rounded-lg border border-border bg-background/60 p-3 text-xs">
      <div className="flex justify-between"><span className="font-semibold">leads_dezember.xlsx</span><span className="fx-count text-primary" /></div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="fx-fill h-full rounded-full bg-primary" /></div>
      <div className="mt-2 flex justify-between text-[11px] text-muted-foreground"><span>1.248 Leads importiert</span><span className="fx-pop" style={{ animationDelay: "2.2s" }}>3 Dubletten zusammengeführt ✓</span></div>
    </div>
  );
}

const FEATURES: F[] = [
  { icon: PhoneCall, title: "Power- & Multi-Dialer", text: "Automatisch Lead für Lead anrufen – oder mit mehreren Leitungen parallel. Wer zuerst abnimmt, wird durchgestellt.", cls: "lg:col-span-2", visual: () => <Lines /> },
  { icon: Mic, title: "Live-Mitschrift & KI-Auswertung", text: "Jedes Gespräch mitgeschrieben, zusammengefasst und bewertet – Einwände, Stimmung, nächster Schritt.", cls: "lg:row-span-2", visual: () => <Transcript /> },
  { icon: Filter, title: "Smart Views", text: "Jeder sieht genau die Leads, die er heute braucht." },
  { icon: KanbanSquare, title: "Pipeline", text: "Deals per Status von „Neu“ bis „Abschluss“." },
  { icon: Inbox, title: "Inbox & Aufgaben", text: "Rückrufe, Follow-ups und Erinnerungen an einem Ort." },
  { icon: BarChart3, title: "Gesprächs-Berichte", text: "Kennzahlen pro Tag und Caller – jede Zahl anklickbar bis zum einzelnen Anruf.", cls: "lg:col-span-2", visual: () => <Bars /> },
  { icon: Trophy, title: "Battle & Ranking", text: "Punkte, Ranglisten und Duelle im Team." },
  { icon: Receipt, title: "Provisionen & Rechnungen", text: "Abschlüsse, Provisionen und Auszahlungen sauber dokumentiert." },
  { icon: CalendarDays, title: "Kalender", text: "Google-Kalender, Google Meet und eigene Buchungsseite." },
  { icon: Mail, title: "E-Mail aus dem Lead", text: "Vorlagen senden, ohne das CRM zu verlassen." },
  { icon: Upload, title: "Import in Sekunden", text: "Excel/CSV hochladen – Dubletten werden automatisch zusammengeführt.", cls: "lg:col-span-2", visual: () => <ImportBar /> },
  { icon: MessageCircle, title: "WhatsApp-Benachrichtigungen", text: "Tagesziele und Termine direkt in die Team-Gruppe." },
];

function Tile({ f, i }: { f: F; i: number }) {
  const card = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const Icon = f.icon;
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = card.current; if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
    if (glow.current) glow.current.style.transform = `translate(${e.clientX - r.left - 200}px, ${e.clientY - r.top - 200}px)`;
  };
  const leave = () => { if (card.current) card.current.style.transform = ""; };
  return (
    <div className={`reveal fx-tile ${f.cls ?? ""}`} style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
      <div ref={card} onPointerMove={move} onPointerLeave={leave}
        className="fx-card group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-[transform,border-color] duration-300 ease-out hover:border-primary/40">
        <div className="fx-border pointer-events-none absolute inset-0 rounded-2xl" />
        <div ref={glow} className="glow-blob pointer-events-none absolute left-0 top-0 size-[400px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative">
          <div className="fx-icon grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10"><Icon className="size-5 text-primary" /></div>
          <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
          {f.visual?.()}
        </div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FEATURES.map((f, i) => <Tile key={f.title} f={f} i={i} />)}
    </div>
  );
}
