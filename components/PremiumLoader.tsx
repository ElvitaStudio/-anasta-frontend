"use client";

import { useEffect, useState } from "react";

const BRIGHTEN_MS = 1500;
const PAUSE_MS = 1500;
const FADE_OUT_MS = 600;

export function PremiumLoader() {
  const [mounted, setMounted] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const startFade = window.setTimeout(
      () => setFadeOut(true),
      BRIGHTEN_MS + PAUSE_MS,
    );
    const unmount = window.setTimeout(
      () => setMounted(false),
      BRIGHTEN_MS + PAUSE_MS + FADE_OUT_MS,
    );
    return () => {
      window.clearTimeout(startFade);
      window.clearTimeout(unmount);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black ${
        fadeOut
          ? "opacity-0 transition-opacity ease-out"
          : "opacity-100"
      }`}
      style={fadeOut ? { transitionDuration: `${FADE_OUT_MS}ms` } : undefined}
      aria-hidden={fadeOut}
      aria-label="Завантаження"
    >
      <div
        className={`flex flex-col items-center ${
          fadeOut ? "" : "lux-loader-brighten"
        }`}
      >
        <div
          className="overflow-hidden rounded-full border-4 border-white"
          style={{ boxShadow: "0 0 60px rgba(212, 175, 55, 0.9)" }}
        >
          <div className="h-48 w-48 overflow-hidden rounded-full border border-lux-gold/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/anasta-logo.png"
              alt="ANASTA"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>

        <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.5em] text-white/85 md:text-[11px]">
          ANASTA
        </p>
        <p className="mt-2 font-display text-sm font-light uppercase tracking-[0.42em] text-lux-gold md:text-base">
          LUXE BUYER
        </p>
        <div className="mt-4 h-px w-28 bg-gradient-to-r from-transparent via-lux-gold/70 to-transparent md:w-32" />
      </div>
    </div>
  );
}
