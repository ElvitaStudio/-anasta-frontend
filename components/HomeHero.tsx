"use client";

import Image from "next/image";
import { HomeHeroActions } from "@/components/HomeHeroActions";

export function HomeHero({ heroImage }: { heroImage?: string }) {
  return (
    <section className="relative min-h-[72vh] overflow-hidden md:min-h-[78vh]">
      {heroImage ? (
        <Image
          src={heroImage}
          alt=""
          fill
          className="hero-cinematic-bg object-cover opacity-50"
          priority
          sizes="100vw"
        />
      ) : null}
      <div className="lux-film-grain pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="relative z-[1] mx-auto flex min-h-[72vh] max-w-6xl flex-col items-start justify-center pl-8 pr-4 text-left md:min-h-[78vh] md:pl-16">
        <p className="hero-enter text-sm font-medium tracking-widest text-lux-gold">
          ANASTA
        </p>
        <h1 className="hero-enter mt-2 font-display text-6xl font-light leading-[0.92] tracking-tight [animation-delay:0.1s] md:text-8xl">
          <span className="block text-white">LUXE</span>
          <span className="block text-lux-gold">BUYER</span>
        </h1>
        <p className="hero-enter mt-5 max-w-xl text-lg text-white [animation-delay:0.18s]">
          Брендові сумки, взуття та аксесуари
        </p>
        <p className="hero-enter mt-2 max-w-xl text-lg font-medium text-lux-gold [animation-delay:0.22s]">
          Premium якість, що говорить сама за себе
        </p>
        <div className="hero-enter mt-6 w-full [animation-delay:0.26s]">
          <HomeHeroActions />
        </div>
      </div>
    </section>
  );
}
