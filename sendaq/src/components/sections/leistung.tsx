"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Blocks, TrendingUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const phases = [
  {
    Icon: Search,
    phase: "Phase 1",
    title: "Diagnose",
    short:
      "Wir schauen uns Ihre Zahlen und Prozesse an und finden wo es klemmt.",
    long: "Bevor irgendjemand über KI redet, machen wir die Widersprüche in Ihren eigenen Zahlen sichtbar. Wir finden die Stellen an denen Sie unbemerkt Geld und Zeit verlieren. Das ist die Grundlage für alles Weitere.",
  },
  {
    Icon: Blocks,
    phase: "Phase 2",
    title: "Aufbau",
    short: "Wir bauen das System das genau Ihr Problem löst.",
    long: "Wir bauen keine einzelnen Tools die nebeneinander herlaufen. Wir bauen ein System das in Ihren Betrieb passt und von selbst läuft. Individuell auf Sie zugeschnitten, gemeinsam mit Ihnen umgesetzt.",
  },
  {
    Icon: TrendingUp,
    phase: "Phase 3",
    title: "Maximierung",
    short: "Wir holen das Maximum raus und sorgen dass es läuft.",
    long: "Wenn das System steht, optimieren wir weiter. Wir messen, justieren und skalieren, damit aus einem laufenden System ein wachsendes wird.",
  },
];

export function LeistungSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="leistung" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Consulting-Hinweis */}
        <div className="mb-16 max-w-2xl mx-auto text-center">
          <p className="text-neutral-500 text-xs uppercase tracking-widest mb-4">
            Über allem
          </p>
          <p className="text-neutral-400 text-lg leading-relaxed">
            Über allem steht die Beratung. Wir setzen uns mit Ihnen zusammen,
            verschaffen Klarheit und entwickeln ein Konzept das zu Ihnen passt.
            Kein Baukasten von der Stange.
          </p>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-16">
          Drei Phasen, ein klares System
        </h2>

        {/* Phasen-Karten */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map(({ Icon, phase, title, short, long }, i) => {
            const isOpen = expanded === i;
            return (
              <div
                key={i}
                className={cn(
                  "relative rounded-xl border bg-neutral-950/60 p-8 transition-colors duration-200",
                  isOpen
                    ? "border-white/20"
                    : "border-white/[0.08] hover:border-white/[0.14]"
                )}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-neutral-300" />
                  </div>
                  <span className="text-xs text-neutral-600 uppercase tracking-widest">
                    {phase}
                  </span>
                </div>
                <h3 className="text-xl font-semibold font-heading text-white mb-3">
                  {title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-5">
                  {short}
                </p>
                <button
                  onClick={() => setExpanded(isOpen ? null : i)}
                  className="flex items-center gap-1 text-neutral-500 text-xs hover:text-neutral-300 transition-colors"
                >
                  {isOpen ? "Weniger" : "Mehr erfahren"}
                  <ChevronDown
                    className={cn(
                      "w-3 h-3 transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="text-neutral-400 text-sm leading-relaxed overflow-hidden"
                    >
                      {long}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Merksatz */}
        <div className="mt-20 text-center">
          <p className="text-2xl md:text-3xl font-semibold font-heading text-neutral-400">
            Wir bauen keine Tools.{" "}
            <span className="text-white">Wir bauen Systeme die laufen.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
