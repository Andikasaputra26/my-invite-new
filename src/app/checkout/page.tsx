"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  formatRupiah,
  PACKAGES,
  PAYMENT_METHODS,
  TEMPLATES,
} from "@/lib/constants";
import {
  claimTemplateForUser,
  getCurrentSession,
  loginLocalUser,
  registerLocalUser,
} from "@/lib/localStore";
import type { PackageTier, SessionUser } from "@/lib/types";
import { Check, CreditCard, ShieldCheck, AlertCircle, ArrowLeft } from "lucide-react";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template") || TEMPLATES[0].slug;
  const packageParam = searchParams.get("package") as PackageTier | null;

  const initialTemplate =
    TEMPLATES.find((t) => t.slug === templateSlug) || TEMPLATES[0];

  const [selectedTemplateId, setSelectedTemplateId] = useState(initialTemplate.id);
  const [selectedPackage, setSelectedPackage] = useState<PackageTier>(
    packageParam && PACKAGES.some((p) => p.id === packageParam)
      ? packageParam
      : initialTemplate.packageTier
  );
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0].id);

  const [session, setSession] = useState<SessionUser | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerWa, setCustomerWa] = useState("");
  const [groomName, setGroomName] = useState("Rizky Santoso");
  const [brideName, setBrideName] = useState("Anisa Wardani");
  const [akadDate, setAkadDate] = useState("2027-06-20");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const s = getCurrentSession();
    setSession(s);
    if (s) {
      setCustomerName(s.name);
      setCustomerEmail(s.email);
      setCustomerWa(s.whatsapp);
    }
  }, []);

  const activeTemplate =
    TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];
  const activePackage =
    PACKAGES.find((p) => p.id === selectedPackage) || PACKAGES[1];

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!groomName.trim() || !brideName.trim()) {
      setError("Mohon isi nama panggilan mempelai pria dan wanita.");
      return;
    }

    let current = getCurrentSession();
    if (!current) {
      if (!customerName.trim()) {
        setError("Nama lengkap pemesan wajib diisi.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
        setError("Format email tidak valid.");
        return;
      }
      const reg = registerLocalUser({
        name: customerName,
        email: customerEmail,
        whatsapp: customerWa,
        password: "Customer123!",
      });
      if (reg.ok) {
        current = reg.session;
      } else {
        const login = loginLocalUser(customerEmail, "Customer123!");
        if (login.ok) {
          current = login.session;
        } else {
          setError(
            "Email ini sudah terdaftar. Silakan masuk melalui halaman Login terlebih dahulu."
          );
          return;
        }
      }
    }

    setProcessing(true);
    await new Promise((r) => setTimeout(r, 450));

    const created = claimTemplateForUser(current.id, activeTemplate, {
      packageTier: activePackage.id,
      title: `Pernikahan ${groomName.trim()} & ${brideName.trim()}`,
      groomName: groomName.trim().split(" ")[0],
      groomFullName: groomName.trim(),
      brideName: brideName.trim().split(" ")[0],
      brideFullName: brideName.trim(),
      akadDate: akadDate || "2027-06-20",
      resepsiDate: akadDate || "2027-06-20",
    });

    router.push(`/my-invitations/${created.id}?claimed=1`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <Link
        href="/templates"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#303841]/75 hover:text-[#FF5722]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Katalog</span>
      </Link>

      <div className="mt-4">
        <h1 className="font-editorial text-3xl font-bold text-[#303841] sm:text-4xl">
          Checkout &amp; Klaim Template Undangan
        </h1>
        <p className="mt-1.5 text-sm text-[#303841]/75 sm:text-base">
          Setelah dikonfirmasi, template langsung aktif di menu{" "}
          <strong>Undangan Saya</strong> untuk Anda edit dan bagikan.
        </p>
      </div>

      <form onSubmit={handleCheckout} className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {error && (
            <div className="flex items-center gap-2 rounded-2xl border border-[#FF5722]/40 bg-[#FF5722]/10 px-4 py-3 text-sm text-[#303841]">
              <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5722]" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Template Selection */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#303841]">1. Tema Undangan</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className={`flex items-center gap-3.5 rounded-2xl border-2 p-3 text-left transition ${
                    selectedTemplateId === tpl.id
                      ? "border-[#FF5722] bg-[#EFE8DD]/70"
                      : "border-[#303841]/15 hover:border-[#76ABAE]"
                  }`}
                >
                  <img
                    src={tpl.previewImage}
                    alt={tpl.name}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#303841]">{tpl.name}</p>
                    <p className="text-xs text-[#303841]/60">{tpl.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Package Selection */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#303841]">2. Pilih Paket</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`rounded-2xl border-2 p-4 text-left transition ${
                    selectedPackage === pkg.id
                      ? "border-[#FF5722] bg-[#EFE8DD]/70"
                      : "border-[#303841]/15 hover:border-[#76ABAE]"
                  }`}
                >
                  <p className="font-bold text-[#303841]">{pkg.name}</p>
                  <p className="mt-1 text-sm font-bold text-[#FF5722]">
                    {formatRupiah(pkg.price)}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Initial Couple Info */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#303841]">
              3. Data Awal Mempelai (Bisa Diedit Ulang Nanti)
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                  Nama Mempelai Pria
                </label>
                <input
                  type="text"
                  value={groomName}
                  onChange={(e) => setGroomName(e.target.value)}
                  className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                  Nama Mempelai Wanita
                </label>
                <input
                  type="text"
                  value={brideName}
                  onChange={(e) => setBrideName(e.target.value)}
                  className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                  Tanggal Perkiraan Acara
                </label>
                <input
                  type="date"
                  value={akadDate}
                  onChange={(e) => setAkadDate(e.target.value)}
                  className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                />
              </div>
            </div>
          </div>

          {/* 4. Account Info */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#303841]">4. Akun Customer</h2>
              {!session && (
                <Link
                  href={`/login?redirect=${encodeURIComponent(`/checkout?template=${activeTemplate.slug}`)}`}
                  className="text-xs font-semibold text-[#FF5722] hover:underline"
                >
                  Sudah punya akun? Masuk
                </Link>
              )}
            </div>

            {session ? (
              <div className="mt-4 rounded-2xl border border-[#76ABAE]/40 bg-[#76ABAE]/15 p-4 text-sm text-[#303841]">
                <p className="font-semibold">Masuk sebagai {session.name}</p>
                <p className="text-xs text-[#303841]/75">{session.email}</p>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama lengkap pemesan"
                    className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                    No. WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={customerWa}
                    onChange={(e) => setCustomerWa(e.target.value)}
                    placeholder="081234567890"
                    className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 5. Payment Method */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#303841]">
              5. Metode Pembayaran
            </h2>
            <div className="mt-4 space-y-3">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${
                    paymentMethod === pm.id
                      ? "border-[#FF5722] bg-[#EFE8DD]/60"
                      : "border-[#303841]/15 hover:border-[#76ABAE]"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                    className="mt-1 accent-[#FF5722]"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#303841]">{pm.label}</p>
                    <p className="text-xs text-[#303841]/65">{pm.detail}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-3xl border border-[#76ABAE]/40 bg-white p-6 shadow-lg lg:sticky lg:top-24 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5722]">
              <CreditCard className="h-4 w-4" />
              <span>Ringkasan Pesanan</span>
            </div>

            <div className="mt-5 flex items-center gap-4 border-b border-[#303841]/10 pb-5">
              <img
                src={activeTemplate.previewImage}
                alt={activeTemplate.name}
                className="h-20 w-16 rounded-xl object-cover shadow-sm"
              />
              <div>
                <p className="font-editorial text-xl font-bold text-[#303841]">
                  {activeTemplate.name}
                </p>
                <p className="text-xs text-[#303841]/65">
                  {activeTemplate.category} • Paket {activePackage.name}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-xs text-[#303841]/80">
              {activePackage.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#76ABAE]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2 border-t border-[#303841]/10 pt-5 text-sm">
              <div className="flex justify-between text-[#303841]/75">
                <span>Paket {activePackage.name}</span>
                <span>{formatRupiah(activePackage.price)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#303841]">
                <span>Total</span>
                <span className="text-[#FF5722]">
                  {formatRupiah(activePackage.price)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5722] py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#E64A19] disabled:opacity-60"
            >
              <span>
                {processing
                  ? "Mengaktifkan Template..."
                  : "Klaim & Buka Editor Undangan"}
              </span>
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[#303841]/55">
              <ShieldCheck className="h-4 w-4 text-[#76ABAE]" />
              <span>Template otomatis tersimpan di akun browser Anda</span>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#EFE8DD] text-[#303841]">
      <Navbar />
      <Suspense fallback={<div className="pt-32 text-center text-sm text-[#303841]/60">Memuat checkout...</div>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </div>
  );
}
