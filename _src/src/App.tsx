import { useEffect, useRef, useState } from "react";
import {
  PhoneCall, Mic, Filter, KanbanSquare, Inbox, BarChart3, Trophy, Receipt, CalendarDays, Mail, Upload, MessageCircle,
  Check, ArrowRight, Eye, Scale, FileAudio,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Laptop } from "@/components/landing/laptop";
import { TABS, type TabId } from "@/components/landing/screens";
import { useReveal } from "@/components/landing/use-reveal";

const DEMO = "mailto:kontakt@call-werk.de?subject=Demo%20Callwerk";
const LOGIN = "https://app.call-werk.de/#anmelden";

function Logo() {
  return <span className="flex items-center gap-1.5 font-display text-lg font-black tracking-[0.12em]">CALLWERK<span className="size-1.5 rounded-full bg-primary shadow-glow" /></span>;
}

function Btn({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  return (
    <a href={href} className={`group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 ${variant === "primary" ? "bg-primary text-primary-foreground shadow-glow" : "glass text-foreground"}`}>
      {children}
      {variant === "primary" && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className={`mx-auto flex max-w-6xl items-center gap-6 rounded-full px-5 py-2.5 transition-all duration-500 ${scrolled ? "glass shadow-[0_10px_40px_-20px_oklch(0_0_0/0.8)]" : "border border-transparent"}`}>
        <a href="#top" aria-label="Callwerk Startseite"><Logo /></a>
        <div className="hidden flex-1 justify-center gap-7 text-sm text-muted-foreground md:flex">
          {[["Funktionen", "#funktionen"], ["Transparenz", "#transparenz"], ["Preise", "#preise"], ["FAQ", "#faq"]].map(([l, h]) => (
            <a key={l} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <a href={LOGIN} className="hidden text-sm text-muted-foreground hover:text-foreground sm:block">Anmelden</a>
          <a href={DEMO} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Demo anfragen</a>
        </div>
      </nav>
    </header>
  );
}

const STORY: Record<TabId, { kicker: string; title: string; text: string }> = {
  dialer: { kicker: "01 · Power-Dialer", title: "Lead für Lead, ohne Klickarbeit.", text: "Der Power-Dialer wählt automatisch den nächsten Lead an. Ergebnis mit einem Klick setzen – „Nicht erreicht“, „Termin“ oder „Rückruf“ – und weiter geht’s. Die Mitschrift entsteht live." },
  lead: { kicker: "02 · Lead-Seite", title: "Alles über den Lead auf einen Blick.", text: "Infos, Aufgaben, Deal, Termine und Kontakt links – jede Aktivität im Zeitstrahl rechts. Wer neu übernimmt, weiß in Sekunden, was gelaufen ist." },
  pipeline: { kicker: "03 · Pipeline", title: "Deine Pipeline bewegt sich mit.", text: "Von „Neu“ bis „Abschluss“: Status ändern sich direkt aus dem Gespräch heraus. Du siehst jederzeit, wo jeder Deal steht." },
  gespraeche: { kicker: "04 · Gespräche & Berichte", title: "Zahlen, die niemand schönrechnen muss.", text: "Anwahlen, Erreichte, Termine und Gesprächszeit pro Tag und pro Caller – mit Drill-down bis zum einzelnen Anruf." },
  battle: { kicker: "05 · Battle & Ranking", title: "Wettbewerb, der fair bleibt.", text: "Punkte nach offenen Regeln, Rangliste fürs ganze Team und Duelle zwischen zwei Callern. Motivation ohne Bauchgefühl." },
  provisionen: { kicker: "06 · Provisionen", title: "Jeder Euro Provision nachvollziehbar.", text: "Jeder Abschluss mit Provision, Status „ausgezahlt“ oder „offen“ und Summe. Keine Excel-Listen, keine Diskussionen." },
};

function Story() {
  const [active, setActive] = useState<TabId>("dialer");
  const lock = useRef(0);
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver((entries) => {
      if (Date.now() < lock.current) return;
      for (const e of entries) if (e.isIntersecting) setActive(e.target.getAttribute("data-step") as TabId);
    }, { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const select = (t: TabId) => {
    setActive(t);
    lock.current = Date.now() + 800;
    if (window.matchMedia("(min-width: 1024px)").matches) {
      document.querySelector(`[data-step="${t}"]`)?.scrollIntoView({ block: "center" });
    }
  };
  return (
    <section aria-label="Callwerk im Überblick" className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:-mt-[22vh]">
      <div className="lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center">
          <Laptop active={active} onSelect={select} />
          <div role="tablist" aria-label="Bildschirm wählen" className="no-scrollbar -mx-4 mt-6 flex snap-x gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:justify-center lg:px-0">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => select(t.id)}
                className={`shrink-0 snap-start rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${active === t.id ? "border-primary/60 bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-6 lg:hidden">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{STORY[active].kicker}</p>
            <h3 className="mt-2 text-2xl font-extrabold">{STORY[active].title}</h3>
            <p className="mt-2 text-muted-foreground">{STORY[active].text}</p>
          </div>
        </div>
        <div className="hidden lg:block">
          {TABS.map((t) => (
            <div key={t.id} data-step={t.id} className={`flex min-h-[85vh] flex-col justify-center transition-opacity duration-500 ${active === t.id ? "opacity-100" : "opacity-30"}`}>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">{STORY[t.id].kicker}</p>
              <h3 className="mt-3 text-4xl font-extrabold leading-[1.05]">{STORY[t.id].title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{STORY[t.id].text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

function Day() {
  const ref = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const up = () => {
      raf = 0;
      const r = ref.current?.getBoundingClientRect();
      if (!r || !fill.current) return;
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.current.style.transform = `scaleY(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(up); };
    up(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const steps = [
    ["Smart View öffnen", "Jeder sieht nur seine zugeteilten Leads, sortiert nach Status."],
    ["Dialer starten", "Ein Klick und der Power-Dialer ruft Lead für Lead an. Im Multi-Dialer laufen mehrere Leitungen parallel."],
    ["KI schreibt mit", "Das Gespräch wird live mitgeschrieben und ausgewertet. Ergebnis, Status und Follow-up stehen sofort im Lead."],
    ["Tag abschließen", "Ziele, Punkte und Termine des Tages auf einen Blick – auf Wunsch per WhatsApp."],
  ];
  return (
    <section className="mx-auto max-w-4xl px-4 py-32 sm:px-6">
      <SectionHead kicker="Ablauf" title="So läuft ein Tag." />
      <div ref={ref} className="relative mt-16 pl-12">
        <div className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-px bg-border" />
        <div ref={fill} className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-primary shadow-glow" style={{ transform: "scaleY(0)" }} />
        {steps.map(([t, d], i) => (
          <div key={t} className="reveal relative pb-14 last:pb-0">
            <span className="absolute -left-12 top-0 grid size-8 place-items-center rounded-full border border-primary/50 bg-background font-display text-sm font-bold text-primary">{i + 1}</span>
            <h3 className="text-2xl font-bold">{t}</h3>
            <p className="mt-2 max-w-xl text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Spot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const glow = useRef<HTMLDivElement>(null);
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (glow.current) glow.current.style.transform = `translate(${e.clientX - r.left - 200}px, ${e.clientY - r.top - 200}px)`;
      }}
      className={`reveal group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 ${className}`}
    >
      <div ref={glow} className="glow-blob pointer-events-none absolute left-0 top-0 size-[400px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  );
}

const FEATURES: [typeof PhoneCall, string, string, string?][] = [
  [PhoneCall, "Power- & Multi-Dialer", "Automatisch Lead für Lead anrufen – oder mit mehreren Leitungen parallel.", "lg:col-span-2"],
  [Mic, "Live-Mitschrift & KI-Auswertung", "Jedes Gespräch mitgeschrieben, zusammengefasst und bewertet.", "lg:row-span-2"],
  [Filter, "Smart Views", "Jeder sieht genau die Leads, die er heute braucht."],
  [KanbanSquare, "Pipeline", "Deals per Status von „Neu“ bis „Abschluss“."],
  [Inbox, "Inbox & Aufgaben", "Rückrufe, Follow-ups und Erinnerungen an einem Ort."],
  [BarChart3, "Gesprächs-Berichte", "Mit Drill-down bis zum einzelnen Anruf.", "lg:col-span-2"],
  [Trophy, "Battle & Ranking", "Punkte, Ranglisten und Duelle im Team."],
  [Receipt, "Provisionen & Rechnungen", "Abschlüsse, Provisionen und Auszahlungen sauber dokumentiert."],
  [CalendarDays, "Kalender", "Mit Google-Kalender, Google Meet und eigener Buchungsseite."],
  [Mail, "E-Mail aus dem Lead", "Vorlagen senden, ohne das CRM zu verlassen."],
  [Upload, "Import in Sekunden", "Excel/CSV hochladen – Dubletten werden automatisch zusammengeführt.", "lg:col-span-2"],
  [MessageCircle, "WhatsApp-Benachrichtigungen", "Tagesziele und Termine direkt ans Team."],
];

const PLANS = [
  { name: "CRM", price: "39,95 €", per: "pro Nutzer und Monat", cta: "Demo anfragen", items: ["CRM, Pipeline & Smart Views", "Inbox & Aufgaben", "Live-Mitschrift & KI-Auswertung", "Battle, Ranking & Provisionen", "Kalender, Follow-ups & E-Mail"] },
  { name: "Power-Dialer", price: "59,99 €", per: "pro Nutzer und Monat", cta: "Demo anfragen", featured: true, items: ["Alles aus „CRM“", "Power-Dialer (automatisch Lead für Lead)", "Multi-Dialer (mehrere Leitungen parallel)", "Automatische Aufnahme & Auswertung", "Gesprächs-Berichte & Team-Vergleich"] },
  { name: "Kauf", price: "1.990 €", per: "einmalig", cta: "Angebot anfragen", items: ["Alle Funktionen inkl. Dialer", "Eigene Instanz mit eigenem Logo und Farben", "Keine monatlichen Lizenzkosten"] },
];

const FAQ = [
  ["Muss ich etwas installieren?", "Nein. Callwerk läuft komplett im Browser unter app.call-werk.de."],
  ["Brauche ich eine eigene Telefonnummer?", "Ja, über einen Telefonie-Anbieter deiner Wahl. Wir helfen dir bei der Einrichtung."],
  ["Was ist der Unterschied zwischen Power- und Multi-Dialer?", "Der Power-Dialer ruft automatisch einen Lead nach dem anderen an. Der Multi-Dialer wählt mehrere Leitungen parallel an und stellt dich zum ersten Lead durch, der abnimmt."],
  ["Können Admins selbst Einstellungen ändern?", "Ja: Nutzer, Smart Views, Status, Punkte, Provisionen, Vorlagen sowie Logo und Farben."],
  ["Was kostet Telefonieren und KI?", "Gesprächsminuten und KI-Nutzung werden nach Verbrauch direkt beim jeweiligen Anbieter abgerechnet."],
  ["Kann ich bestehende Leads übernehmen?", "Ja. Lade einfach eine Excel- oder CSV-Datei hoch – Dubletten werden automatisch zusammengeführt."],
];

export default function Index() {
  useReveal();
  const words = "Das transparenteste CRM der Welt.".split(" ");
  return (
    <div id="top" className="relative overflow-x-clip bg-background">
      <div className="bg-noise pointer-events-none fixed inset-0 z-0" />
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
      <div className="glow-blob pointer-events-none absolute left-1/2 top-[-200px] h-[700px] w-[1100px] -translate-x-1/2 opacity-80" />
      <Nav />
      <main className="relative z-10">
        <section className="mx-auto max-w-5xl px-4 pb-6 pt-32 text-center sm:px-6 sm:pt-36">
          <p className="reveal mx-auto inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground"><span className="pulse-dot size-1.5 rounded-full bg-primary" />CRM für Telefonvertrieb & Kaltakquise</p>
          <h1 className="mt-5 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <span key={i}>
                <span className="word" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
                  {w === "transparenteste" ? <span className="text-primary">{w}</span> : w}
                </span>{i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className="reveal mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Power-Dialer, Live-Mitschrift, KI-Auswertung und Provisionen – alles an einem Ort. Jeder Anruf, jeder Punkt und jeder Euro Provision ist für dein ganzes Team nachvollziehbar.
          </p>
          <div className="reveal mt-7 flex flex-wrap justify-center gap-3">
            <Btn href={DEMO}>Demo anfragen</Btn>
            <Btn href="#preise" variant="ghost">Preise ansehen</Btn>
          </div>
        </section>

        <Story />
        <Day />

        <section id="funktionen" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-32 sm:px-6">
          <SectionHead kicker="Funktionen" title="Alles, was ein Callteam braucht." text="Vom ersten Anruf bis zur ausgezahlten Provision – in einem Werkzeug." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(([Icon, t, d, cls]) => (
              <Spot key={t} className={cls ?? ""}>
                <div className="grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10"><Icon className="size-5 text-primary" /></div>
                <h3 className="mt-5 text-lg font-bold">{t}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
              </Spot>
            ))}
          </div>
        </section>

        <section id="transparenz" className="relative scroll-mt-24 px-4 py-32 sm:px-6">
          <div className="glow-blob pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-50" />
          <div className="relative mx-auto max-w-6xl">
            <SectionHead kicker="Transparenz" title="Keine Blackbox. Für niemanden." text="Caller, Teamleitung und Geschäftsführung sehen dieselben Zahlen." />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {[[Eye, "Jede Provision nachvollziehbar", "Jeder sieht, aus welchem Abschluss welche Provision entsteht – und ob sie ausgezahlt ist."], [Scale, "Offenes Punkte-System", "Die Regeln für Punkte sind für alle sichtbar. Rankings entstehen aus Fakten, nicht aus Bauchgefühl."], [FileAudio, "Jeder Anruf dokumentiert", "Aufnahme, Mitschrift und KI-Auswertung landen automatisch im Lead."]].map(([I, t, d]) => {
                const Icon = I as typeof Eye;
                return (
                  <div key={t as string} className="reveal glass rounded-2xl p-7">
                    <Icon className="size-6 text-primary" />
                    <h3 className="mt-5 text-xl font-bold">{t as string}</h3>
                    <p className="mt-2 text-muted-foreground">{d as string}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="preise" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-32 sm:px-6">
          <SectionHead kicker="Preise" title="Klare Preise. Ohne Kleingedrucktes." />
          <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`reveal relative flex flex-col rounded-2xl p-7 ${p.featured ? "border border-primary/60 bg-card shadow-glow lg:-translate-y-3" : "glass"}`}>
                {p.featured && <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">Beliebt</span>}
                <h3 className="text-lg font-bold">{p.name}</h3>
                <div className="mt-4 font-display text-4xl font-black tracking-tight">{p.price}</div>
                <div className="text-sm text-muted-foreground">{p.per}</div>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                  {p.items.map((it) => <li key={it} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{it}</li>)}
                </ul>
                <div className="mt-8"><a href={DEMO} className={`block rounded-full py-2.5 text-center text-sm font-semibold ${p.featured ? "bg-primary text-primary-foreground" : "border border-border hover:border-primary/50"}`}>{p.cta}</a></div>
              </div>
            ))}
          </div>
          <p className="reveal mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground">Alle Preise zzgl. MwSt. Telefonie- und KI-Kosten (Gesprächsminuten, API-Nutzung) richten sich nach dem Verbrauch und sind nicht im Preis enthalten.</p>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-32 sm:px-6">
          <SectionHead kicker="FAQ" title="Häufige Fragen." />
          <Accordion type="single" collapsible className="reveal mt-12">
            {FAQ.map(([q, a], i) => (
              <AccordionItem key={q} value={`q${i}`} className="border-border">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="px-4 pb-32 sm:px-6">
          <div className="reveal relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-20 text-center">
            <div className="glow-blob pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/3" />
            <div className="relative">
              <h2 className="text-4xl font-black sm:text-6xl">Bereit für mehr Gespräche?</h2>
              <p className="mt-4 text-lg text-muted-foreground">Wir zeigen dir Callwerk in einer kurzen Live-Demo.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3"><Btn href={DEMO}>Demo anfragen</Btn><Btn href={LOGIN} variant="ghost">Zum Login</Btn></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-border px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center">
          <Logo />
          <span className="text-sm text-muted-foreground">© 2026 Callwerk</span>
          <div className="flex flex-wrap gap-5 text-sm text-muted-foreground sm:ml-auto">
            <a href="/impressum.html" className="hover:text-foreground">Impressum</a>
            <a href="/datenschutz.html" className="hover:text-foreground">Datenschutz</a>
            <a href="/nutzungsbedingungen.html" className="hover:text-foreground">Nutzungsbedingungen</a>
            <a href={LOGIN} className="hover:text-foreground">Anmelden</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
