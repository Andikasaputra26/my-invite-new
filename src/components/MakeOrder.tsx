"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ShoppingCart, X, Check, AlertCircle, ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { formatRupiah, PACKAGES, TEMPLATES } from "@/lib/constants";
import {
  claimTemplateForUser,
  getCurrentSession,
  loginLocalUser,
  registerLocalUser,
} from "@/lib/localStore";
import { buildPublicInvitationPath } from "@/lib/invitationCodec";
import type { PackageTier } from "@/lib/types";

const steps = [
  {
    title: "1. Pilih Template & Paket Undangan",
    content: [
      "Jelajahi katalog template kami dan klik tombol Preview untuk melihat tampilan langsung di layar ponsel.",
      "Pilih paket (Basic, Standard, atau Premium) yang paling sesuai dengan kebutuhan acara Anda.",
      "Klik Pilih Tema atau isi formulir pemesanan cepat di bawah ini.",
    ],
  },
  {
    title: "2. Klaim Otomatis ke Akun Undangan Saya",
    content: [
      "Setelah menyelesaikan checkout atau form pemesanan, template langsung tersimpan eksklusif di halaman Undangan Saya.",
      "Anda dapat mengubah nama mempelai, tanggal & lokasi akad/resepsi, galeri foto, kisah cinta, hingga rekening amplop digital.",
      "Semua perubahan dapat disesuaikan dan dilihat pratinjaunya kapan saja.",
    ],
  },
  {
    title: "3. Bagikan Tautan Publik Mandiri",
    content: [
      "Gunakan generator nama tamu (?to=Nama+Tamu) untuk membuat tautan personal bagi setiap tamu undangan.",
      "Salin tautan /u/... atau kirim langsung ke WhatsApp tamu — undangan langsung tampil dengan data kustomisasi Anda.",
    ],
  },
];

export default function MakeOrder() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdResult, setCreatedResult] = useState<{
    invitationId: string;
    publicUrl: string;
  } | null>(null);

  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [formData, setFormData] = useState({
    groomName: "",
    brideName: "",
    groomParents: "",
    brideParents: "",
    eventDate: "",
    eventTime: "08:00 - 15:00 WIB",
    eventLocation: "",
    eventAddress: "",
    packageTier: "Standard" as PackageTier,
    templateId: TEMPLATES[0].id,
    contactName: "",
    whatsapp: "",
    email: "",
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".order-header",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".order-step-card",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".order-steps-wrap",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    contentRefs.current.forEach((ref, i) => {
      if (ref) {
        gsap.to(ref, {
          height: i === openIndex ? "auto" : 0,
          opacity: i === openIndex ? 1 : 0,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    });
  }, [openIndex]);

  useEffect(() => {
    if (showOrderForm) {
      document.body.style.overflow = "hidden";
      const session = getCurrentSession();
      if (session) {
        setFormData((prev) => ({
          ...prev,
          contactName: prev.contactName || session.name,
          email: prev.email || session.email,
          whatsapp: prev.whatsapp || session.whatsapp,
        }));
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showOrderForm]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setErrorMsg("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateStep = (step: number): string | null => {
    if (step === 1) {
      if (!formData.groomName.trim()) return "Nama mempelai pria wajib diisi.";
      if (!formData.brideName.trim()) return "Nama mempelai wanita wajib diisi.";
    }
    if (step === 2) {
      if (!formData.eventDate) return "Tanggal acara wajib dipilih.";
      if (!formData.eventLocation.trim()) return "Nama lokasi acara wajib diisi.";
      if (!formData.eventAddress.trim()) return "Alamat lengkap wajib diisi.";
    }
    if (step === 4) {
      if (!formData.contactName.trim()) return "Nama lengkap pemesan wajib diisi.";
      if (!formData.whatsapp.trim()) return "Nomor WhatsApp wajib diisi.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        return "Format email tidak valid.";
      }
    }
    return null;
  };

  const handleNextStep = () => {
    const err = validateStep(formStep);
    if (err) {
      setErrorMsg(err);
      return;
    }
    setErrorMsg("");
    setFormStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = async () => {
    const err = validateStep(4);
    if (err) {
      setErrorMsg(err);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    await new Promise((resolve) => setTimeout(resolve, 400));

    let session = getCurrentSession();
    if (!session) {
      const reg = registerLocalUser({
        name: formData.contactName,
        email: formData.email,
        whatsapp: formData.whatsapp,
        password: "Customer123!",
      });
      if (reg.ok) {
        session = reg.session;
      } else {
        const login = loginLocalUser(formData.email, "Customer123!");
        if (login.ok) {
          session = login.session;
        } else {
          setIsSubmitting(false);
          setErrorMsg(
            "Email ini sudah terdaftar dengan password lain. Silakan masuk di halaman Login terlebih dahulu."
          );
          return;
        }
      }
    }

    const template =
      TEMPLATES.find((t) => t.id === formData.templateId) || TEMPLATES[0];

    const created = claimTemplateForUser(session.id, template, {
      packageTier: formData.packageTier,
      title: `Pernikahan ${formData.groomName.trim()} & ${formData.brideName.trim()}`,
      groomName: formData.groomName.trim().split(" ")[0],
      groomFullName: formData.groomName.trim(),
      groomParents: formData.groomParents.trim() || "Putra dari Keluarga Mempelai Pria",
      brideName: formData.brideName.trim().split(" ")[0],
      brideFullName: formData.brideName.trim(),
      brideParents: formData.brideParents.trim() || "Putri dari Keluarga Mempelai Wanita",
      akadDate: formData.eventDate,
      akadTime: formData.eventTime || "08:00 - 10:00 WIB",
      akadVenue: formData.eventLocation.trim(),
      akadAddress: formData.eventAddress.trim(),
      resepsiDate: formData.eventDate,
      resepsiTime: formData.eventTime || "11:00 - 15:00 WIB",
      resepsiVenue: formData.eventLocation.trim(),
      resepsiAddress: formData.eventAddress.trim(),
    });

    setCreatedResult({
      invitationId: created.id,
      publicUrl: buildPublicInvitationPath(created),
    });
    setIsSubmitting(false);
  };

  const closeModal = () => {
    setShowOrderForm(false);
    setCreatedResult(null);
    setFormStep(1);
    setErrorMsg("");
  };

  const selectedPackage =
    PACKAGES.find((p) => p.id === formData.packageTier) || PACKAGES[1];
  const selectedTemplate =
    TEMPLATES.find((t) => t.id === formData.templateId) || TEMPLATES[0];

  return (
    <>
      <section
        ref={sectionRef}
        id="pesan"
        className="relative z-10 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="order-header text-center">
            <span className="inline-block rounded-full border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#303841]">
              Cara Pemesanan
            </span>
            <h2 className="mt-4 font-editorial text-3xl font-bold text-[#303841] sm:text-5xl">
              Buat Undangan Hanya dalam 3 Langkah
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[#303841]/75">
              Proses cepat tanpa menunggu lama. Isi data mempelai Anda, lalu
              sesuaikan sesuka hati di halaman Undangan Saya.
            </p>
          </div>

          <div className="order-steps-wrap mt-10 space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="order-step-card rounded-2xl border border-[#303841]/15 bg-[#EFE8DD]/45 shadow-sm transition hover:border-[#76ABAE]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-[#303841]"
                >
                  <span className="text-base sm:text-lg">{step.title}</span>
                  {openIndex === i ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#FF5722]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#76ABAE]" />
                  )}
                </button>

                <div
                  ref={(el) => {
                    contentRefs.current[i] = el;
                  }}
                  className="overflow-hidden px-6"
                >
                  <ul className="list-disc space-y-2 pb-5 pl-5 text-sm leading-relaxed text-[#303841]/80 sm:text-base">
                    {step.content.map((text, j) => (
                      <li key={j}>{text}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowOrderForm(true)}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF5722] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#FF5722]/25 transition hover:scale-[1.03] hover:bg-[#E64A19] sm:w-auto"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Mulai Buat Undangan Sekarang</span>
            </button>
            <Link
              href="/templates"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#303841]/25 bg-white px-7 py-4 text-base font-semibold text-[#303841] transition hover:border-[#76ABAE] hover:bg-[#76ABAE]/10 sm:w-auto"
            >
              <span>Lihat Katalog Template</span>
            </Link>
          </div>
        </div>
      </section>

      {showOrderForm && (
        <div
          className="fixed inset-0 z-[9999] overflow-y-auto bg-[#303841]/80 p-2.5 backdrop-blur-md sm:p-4"
          onClick={closeModal}
        >
          <div className="flex min-h-full items-start justify-center py-2 sm:items-center sm:py-0">
            <div
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-[#303841] px-4 py-3.5 text-[#EFE8DD] sm:px-6 sm:py-4">
                <h3 className="text-base font-bold sm:text-xl">
                  Buat Undangan Digital Baru
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Tutup form"
                  className="rounded-full bg-white/15 p-2 transition hover:bg-[#FF5722]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {!createdResult && (
                <div className="border-b border-[#303841]/10 bg-[#EFE8DD]/50 px-3 py-3 sm:px-6 sm:py-4">
                  <div className="mx-auto flex max-w-lg items-center justify-between">
                    {[1, 2, 3, 4].map((step, index) => (
                      <div key={step} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition sm:h-9 sm:w-9 sm:text-sm ${
                              formStep >= step
                                ? "bg-[#FF5722] text-white"
                                : "bg-[#303841]/15 text-[#303841]/60"
                            }`}
                          >
                            {formStep > step ? <Check className="h-4 w-4" /> : step}
                          </div>
                          <span
                            className={`mt-1 text-[10px] font-semibold sm:mt-1.5 sm:text-[11px] ${
                              formStep >= step ? "text-[#FF5722]" : "text-[#303841]/50"
                            }`}
                          >
                            {step === 1
                              ? "Pasangan"
                              : step === 2
                              ? "Acara"
                              : step === 3
                              ? "Tema"
                              : "Kontak"}
                          </span>
                        </div>
                        {index < 3 && (
                          <div
                            className={`mx-1 h-0.5 flex-1 sm:mx-2 ${
                              formStep > step ? "bg-[#76ABAE]" : "bg-[#303841]/15"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="max-h-[60svh] overflow-y-auto px-4 py-5 text-[#303841] sm:max-h-[65vh] sm:px-6 sm:py-6">
                {errorMsg && (
                  <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#FF5722]/40 bg-[#FF5722]/10 px-4 py-3 text-sm text-[#303841]">
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5722]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {!createdResult ? (
                  <>
                    {formStep === 1 && (
                      <div className="space-y-4 animate-fadeIn">
                        <h4 className="font-semibold text-[#303841]">
                          Informasi Mempelai
                        </h4>
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                            Nama Mempelai Pria <span className="text-[#FF5722]">*</span>
                          </label>
                          <input
                            type="text"
                            name="groomName"
                            value={formData.groomName}
                            onChange={handleInputChange}
                            placeholder="Contoh: Rizky Santoso, S.T."
                            className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                            Nama Mempelai Wanita <span className="text-[#FF5722]">*</span>
                          </label>
                          <input
                            type="text"
                            name="brideName"
                            value={formData.brideName}
                            onChange={handleInputChange}
                            placeholder="Contoh: Anisa Putri Wardani, S.Pd."
                            className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              Orang Tua Pria
                            </label>
                            <input
                              type="text"
                              name="groomParents"
                              value={formData.groomParents}
                              onChange={handleInputChange}
                              placeholder="Bpk. Ahmad & Ibu Siti"
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              Orang Tua Wanita
                            </label>
                            <input
                              type="text"
                              name="brideParents"
                              value={formData.brideParents}
                              onChange={handleInputChange}
                              placeholder="Bpk. Bambang & Ibu Dewi"
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {formStep === 2 && (
                      <div className="space-y-4 animate-fadeIn">
                        <h4 className="font-semibold text-[#303841]">
                          Detail Waktu &amp; Lokasi Acara
                        </h4>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              Tanggal Acara <span className="text-[#FF5722]">*</span>
                            </label>
                            <input
                              type="date"
                              name="eventDate"
                              value={formData.eventDate}
                              onChange={handleInputChange}
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              Jam Acara
                            </label>
                            <input
                              type="text"
                              name="eventTime"
                              value={formData.eventTime}
                              onChange={handleInputChange}
                              placeholder="08:00 - 15:00 WIB"
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                            Nama Gedung / Tempat <span className="text-[#FF5722]">*</span>
                          </label>
                          <input
                            type="text"
                            name="eventLocation"
                            value={formData.eventLocation}
                            onChange={handleInputChange}
                            placeholder="Contoh: Grand Ballroom Hotel Melati"
                            className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                            Alamat Lengkap <span className="text-[#FF5722]">*</span>
                          </label>
                          <textarea
                            name="eventAddress"
                            value={formData.eventAddress}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder="Jl. Jenderal Sudirman No. 10, Jakarta"
                            className="w-full resize-none rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          />
                        </div>
                      </div>
                    )}

                    {formStep === 3 && (
                      <div className="space-y-5 animate-fadeIn">
                        <div>
                          <h4 className="mb-3 font-semibold text-[#303841]">
                            Pilih Paket
                          </h4>
                          <div className="grid gap-3 sm:grid-cols-3">
                            {PACKAGES.map((pkg) => (
                              <button
                                key={pkg.id}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, packageTier: pkg.id })
                                }
                                className={`rounded-2xl border-2 p-4 text-left transition ${
                                  formData.packageTier === pkg.id
                                    ? "border-[#FF5722] bg-[#EFE8DD]/70"
                                    : "border-[#303841]/15 hover:border-[#76ABAE]"
                                }`}
                              >
                                <p className="font-bold text-[#303841]">{pkg.name}</p>
                                <p className="mt-1 text-sm font-semibold text-[#FF5722]">
                                  {formatRupiah(pkg.price)}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="mb-3 font-semibold text-[#303841]">
                            Pilih Tema Template
                          </h4>
                          <select
                            name="templateId"
                            value={formData.templateId}
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          >
                            {TEMPLATES.map((tpl) => (
                              <option key={tpl.id} value={tpl.id}>
                                {tpl.name} ({tpl.category})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {formStep === 4 && (
                      <div className="space-y-4 animate-fadeIn">
                        <h4 className="font-semibold text-[#303841]">
                          Kontak Pemesan &amp; Akun Undangan Saya
                        </h4>
                        <div>
                          <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                            Nama Lengkap <span className="text-[#FF5722]">*</span>
                          </label>
                          <input
                            type="text"
                            name="contactName"
                            value={formData.contactName}
                            onChange={handleInputChange}
                            placeholder="Nama lengkap Anda"
                            className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                          />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              WhatsApp <span className="text-[#FF5722]">*</span>
                            </label>
                            <input
                              type="tel"
                              name="whatsapp"
                              value={formData.whatsapp}
                              onChange={handleInputChange}
                              placeholder="08123456789"
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                          <div>
                            <label className="mb-1.5 block text-sm font-medium text-[#303841]">
                              Email <span className="text-[#FF5722]">*</span>
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="nama@email.com"
                              className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                            />
                          </div>
                        </div>

                        <div className="rounded-2xl border border-[#76ABAE]/40 bg-[#EFE8DD]/70 p-4 text-sm">
                          <p className="font-semibold text-[#303841]">
                            Ringkasan Undangan
                          </p>
                          <div className="mt-2 space-y-1 text-[#303841]/80">
                            <div className="flex justify-between">
                              <span>Mempelai</span>
                              <span className="font-medium text-[#303841]">
                                {formData.groomName} &amp; {formData.brideName}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Tema</span>
                              <span className="font-medium text-[#303841]">
                                {selectedTemplate.name}
                              </span>
                            </div>
                            <div className="flex justify-between border-t border-[#303841]/15 pt-2">
                              <span className="font-semibold text-[#303841]">
                                Paket {selectedPackage.name}
                              </span>
                              <span className="font-bold text-[#FF5722]">
                                {formatRupiah(selectedPackage.price)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="py-6 text-center animate-fadeIn">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#76ABAE] text-white">
                      <Check className="h-8 w-8" />
                    </div>
                    <h4 className="font-editorial text-2xl font-bold text-[#303841]">
                      Undangan Siap Dikustomisasi!
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#303841]/75">
                      Template telah disimpan ke akun Anda di Undangan Saya. Anda
                      bisa mengedit foto, musik, amplop digital, atau langsung
                      membagikan link undangan.
                    </p>
                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                      <Link
                        href={`/my-invitations/${createdResult.invitationId}`}
                        onClick={closeModal}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#E64A19]"
                      >
                        <span>Edit di Undangan Saya</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={createdResult.publicUrl}
                        onClick={closeModal}
                        className="inline-flex items-center justify-center rounded-full border border-[#303841]/25 px-6 py-3 text-sm font-semibold text-[#303841] hover:bg-[#EFE8DD]"
                      >
                        Lihat Link Undangan Publik
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {!createdResult && (
                <div className="flex items-center justify-between border-t border-[#303841]/10 bg-[#EFE8DD]/50 px-6 py-4">
                  {formStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg("");
                        setFormStep((s) => s - 1);
                      }}
                      className="rounded-full border border-[#303841]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#303841] hover:bg-[#303841]/5"
                    >
                      Kembali
                    </button>
                  ) : (
                    <span />
                  )}

                  {formStep < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="rounded-full bg-[#FF5722] px-7 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#E64A19]"
                    >
                      Lanjutkan
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="rounded-full bg-[#FF5722] px-7 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#E64A19] disabled:opacity-60"
                    >
                      {isSubmitting ? "Menyimpan..." : "Aktifkan Undangan"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
