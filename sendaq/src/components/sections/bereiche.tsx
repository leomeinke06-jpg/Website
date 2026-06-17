"use client";
import { TrendingUp, Megaphone, Package, MessageSquare, BarChart3, Users } from "lucide-react";
import { DarkGrid } from "@/components/ui/dark-grid";

const bereiche = [
  {
    icon: TrendingUp,
    title: "Vertrieb",
    /* TODO Leo */ desc: "Wir automatisieren Ihren Lead-Aufbau und sorgen dafür dass kein Interessent verloren geht.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    /* TODO Leo */ desc: "KI-gestützte Inhalte und Kampagnen die genau Ihre Zielgruppe erreichen.",
  },
  {
    icon: Package,
    title: "Fulfillment",
    /* TODO Leo */ desc: "Abläufe die sich selbst steuern und Ihre operative Kapazität skalieren.",
  },
  {
    icon: MessageSquare,
    /* TODO Leo */ title: "Kundenservice",
    /* TODO Leo */ desc: "Automatisierter Erstkontakt und Anfragenbearbeitung rund um die Uhr.",
  },
  {
    icon: BarChart3,
    /* TODO Leo */ title: "Controlling",
    /* TODO Leo */ desc: "Echtzeit-Übersicht Ihrer Zahlen damit Sie immer wissen wo Sie stehen.",
  },
  {
    icon: Users,
    /* TODO Leo */ title: "Personal",
    /* TODO Leo */ desc: "Wiederkehrende HR-Prozesse die automatisch ablaufen ohne Ihr Team zu belasten.",
  },
];

export function BereicheSection() {
  return (
    <section id="bereiche">
      <DarkGrid
        label="Leistungsbereiche"
        headline="Wir kümmern uns um jeden Teilbereich"
        items={bereiche}
      />
    </section>
  );
}
