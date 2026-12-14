"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Eye, X, ExternalLink, Smartphone, Check } from "lucide-react";
import { formatRupiah, getPackageByTier, TEMPLATES } from "@/lib/constants";
import type { TemplateItem } from "@/lib/types";

export default function DemoAppSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateItem | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".demo-card",
        { opacity: 0, y: 36 },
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedTemplate(null);
    };
    if (selectedTemplate) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedTemplate]);

  const openPreview = (tpl: TemplateItem) => {
    setSelectedTemplate(tpl);
    setIsLoading(true);
  };

  const previewUrl = selectedTemplate
    ? `/invitation?theme=${selectedTemplate.themeKey}`
    : "/invitation";

  return (
    <>
      <section
        ref={sectionRef}
        id="katalog"
        className="relative z-10 bg-[#EFE8DD] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#303841]">
              Katalog Template Pilihan
            </span>
            <h2 className="mt-4 font-editorial text-3xl font-bold text-[#303841] sm:text-5xl">
              Tema Undangan Siap Pakai &amp; Kustomisasi
            </h2>
            <p className="mt-3 text-base text-[#303841]/75 sm:text-lg">
              Lihat pratinjau interaktif langsung di layar ponsel atau langsung
              klaim ke akun Anda untuk disesuaikan.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {TEMPLATES.map((tpl) => {
              const pkg = getPackageByTier(tpl.packageTier);
              return (
              <div
                key={tpl.id}
                className="demo-card group flex flex-col overflow-hidden rounded-3xl border border-[#303841]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#76ABAE]/50 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#303841]/10">
                  <img
                    src={tpl.previewImage}
                    alt={tpl.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#303841]/85 via-[#303841]/20 to-transparent" />

                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EFE8DD]/95 px-3 py-1 text-xs font-semibold text-[#303841] backdrop-blur">
                      {tpl.category}
                    </span>
                    {tpl.badge && (
                      <span className="rounded-full bg-[#FF5722] px-3 py-1 text-xs font-semibold text-white shadow">
                        {tpl.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 text-[#EFE8DD]">
                    <p className="text-xs font-medium text-[#76ABAE]">
                      Paket {tpl.packageTier}
                    </p>
                    <h3 className="font-editorial text-2xl font-bold leading-snug text-white">
                      {tpl.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="line-clamp-2 text-sm leading-relaxed text-[#303841]/75">
                      {tpl.description}
                    </p>
                  </div>

                  <div>
                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                      <span className="text-lg font-extrabold text-[#FF5722]">
                        {formatRupiah(pkg.price)}
                      </span>
                      {pkg.originalPrice && (
                        <span className="text-xs text-[#303841]/45 line-through">
                          {formatRupiah(pkg.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => openPreview(tpl)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#303841]/20 bg-[#EFE8DD]/60 px-3 py-2.5 text-xs font-semibold text-[#303841] transition hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#76ABAE]" />
                        <span>Preview</span>
                      </button>
                      <Link
                        href={`/checkout?template=${tpl.slug}&package=${tpl.packageTier}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF5722] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#E64A19]"
                      >
                        <span>Pilih Tema</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-full border border-[#303841]/25 bg-white px-7 py-3 text-sm font-semibold text-[#303841] shadow-sm transition hover:border-[#76ABAE] hover:bg-[#76ABAE]/10"
            >
              <span>Lihat Detail Katalog Lengkap</span>
              <ExternalLink className="h-4 w-4 text-[#FF5722]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Responsive Preview Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[9999] overflow-y-auto bg-[#303841]/85 p-2 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedTemplate(null)}
        >
          <div className="flex min-h-full items-start justify-center py-2 sm:items-center sm:py-0">
            <div
              className="relative w-full max-w-5xl rounded-3xl border border-[#76ABAE]/30 bg-[#EFE8DD] p-4 shadow-2xl animate-slideUp sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedTemplate(null)}
                aria-label="Tutup preview"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#303841] shadow transition hover:bg-[#FF5722] hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="space-y-4 pr-10 lg:col-span-5 lg:space-y-5 lg:pr-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3 py-1 text-xs font-semibold text-[#303841]">
                    <Smartphone className="h-3.5 w-3.5 text-[#FF5722]" />
                    Live Mobile Preview
                  </span>

                  <div>
                    <h3 className="font-editorial text-3xl font-bold text-[#303841]">
                      {selectedTemplate.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#FF5722]">
                      {selectedTemplate.category} • Paket {selectedTemplate.packageTier} •{" "}
                      {formatRupiah(getPackageByTier(selectedTemplate.packageTier).price)}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#303841]/80">
                    {selectedTemplate.description}
                  </p>

                  <ul className="space-y-2.5 text-sm text-[#303841]">
                    {selectedTemplate.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#76ABAE] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col">
                    <Link
                      href={`/checkout?template=${selectedTemplate.slug}&package=${selectedTemplate.packageTier}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5722] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#E64A19]"
                    >
                      <span>Gunakan &amp; Kustomisasi Tema Ini</span>
                    </Link>
                    <Link
                      href={previewUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#303841]/25 bg-white px-6 py-3 text-sm font-semibold text-[#303841] transition hover:bg-[#303841]/5"
                    >
                      <ExternalLink className="h-4 w-4 text-[#76ABAE]" />
                      <span>Buka Layar Penuh</span>
                    </Link>
                  </div>
                </div>

                {/* Phone Mockup - Fluid Responsive */}
                <div className="flex justify-center lg:col-span-7">
                  <div className="relative h-[480px] w-full max-w-[280px] rounded-[2rem] border-[6px] border-[#303841] bg-[#303841] shadow-2xl sm:h-[620px] sm:max-w-[350px] sm:rounded-[2.5rem] sm:border-[10px]">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.55rem] bg-white sm:rounded-[1.85rem]">
                      {isLoading && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#EFE8DD]">
                          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#76ABAE]/30 border-t-[#FF5722]" />
                          <p className="text-xs font-medium text-[#303841]/70">
                            Memuat preview undangan...
                          </p>
                        </div>
                      )}
                      <iframe
                        src={previewUrl}
                        title={`Preview ${selectedTemplate.name}`}
                        className="h-full w-full border-0"
                        onLoad={() => setIsLoading(false)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
