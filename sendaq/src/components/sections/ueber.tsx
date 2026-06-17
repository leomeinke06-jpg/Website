import Image from "next/image";

export function UeberSection() {
  return (
    <section id="ueber" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-neutral-500 text-xs uppercase tracking-widest text-center mb-6">
          Wer dahintersteckt
        </p>
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 text-center mb-16">
          Über Leo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center max-w-5xl mx-auto">
          {/* Foto */}
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-neutral-900">
              <Image
                src="/leo.jpg"
                alt="Leo Meinke, CEO SENDAQ Intelligence"
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-6 left-6">
              <p className="text-white font-semibold font-heading text-lg">
                Leo Meinke
              </p>
              <p className="text-neutral-400 text-sm">CEO, SENDAQ Intelligence</p>
            </div>
          </div>

          {/* Story */}
          <div className="space-y-6">
            <p className="text-neutral-200 text-xl font-heading font-semibold leading-snug">
              KI ist überall. Die Frage ist nur, wer sie richtig einsetzt.
            </p>
            <div className="space-y-5 text-neutral-400 text-base leading-relaxed">
              <p>
                Ich habe SENDAQ gegründet, weil ich gesehen habe wie viel
                Potenzial in Unternehmen steckt, das ungenutzt bleibt. Nicht
                weil es fehlt, sondern weil die Struktur nicht stimmt.
              </p>
              <p>
                KI effizient einzusetzen ist kein Technologie-Thema. Es ist ein
                Entscheidungs-Thema. Wer die richtigen Systeme aufbaut, übertrifft
                seinen jetzigen Stand schneller als er denkt.
              </p>
              <p>
                Genau das zeige ich jedem Inhaber mit dem ich arbeite.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06]">
              <p className="text-white font-heading font-semibold text-base">
                Durch die richtige Struktur übertrifft man seinen jetzigen Stand
                komplett.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
