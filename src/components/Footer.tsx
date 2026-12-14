"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Mail, Phone, Instagram, Globe, Heart } from "lucide-react";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-col",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="kontak"
      className="border-t border-[#76ABAE]/20 bg-[#262D35] py-14 text-[#EFE8DD]/85"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="footer-col">
            <Link href="/" className="inline-flex items-baseline gap-1.5">
              <span className="font-script text-3xl text-[#76ABAE]">Undangan</span>
              <span className="font-editorial text-xl font-bold text-[#EFE8DD]">
                Digital
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#EFE8DD]/70">
              Platform marketplace undangan pernikahan digital dengan editor
              kustomisasi mandiri, tautan tamu personal, dan desain responsif.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigasi Cepat
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/templates" className="hover:text-[#76ABAE]">
                  Katalog Template
                </Link>
              </li>
              <li>
                <Link href="/my-invitations" className="hover:text-[#76ABAE]">
                  Undangan Saya
                </Link>
              </li>
              <li>
                <Link href="/invitation" className="hover:text-[#76ABAE]">
                  Demo Undangan
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#76ABAE]">
                  Masuk / Daftar Akun
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#76ABAE]">
                  Superadmin Laporan Penjualan
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Hubungi Kami
            </h4>
            <div className="mt-4 space-y-2.5 text-sm text-[#EFE8DD]/75">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#FF5722]" />
                <span>+62 856 4967 4093 (WhatsApp)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#FF5722]" />
                <span>acyandika2@gmail.com</span>
              </p>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/andiiikasptra/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#76ABAE]/40 text-[#EFE8DD] transition hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <Link
                href="https://andikasptra.vercel.app/"
                aria-label="Katalog Online"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#76ABAE]/40 text-[#EFE8DD] transition hover:border-[#FF5722] hover:bg-[#FF5722] hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#EFE8DD]/10 pt-6 text-xs text-[#EFE8DD]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Undangan Digital. Seluruh hak cipta dilindungi.</p>
          <p className="inline-flex items-center gap-1">
            Dibuat dengan <Heart className="h-3.5 w-3.5 fill-[#FF5722] text-[#FF5722]" /> untuk momen bahagia Anda
          </p>
        </div>
      </div>
    </footer>
  );
}
