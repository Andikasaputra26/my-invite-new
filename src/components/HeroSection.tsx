"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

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
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
        }
      );

      gsap.to(".hero-orb", {
        y: -22,
        duration: 3.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.7,
      });

      // ScrollTrigger parallax & subtle fade on scroll
      gsap.to(".hero-bg-media", {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-inner", {
        y: -48,
        opacity: 0.35,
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
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#303841] px-4 pb-16 pt-24 text-center text-[#EFE8DD]"
    >
      <video
        className="hero-bg-media absolute inset-0 h-full w-full object-cover opacity-40"
        src="/marry.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#303841]/85 via-[#303841]/60 to-[#303841]/95" />

      {/* Subtle Ambient Orbs */}
      <div className="hero-orb pointer-events-none absolute -top-20 left-10 h-64 w-64 rounded-full bg-[#76ABAE]/25 blur-3xl" />
      <div className="hero-orb pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#FF5722]/20 blur-3xl" />

      <div className="hero-inner relative z-10 mx-auto max-w-4xl">
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EFE8DD] backdrop-blur-md">
          <span>Marketplace Undangan Digital Premium</span>
        </div>

        <h1 className="hero-stagger mt-6 font-editorial text-3xl font-bold leading-[1.15] tracking-tight text-[#EFE8DD] sm:text-5xl md:text-6xl lg:text-7xl">
          Abadikan Momen Suci dalam{" "}
          <span className="text-[#76ABAE]">Undangan Elegan</span>
        </h1>

        <p className="hero-stagger mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#EFE8DD]/85 sm:mt-6 sm:text-lg">
          Pilih tema eksklusif, kustomisasi nama mempelai, jadwal acara, galeri,
          hingga amplop digital langsung dari browser—lalu bagikan tautan
          pribadi ke setiap tamu.
        </p>

        <div className="hero-stagger mt-8 flex flex-col items-center justify-center gap-3.5 sm:mt-9 sm:flex-row sm:gap-4">
          <Link
            href="/templates"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF5722] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#FF5722]/30 transition-all hover:scale-[1.03] hover:bg-[#E64A19] hover:shadow-2xl sm:w-auto sm:px-8 sm:py-4 sm:text-base"
          >
            <span>Jelajahi Katalog Tema</span>
            <ArrowRight className="h-5 w-5" />
          </Link>

          <Link
            href="/my-invitations"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#76ABAE]/60 bg-[#303841]/60 px-6 py-3.5 text-sm font-semibold text-[#EFE8DD] backdrop-blur-md transition-all hover:bg-[#76ABAE]/20 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
          >
            <PlayCircle className="h-5 w-5 text-[#76ABAE]" />
            <span>Buka Undangan Saya</span>
          </Link>
        </div>

        {/* Key Highlights */}
        <div className="hero-stagger mx-auto mt-10 grid max-w-2xl grid-cols-1 divide-y divide-[#EFE8DD]/15 rounded-2xl border border-[#76ABAE]/30 bg-[#303841]/70 p-4 backdrop-blur-md sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:p-5">
          <div className="py-2 sm:py-0">
            <p className="text-lg font-bold text-[#EFE8DD] sm:text-2xl">4 Tema</p>
            <p className="text-xs text-[#76ABAE] sm:text-sm">Kurasi Eksklusif</p>
          </div>
          <div className="py-2 sm:py-0">
            <p className="text-lg font-bold text-[#EFE8DD] sm:text-2xl">Instan</p>
            <p className="text-xs text-[#76ABAE] sm:text-sm">Edit &amp; Bagikan Link</p>
          </div>
          <div className="py-2 sm:py-0">
            <p className="text-lg font-bold text-[#EFE8DD] sm:text-2xl">100%</p>
            <p className="text-xs text-[#76ABAE] sm:text-sm">Mobile Responsive</p>
          </div>
        </div>
      </div>
    </section>
  );
}
