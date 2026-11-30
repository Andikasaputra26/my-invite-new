"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight } from "lucide-react";

export default function PromoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".promo-reveal",
        { opacity: 0, y: 26, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="promo"
      className="relative overflow-hidden bg-[#76ABAE] py-16 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#EFE8DD]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#303841]/25 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
        <div className="promo-reveal max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#303841]/25 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#EFE8DD] backdrop-blur">
            Penawaran Spesial Pasangan
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl">
            Hemat Hingga 20% untuk Paket Standard &amp; Premium
          </h2>
          <p className="mt-2 text-sm text-[#EFE8DD] sm:text-base">
            Klaim tema favorit Anda sekarang, lengkapi kisah cinta serta amplop
            digital, dan bagikan tautan pribadi ke seluruh tamu undangan.
          </p>
        </div>

        <Link
          href="/templates"
          className="promo-reveal inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FF5722] px-7 py-3.5 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-[#E64A19]"
        >
          <span>Pilih Tema Sekarang</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
