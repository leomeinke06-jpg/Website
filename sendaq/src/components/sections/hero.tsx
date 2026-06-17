"use client";
import Link from "next/link";
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

export function HeroSection() {
  return (
    <section id="hero" className="pt-16">
      <Card className="w-full min-h-[600px] bg-black/[0.96] relative overflow-hidden rounded-none border-0 border-b border-white/[0.06]">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        <div className="flex flex-col md:flex-row h-full min-h-[600px]">
          {/* Left content */}
          <div className="flex-1 p-8 md:p-16 relative z-10 flex flex-col justify-center">
            {/* Brand — groß und prominent */}
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-600 font-sans">
                Willkommen bei
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl md:text-4xl font-bold font-heading text-white tracking-tight">
                  SENDAQ
                </span>
                <span className="text-xl md:text-2xl font-light font-heading text-neutral-400 tracking-widest">
                  INTELLIGENCE
                </span>
              </div>
              <div className="mt-2 h-px w-24 bg-gradient-to-r from-white/40 to-transparent" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 leading-tight">
              Mit Künstlicher Intelligenz
              <br />
              Ihr Geschäft maximieren
            </h1>
            <p className="mt-6 text-neutral-300 text-lg max-w-lg leading-relaxed">
              Wir bauen keine Tools. Wir bauen Systeme die laufen.
            </p>
            <div className="mt-10">
              <Link
                href="#weg"
                className="inline-flex items-center px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition-colors font-heading"
              >
                Kostenloses Briefing sichern
              </Link>
            </div>
          </div>

          {/* Right content */}
          <div className="flex-1 relative min-h-[300px] md:min-h-0">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
    </section>
  );
}
