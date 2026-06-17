"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface DarkGridItem {
  title: string;
  icon: LucideIcon;
  desc: string;
  badge?: string;
}

interface DarkGridProps {
  label?: string;
  headline: string;
  items: DarkGridItem[];
}

export function DarkGrid({ label, headline, items }: DarkGridProps) {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        {label && (
          <p className="text-xs tracking-widest text-zinc-500 uppercase mb-3">
            {label}
          </p>
        )}
        <h2 className="text-4xl md:text-5xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-16">
          {headline}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title, icon: Icon, desc, badge }) => (
            <Card
              key={title}
              className="group relative overflow-visible border-zinc-800 bg-gradient-to-b from-zinc-950/60 to-zinc-950/30 p-0 transition-colors duration-300 hover:border-zinc-700 rounded-xl"
            >
              {/* Gradient-Overlay bei Hover */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-white/10 via-white/5 to-transparent" />
              </div>

              {/* Innerer Glow bei Hover */}
              <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-white/0 to-white/0 group-hover:from-white/[0.03] group-hover:to-white/[0.06] transition-colors" />

              {/* Weiße Ecken bei Hover */}
              <div className="pointer-events-none absolute inset-0 hidden group-hover:block">
                <div className="absolute -left-[3px] -top-[3px] h-2.5 w-2.5 bg-white/80" />
                <div className="absolute -right-[3px] -top-[3px] h-2.5 w-2.5 bg-white/80" />
                <div className="absolute -left-[3px] -bottom-[3px] h-2.5 w-2.5 bg-white/80" />
                <div className="absolute -right-[3px] -bottom-[3px] h-2.5 w-2.5 bg-white/80" />
              </div>

              <CardHeader className="relative z-10 flex flex-row items-start gap-3 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900/70 text-zinc-200 shrink-0">
                  <Icon className="h-5 w-5 text-zinc-200" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base font-medium text-zinc-100 font-heading">
                      {title}
                    </CardTitle>
                    {badge && (
                      <span className="rounded-full border border-zinc-600 px-2 py-0.5 text-[10px] leading-none text-zinc-300">
                        {badge}
                      </span>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="relative z-10 px-6 pb-6 text-sm text-zinc-400 leading-relaxed">
                {desc}
              </CardContent>

              <motion.div
                className="pointer-events-none absolute inset-0 rounded-xl"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
