"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  ArrowRight,
  Layers,
  Move3d,
  PlayCircle,
  Type,
  Waves,
} from "lucide-react";
import HeroLettraCanvas, {
  type LettraEffectMode,
  type LettraFontStyle,
} from "@/components/HeroLettraCanvas";

const EFFECT_OPTIONS: {
  id: LettraEffectMode;
  label: string;
  icon: "ripple" | "wipe" | "kinetic";
}[] = [
    { id: "ripple", label: "Ripple", icon: "ripple" },
    { id: "wipe", label: "Wipe", icon: "wipe" },
    { id: "kinetic", label: "Kinetic", icon: "kinetic" },
  ];

const FONT_OPTIONS: { id: LettraFontStyle; label: string }[] = [
  { id: "serif", label: "Editorial" },
  { id: "script", label: "Script" },
  { id: "sans", label: "Modern" },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [coupleText, setCoupleText] = useState("Arga & Kinanti");
  const [effectMode, setEffectMode] = useState<LettraEffectMode>("ripple");
  const [fontStyle, setFontStyle] = useState<LettraFontStyle>("serif");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".hero-stagger", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        ".hero-stagger",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.to(".hero-orb", {
        y: -20,
        duration: 3.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.7,
      });

      gsap.to(".hero-bg-media", {
        yPercent: 16,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-inner", {
        y: -36,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#303841] px-4 pb-16 pt-24 text-[#EFE8DD] sm:px-6 sm:pt-28 lg:px-8"
    >
      <video
        className="hero-bg-media absolute inset-0 h-full w-full object-cover opacity-30"
        src="/marry.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#303841]/90 via-[#303841]/75 to-[#303841]/95" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #76ABAE 1px, transparent 1px), linear-gradient(to bottom, #76ABAE 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="hero-orb pointer-events-none absolute -top-24 left-8 h-64 w-64 rounded-full bg-[#76ABAE]/20 blur-3xl" />
      <div className="hero-orb pointer-events-none absolute bottom-10 right-8 h-72 w-72 rounded-full bg-[#FF5722]/15 blur-3xl" />

      <div className="hero-inner relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="text-center lg:col-span-6 lg:text-left">
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EFE8DD] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#FF5722]" />
            <span>Interactive 3D Type · Undangan Digital</span>
          </div>

          <h1 className="hero-stagger mt-6 font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-[#EFE8DD] sm:text-5xl lg:text-6xl">
            Abadikan Momen Suci dalam{" "}
            <span className="text-[#76ABAE]">Undangan Elegan</span>
          </h1>

          <p className="hero-stagger mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#EFE8DD]/85 sm:text-base lg:mx-0 lg:text-lg">
            Pilih tema eksklusif dengan tipografi ekspresif, kustomisasi nama
            mempelai, jadwal acara, galeri, hingga amplop digital langsung dari
            browser—lalu bagikan tautan pribadi ke setiap tamu.
          </p>

          <div className="hero-stagger mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <Link
              href="/templates"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF5722] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#FF5722]/30 transition-all hover:scale-[1.02] hover:bg-[#E64A19] hover:shadow-2xl sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <span>Jelajahi Katalog Tema</span>
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/my-invitations"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#76ABAE]/60 bg-[#303841]/70 px-6 py-3.5 text-sm font-semibold text-[#EFE8DD] backdrop-blur-md transition-all hover:bg-[#76ABAE]/20 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <PlayCircle className="h-5 w-5 text-[#76ABAE]" />
              <span>Buka Undangan Saya</span>
            </Link>
          </div>

          <div className="hero-stagger mx-auto mt-9 grid max-w-xl grid-cols-3 divide-x divide-[#EFE8DD]/15 rounded-2xl border border-[#76ABAE]/30 bg-[#303841]/75 p-4 text-center backdrop-blur-md lg:mx-0">
            <div className="px-2">
              <p className="text-base font-bold text-[#EFE8DD] sm:text-xl">4 Tema</p>
              <p className="text-[11px] text-[#76ABAE] sm:text-xs">Kurasi Eksklusif</p>
            </div>
            <div className="px-2">
              <p className="text-base font-bold text-[#EFE8DD] sm:text-xl">Instan</p>
              <p className="text-[11px] text-[#76ABAE] sm:text-xs">Edit &amp; Bagikan</p>
            </div>
            <div className="px-2">
              <p className="text-base font-bold text-[#EFE8DD] sm:text-xl">100%</p>
              <p className="text-[11px] text-[#76ABAE] sm:text-xs">Mobile Ready</p>
            </div>
          </div>
        </div>

        <div className="hero-stagger lg:col-span-6">
          <div className="relative">
            <div className="mb-1 flex items-center justify-between px-2 font-mono text-[11px] text-[#76ABAE]">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FF5722]" />
                <span>3D LEAF · FROM EVERY ANGLE</span>
              </div>
              <span className="text-[#EFE8DD]/70">GESER / DRAG &amp; SCROLL</span>
            </div>

            <HeroLettraCanvas
              coupleText={coupleText}
              effectMode={effectMode}
              fontStyle={fontStyle}
            />

            <div className="mt-2 space-y-3 rounded-2xl border border-[#76ABAE]/30 bg-[#242B33]/85 p-4 shadow-xl shadow-black/30 backdrop-blur-md">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label
                  htmlFor="hero-couple-input"
                  className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#76ABAE]"
                >
                  <Type className="h-3.5 w-3.5" />
                  <span>Nama Mempelai</span>
                </label>
                <input
                  id="hero-couple-input"
                  type="text"
                  maxLength={28}
                  value={coupleText}
                  onChange={(e) => setCoupleText(e.target.value)}
                  placeholder="Contoh: Arga & Kinanti"
                  className="w-full rounded-xl border border-[#76ABAE]/30 bg-[#303841]/80 px-3 py-1.5 text-sm font-medium text-[#EFE8DD] placeholder:text-[#EFE8DD]/40 focus:border-[#FF5722] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {EFFECT_OPTIONS.map((item) => {
                    const active = effectMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setEffectMode(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${active
                          ? "bg-[#FF5722] text-white shadow-sm"
                          : "border border-[#76ABAE]/25 bg-[#303841]/60 text-[#EFE8DD]/80 hover:border-[#76ABAE]/60 hover:text-[#EFE8DD]"
                          }`}
                      >
                        {item.icon === "ripple" && <Waves className="h-3 w-3" />}
                        {item.icon === "wipe" && <Layers className="h-3 w-3" />}
                        {item.icon === "kinetic" && <Move3d className="h-3 w-3" />}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  {FONT_OPTIONS.map((font) => {
                    const active = fontStyle === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => setFontStyle(font.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${active
                          ? "bg-[#76ABAE] text-[#303841]"
                          : "text-[#EFE8DD]/70 hover:bg-[#303841] hover:text-[#EFE8DD]"
                          }`}
                      >
                        {font.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
