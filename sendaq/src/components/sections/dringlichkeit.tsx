import Image from "next/image";

export function DringlichkeitSection() {
  return (
    <section id="dringlichkeit" className="relative overflow-hidden py-32 md:py-48">
      {/* Background image — Bewegungsunschärfe, dunkle Straße */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80&fit=crop&auto=format"
          alt=""
          fill
          className="object-cover opacity-[0.12] grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-[#080808]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-neutral-500 text-xs uppercase tracking-widest mb-8">
          Warum jetzt
        </p>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-10 leading-tight">
          KI ist kein
          <br />
          Nice to have mehr
        </h2>
        <p className="text-neutral-300 text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto">
          Wer sein Geschäft heute nicht mit KI aufstellt, wird später darauf
          angewiesen sein. Und dann wird es teuer. Der günstige Zeitpunkt ist
          jetzt.
        </p>
      </div>
    </section>
  );
}
