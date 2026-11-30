"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rizky & Anisa",
    event: "Resepsi Jakarta Selatan",
    message:
      "Tamunya gampang banget buka undangan di HP. Fitur generator link ?to=Nama+Tamu bikin kirim undangan WhatsApp ke 300 tamu jadi cepat dan personal!",
    avatar:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Dimas & Kartika",
    event: "Akad & Resepsi Bandung",
    message:
      "Bisa edit sendiri tanggal, galeri foto, sampai nomor rekening amplop digital langsung dari halaman Undangan Saya tanpa harus bolak-balik tunggu revisi.",
    avatar:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Bagas & Nadia",
    event: "Intimate Wedding Yogyakarta",
    message:
      "Desain tema Ivory Champagne dan Botanical Blush terlihat sangat mewah. Orang tua dan keluarga besar suka karena tampilannya bersih dan mudah dibaca.",
    avatar:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=200&q=80",
  },
];

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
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

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#303841] py-20 text-[#EFE8DD] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#76ABAE]">
            Cerita Pasangan
          </span>
          <h2 className="mt-4 font-editorial text-3xl font-bold text-[#EFE8DD] sm:text-5xl">
            Dipercaya Pasangan di Momen Bahagia
          </h2>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="testimonial-card flex flex-col justify-between rounded-3xl border border-[#76ABAE]/25 bg-[#262D35] p-7 transition hover:border-[#76ABAE]/60"
            >
              <div>
                <div className="mb-4 flex gap-1 text-[#FF5722]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#FF5722]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#EFE8DD]/90 sm:text-base">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#EFE8DD]/10 pt-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 rounded-full border-2 border-[#76ABAE] object-cover"
                />
                <div>
                  <h3 className="font-semibold text-white">{item.name}</h3>
                  <p className="text-xs text-[#76ABAE]">{item.event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
