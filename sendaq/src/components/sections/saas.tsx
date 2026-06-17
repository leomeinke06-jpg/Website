import Image from "next/image";
import { Zap } from "lucide-react";

export function SaasSection() {
  return (
    <section id="saas" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-6">
          SaaS-Lösungen
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-6">
          Fertige Systeme für klare Probleme
        </h2>
        <p className="text-neutral-400 text-center max-w-2xl mx-auto mb-16 leading-relaxed">
          Für einzelne Branchen bauen wir spezialisierte Systeme die ein
          konkretes Problem lösen. Monatlich mietbar, sofort einsatzbereit.
        </p>

        {/* Featured System */}
        <div className="max-w-3xl mx-auto">
          <div className="rounded-xl border border-white/[0.10] bg-neutral-950/80 overflow-hidden">
            <div className="relative h-56 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&fit=crop&auto=format"
                alt="SENDAQ System"
                fill
                className="object-cover grayscale opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  {/* TODO Leo */}
                  <span className="text-neutral-500 text-xs uppercase tracking-widest">
                    Beispiel-System
                  </span>
                </div>
                {/* TODO Leo: Branche, Problem und Systemname anpassen */}
                <h3 className="text-2xl font-bold font-heading text-white">
                  SENDAQ Handwerk Pro
                </h3>
                <p className="text-neutral-400 mt-2 text-sm">
                  Automatisierte Angebots- und Auftragsabwicklung für
                  Handwerksbetriebe ab 10 Mitarbeitern
                </p>
              </div>
            </div>
            <div className="p-8 border-t border-white/[0.06] flex items-center justify-between">
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-widest mb-1">
                  Monatlich mietbar
                </p>
                {/* TODO Leo: Preis eintragen */}
                <p className="text-white font-semibold text-lg font-heading">
                  Ab 〈Preis〉 / Monat
                </p>
              </div>
              <span className="text-xs text-neutral-500 bg-white/[0.04] border border-white/[0.06] px-3 py-1.5 rounded">
                Sofort einsatzbereit
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
