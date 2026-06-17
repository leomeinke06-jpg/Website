import { Navbar } from "@/components/layout/navbar";
import { DarkGradientBg } from "@/components/ui/elegant-dark-pattern";
import { HeroSection } from "@/components/sections/hero";
import { DringlichkeitSection } from "@/components/sections/dringlichkeit";
import { LeistungSection } from "@/components/sections/leistung";
import { BereicheSection } from "@/components/sections/bereiche";
import { FuerWenSection } from "@/components/sections/fuer-wen";
import { BeispieleSection } from "@/components/sections/beispiele";
import { SaasSection } from "@/components/sections/saas";
import { WegSection } from "@/components/sections/weg";
import { UeberSection } from "@/components/sections/ueber";
import { CtaFinalSection } from "@/components/sections/cta-final";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <DarkGradientBg>
          <DringlichkeitSection />
          <LeistungSection />
          <BereicheSection />
          <FuerWenSection />
          <BeispieleSection />
          <SaasSection />
          <WegSection />
          <UeberSection />
          <CtaFinalSection />
        </DarkGradientBg>
      </main>
    </>
  );
}
