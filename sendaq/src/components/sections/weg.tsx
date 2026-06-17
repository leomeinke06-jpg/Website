import Link from "next/link";

const schritte = [
  {
    nr: "01",
    title: "Kostenloses Briefing",
    text: "Wir schauen gemeinsam wo bei Ihnen Stellen offen sind.",
  },
  {
    nr: "02",
    title: "Erstberatung",
    text: "Wir gehen tiefer und zeigen den konkreten Weg.",
  },
];

export function WegSection() {
  return (
    <section id="weg" className="py-24 md:py-32 bg-neutral-950/40">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-6">
          Der Einstieg
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-16">
          Der Einstieg ist klar und kostenlos
        </h2>

        <div className="space-y-4 mb-16">
          {schritte.map(({ nr, title, text }, i) => (
            <div
              key={i}
              className="flex gap-8 items-start rounded-xl border border-white/[0.08] bg-black/40 p-8"
            >
              <span className="text-5xl font-bold font-heading text-neutral-800 shrink-0 leading-none">
                {nr}
              </span>
              <div>
                <h3 className="text-xl font-semibold font-heading text-white mb-2">
                  {title}
                </h3>
                <p className="text-neutral-400 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="#cta-final"
            className="inline-flex items-center px-8 py-4 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition-colors font-heading text-lg"
          >
            Kostenloses Briefing sichern
          </Link>
        </div>
      </div>
    </section>
  );
}
