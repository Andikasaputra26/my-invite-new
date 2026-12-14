"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatRupiah, getPackageByTier, TEMPLATES } from "@/lib/constants";
import { Check, Eye, Filter } from "lucide-react";

export default function TemplatesCatalogPage() {
  const [selectedTier, setSelectedTier] = useState<string>("Semua");
  const tiers = ["Semua", "Basic", "Standard", "Premium"];
  const gridRef = useRef<HTMLElement>(null);

  const filtered =
    selectedTier === "Semua"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.packageTier === selectedTier);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".catalog-card",
        { opacity: 0, y: 30, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [selectedTier]);

  return (
    <div className="min-h-screen bg-[#EFE8DD] text-[#303841]">
      <Navbar />

      <section className="border-b border-[#303841]/10 bg-gradient-to-b from-[#303841] to-[#262D35] pb-12 pt-32 text-[#EFE8DD] sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#76ABAE]">
            Katalog Tema Undangan
          </span>
          <h1 className="mt-4 font-editorial text-4xl font-bold text-[#EFE8DD] sm:text-5xl">
            Pilih Tema yang Mewakili Kisah Cinta Anda
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#EFE8DD]/80">
            Setiap tema dapat langsung dicoba melalui preview interaktif,
            diklaim ke akun Anda, dan dikustomisasi penuh di halaman Undangan
            Saya.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#76ABAE]">
              <Filter className="h-3.5 w-3.5" />
              Filter Paket:
            </span>
            {tiers.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${selectedTier === tier
                  ? "bg-[#FF5722] text-white shadow-md"
                  : "border border-[#76ABAE]/40 bg-white/10 text-[#EFE8DD] hover:bg-[#76ABAE]/20"
                  }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section ref={gridRef} className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((tpl) => {
            const pkg = getPackageByTier(tpl.packageTier);
            return (
            <div
              key={tpl.id}
              className="catalog-card group flex flex-col overflow-hidden rounded-3xl border border-[#303841]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#76ABAE] hover:shadow-xl sm:flex-row"
            >
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#303841]/10 sm:aspect-auto sm:w-52">
                <img
                  src={tpl.previewImage}
                  alt={tpl.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {tpl.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#FF5722] px-3 py-1 text-xs font-semibold text-white shadow">
                    {tpl.badge}
                  </span>
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#76ABAE]/15 px-3 py-1 text-xs font-semibold text-[#303841]">
                      {tpl.category}
                    </span>
                    <span className="whitespace-nowrap text-xs font-semibold text-[#303841]/60">
                      Paket {tpl.packageTier}
                    </span>
                  </div>

                  <h2 className="mt-3 font-editorial text-2xl font-bold text-[#303841]">
                    {tpl.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#303841]/75">
                    {tpl.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#303841]/80">
                    {tpl.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#76ABAE]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#303841]/10 pt-4">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="whitespace-nowrap text-lg font-extrabold text-[#FF5722]">
                      {formatRupiah(pkg.price)}
                    </span>
                    {pkg.originalPrice && (
                      <span className="whitespace-nowrap text-xs text-[#303841]/45 line-through">
                        {formatRupiah(pkg.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/invitation?theme=${tpl.themeKey}`}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#303841]/25 px-3.5 py-2 text-xs font-semibold text-[#303841] transition hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#76ABAE]" />
                      <span>Preview</span>
                    </Link>
                    <Link
                      href={`/checkout?template=${tpl.slug}&package=${tpl.packageTier}`}
                      className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#E64A19]"
                    >
                      <span>Gunakan Tema</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
