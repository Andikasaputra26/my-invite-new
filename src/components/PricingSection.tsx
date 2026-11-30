"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Check } from "lucide-react";
import { formatRupiah, PACKAGES, TEMPLATES } from "@/lib/constants";

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pricing-card",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const defaultTemplateByTier = (tier: string) => {
    const match = TEMPLATES.find((t) => t.packageTier === tier);
    return match ? match.slug : TEMPLATES[0].slug;
  };

  return (
    <section
      ref={sectionRef}
      id="paket"
      className="relative z-10 bg-[#EFE8DD] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#303841]">
            Pilihan Paket
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-bold text-[#303841] sm:text-5xl">
            Harga Transparan untuk Momen Spesial
          </h2>
          <p className="mt-3 text-base text-[#303841]/75 sm:text-lg">
            Sekali klaim paket, akses editor kustomisasi langsung aktif di menu
            Undangan Saya.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`pricing-card relative flex flex-col justify-between rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                pkg.popular
                  ? "border-[#FF5722] bg-white shadow-xl ring-2 ring-[#FF5722]/15"
                  : "border-[#303841]/10 bg-white/95 shadow-sm hover:border-[#76ABAE] hover:shadow-lg"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-1 text-xs font-semibold text-white shadow-md">
                  Paling Populer
                </span>
              )}

              <div>
                <h3 className="font-editorial text-2xl font-bold text-[#303841]">
                  Paket {pkg.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#303841]/70">{pkg.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold text-[#303841] sm:text-4xl">
                    {formatRupiah(pkg.price)}
                  </span>
                  {pkg.originalPrice && (
                    <span className="text-sm text-[#303841]/45 line-through">
                      {formatRupiah(pkg.originalPrice)}
                    </span>
                  )}
                </div>

                <ul className="mt-7 space-y-3 text-sm text-[#303841]/85">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#76ABAE] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/checkout?template=${defaultTemplateByTier(pkg.name)}&package=${pkg.name}`}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                  pkg.popular
                    ? "bg-[#FF5722] text-white shadow-md hover:bg-[#E64A19]"
                    : "border border-[#303841]/25 bg-[#EFE8DD]/60 text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE] hover:text-white"
                }`}
              >
                Pilih Paket {pkg.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
