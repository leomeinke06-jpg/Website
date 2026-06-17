import { Users, Building2, Landmark } from "lucide-react";

const groessen = [
  {
    Icon: Users,
    label: "1 bis 5 Mitarbeiter",
    /* TODO Leo */ text: "Auch als kleines Team konkurrieren Sie mit KI wie ein größeres Unternehmen.",
  },
  {
    Icon: Building2,
    label: "10 bis 50 Mitarbeiter",
    /* TODO Leo */ text: "Wachstum ohne proportionalen Personalaufbau weil Systeme die Arbeit übernehmen.",
  },
  {
    Icon: Landmark,
    label: "Ab 100 und offen",
    /* TODO Leo */ text: "Komplexe Strukturen werden schlanker weil Prozesse endlich automatisiert laufen.",
  },
];

const branchen = [
  {
    name: "Mittelständler",
    text: "Prozesse die über Jahrzehnte gewachsen sind werden KI-fähig ohne alles neu zu bauen.",
  },
  {
    name: "Coaches und Berater",
    text: "Onboarding, Nachverfolgung und Inhalte laufen automatisch während Sie beraten.",
  },
  {
    name: "Dienstleister",
    text: "Vom Angebot bis zur Abrechnung übernimmt KI den operativen Overhead.",
  },
];

export function FuerWenSection() {
  return (
    <section id="fuer-wen" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-6">
          Für wen
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-16">
          Von klein bis groß.
          <br />
          Entschieden wird im Gespräch.
        </h2>

        {/* Größen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {groessen.map(({ Icon, label, text }, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.08] bg-neutral-950/60 p-8 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-white/[0.06] flex items-center justify-center mx-auto mb-5">
                <Icon className="w-5 h-5 text-neutral-300" />
              </div>
              <h3 className="text-base font-semibold font-heading text-white mb-3">
                {label}
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Branchen */}
        <div className="border-t border-white/[0.06] pt-12">
          <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-8">
            Beispiel-Branchen
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {branchen.map(({ name, text }, i) => (
              <div
                key={i}
                className="rounded-lg border border-white/[0.06] bg-black/30 p-6"
              >
                <h4 className="text-sm font-semibold text-white mb-2 font-heading">
                  {name}
                </h4>
                <p className="text-neutral-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
