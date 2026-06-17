import Link from "next/link";

export function CtaFinalSection() {
  return (
    <section
      id="cta-final"
      className="py-32 md:py-48 bg-black relative overflow-hidden"
    >
      {/* Subtiler Radial-Gradient als Tiefe */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="text-neutral-500 text-xs uppercase tracking-widest mb-8">
          Letzter Schritt
        </p>

        {/* TODO Leo: Headline anpassen */}
        <h2 className="text-5xl md:text-6xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-8 leading-tight">
          Schauen wir wo bei Ihnen Stellen offen sind
        </h2>

        <p className="text-neutral-400 text-lg mb-12 leading-relaxed">
          Das Briefing ist kostenlos. Kein Pitch, keine Verbindlichkeit. Nur
          ein ehrliches Gespräch.
        </p>

        {/* TODO Leo: Calendly-Link eintragen */}
        <Link
          href="#"
          className="inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition-colors font-heading text-lg"
        >
          Kostenloses Briefing sichern
        </Link>

        {/* TODO Leo: Kontaktdaten einfügen */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-neutral-600 text-sm">
          <span>〈E-Mail〉</span>
          <span className="w-1 h-1 rounded-full bg-neutral-700" />
          <span>〈LinkedIn〉</span>
          <span className="w-1 h-1 rounded-full bg-neutral-700" />
          <span>〈Calendly〉</span>
        </div>
      </div>
    </section>
  );
}
