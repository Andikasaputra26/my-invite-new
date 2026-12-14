"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  Smartphone,
  Palette,
  User,
  Music,
  Image as ImageIcon,
  MessageCircle,
  MapPin,
  Gift,
  Quote,
  Clock,
  BookOpen,
  Share2,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "100% Mobile Friendly",
    desc: "Tata letak presisi dan nyaman dibuka di smartphone, tablet, maupun desktop.",
  },
  {
    icon: Palette,
    title: "5 Tema Kurasi Eksklusif",
    desc: "Pilih tampilan Ivory Champagne, Obsidian Noir, Botanical Blush, Royal Gold, atau Regency Chateau.",
  },
  {
    icon: User,
    title: "Generator Nama Tamu",
    desc: "Buat tautan personal dengan parameter ?to=Nama+Tamu untuk tiap undangan.",
  },
  {
    icon: Music,
    title: "Musik Latar Pilihan",
    desc: "Tersedia musik instrumen lembut dengan kontrol putar & jeda yang mudah.",
  },
  {
    icon: ImageIcon,
    title: "Galeri Momen & Lightbox",
    desc: "Tampilkan foto prewedding terbaik lengkap dengan keterangan momen spesial.",
  },
  {
    icon: MessageCircle,
    title: "RSVP & Buku Tamu",
    desc: "Tamu dapat mengirim doa restu dan konfirmasi kehadiran secara langsung.",
  },
  {
    icon: MapPin,
    title: "Navigasi Google Maps",
    desc: "Tautan arah lokasi Akad dan Resepsi sekali klik agar tamu tidak tersesat.",
  },
  {
    icon: Gift,
    title: "Amplop Digital Cashless",
    desc: "Sertakan nomor rekening bank atau e-wallet dengan tombol salin nomor instan.",
  },
  {
    icon: Quote,
    title: "Kutipan & Ayat Pilihan",
    desc: "Tambahkan doa atau kutipan bermakna sebagai pembuka perjalanan cinta Anda.",
  },
  {
    icon: Clock,
    title: "Countdown Real-Time",
    desc: "Hitung mundur hari bahagia secara otomatis menuju tanggal acara.",
  },
  {
    icon: BookOpen,
    title: "Timeline Kisah Cinta",
    desc: "Ceritakan perjalanan pertemuan pertama hingga menuju pelaminan.",
  },
  {
    icon: Share2,
    title: "Tautan Mandiri Tanpa Ribet",
    desc: "Data kustomisasi Anda langsung terkemas di link unik siap kirim via WhatsApp.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feature-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power2.out",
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

  return (
    <section
      ref={sectionRef}
      id="fitur"
      className="relative z-10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#303841]">
            Fitur Unggulan
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-bold text-[#303841] sm:text-5xl">
            Semua yang Anda Butuhkan dalam Satu Undangan
          </h2>
          <p className="mt-3 text-base text-[#303841]/75 sm:text-lg">
            Dirancang agar calon pengantin bisa mengatur konten sendiri dengan
            cepat, rapi, dan tanpa keahlian teknis.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="feature-card group rounded-2xl border border-[#303841]/10 bg-[#EFE8DD]/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#76ABAE] hover:bg-white hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#76ABAE]/20 text-[#303841] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FF5722] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-[#303841]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#303841]/75">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
