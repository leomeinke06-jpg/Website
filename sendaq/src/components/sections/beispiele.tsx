import Image from "next/image";

const szenarien = [
  {
    /* TODO Leo */ branche: "Handwerksbetrieb",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&fit=crop&auto=format",
    /* TODO Leo */ ausgangslage:
      "Angebotserstellung war rein manuell und dauerte 2 bis 3 Tage pro Anfrage.",
    /* TODO Leo */ was: "KI-System für automatische Angebotserstellung auf Basis bestehender Preislisten und Kundendaten.",
    /* TODO Leo */ ergebnis:
      "Angebote in unter 2 Stunden fertig, 40 Prozent mehr operative Kapazität frei.",
  },
  {
    /* TODO Leo */ branche: "Online-Handel",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&fit=crop&auto=format",
    /* TODO Leo */ ausgangslage:
      "Support-Anfragen überlasteten das Team, Rücklaufquoten stiegen kontinuierlich.",
    /* TODO Leo */ was: "KI-gestützter Support-Assistent mit vollständiger Produktdaten-Integration.",
    /* TODO Leo */ ergebnis:
      "70 Prozent der Anfragen vollautomatisch beantwortet, Rücklaufquote halbiert.",
  },
  {
    /* TODO Leo */ branche: "Coaching und Beratung",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&fit=crop&auto=format",
    /* TODO Leo */ ausgangslage:
      "Onboarding neuer Klienten kostete 3 bis 4 Stunden pro Person.",
    /* TODO Leo */ was: "Vollautomatisiertes Onboarding mit personalisierten E-Mail-Sequenzen und Aufgabenpaketen.",
    /* TODO Leo */ ergebnis:
      "Onboarding läuft ohne manuellen Aufwand, 5 bis 6 Stunden pro Woche eingespart.",
  },
];

export function BeispieleSection() {
  return (
    <section id="beispiele" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-6">
          In der Praxis
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-16">
          So sieht das in der Praxis aus
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {szenarien.map(({ branche, image, ausgangslage, was, ergebnis }, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.08] bg-black/40 overflow-hidden group"
            >
              {/* Bild — ohne Badge */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={image}
                  alt={branche}
                  fill
                  className="object-cover grayscale opacity-50 group-hover:opacity-60 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/20" />
                <div className="absolute bottom-3 left-4">
                  <h3 className="text-white font-semibold font-heading">
                    {branche}
                  </h3>
                </div>
              </div>

              {/* Inhalt */}
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-neutral-600 text-xs uppercase tracking-widest mb-1">
                    Ausgangslage
                  </p>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    {ausgangslage}
                  </p>
                </div>
                <div>
                  <p className="text-neutral-600 text-xs uppercase tracking-widest mb-1">
                    Was wir gemacht haben
                  </p>
                  <p className="text-neutral-300 text-sm leading-relaxed">{was}</p>
                </div>
                <div className="border-t border-white/[0.06] pt-4">
                  <p className="text-neutral-600 text-xs uppercase tracking-widest mb-1">
                    Ergebnis
                  </p>
                  <p className="text-white text-sm font-medium leading-relaxed">
                    {ergebnis}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
