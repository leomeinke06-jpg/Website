"use client";
import { Suspense, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

function webGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface SplineSceneProps {
  scene: string;
  className?: string;
}

function SplineFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden flex items-center justify-center",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,_rgba(255,255,255,0.04)_0%,_transparent_70%)]" />
      {/* Abstrakter Ring-Stack als visueller Platzhalter */}
      <div className="relative flex items-center justify-center w-64 h-64">
        <div className="absolute w-64 h-64 rounded-full border border-white/[0.06] animate-[spin_20s_linear_infinite]" />
        <div className="absolute w-48 h-48 rounded-full border border-white/[0.08] animate-[spin_14s_linear_infinite_reverse]" />
        <div className="absolute w-32 h-32 rounded-full border border-white/[0.10] animate-[spin_9s_linear_infinite]" />
        <div className="w-4 h-4 rounded-full bg-white/20" />
      </div>
    </div>
  );
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(webGLAvailable());
  }, []);

  // Während Prüfung: Spinner
  if (supported === null) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-neutral-950",
          className
        )}
      >
        <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
      </div>
    );
  }

  // Kein WebGL: stiller Fallback
  if (!supported) {
    return <SplineFallback className={className} />;
  }

  return (
    <Suspense fallback={<SplineFallback className={className} />}>
      <Spline scene={scene} className={className} />
    </Suspense>
  );
}
