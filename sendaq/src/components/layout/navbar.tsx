"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#080808]/90 backdrop-blur-md border-b border-white/[0.06]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-heading font-semibold text-white tracking-tight text-sm">
          SENDAQ
          <span className="text-neutral-500 font-normal"> Intelligence</span>
        </span>
        <Link
          href="#weg"
          className="text-sm px-4 py-2 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition-colors font-heading"
        >
          Briefing sichern
        </Link>
      </div>
    </nav>
  );
}
