"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  formatRupiah,
  getPackageByTier,
  PACKAGES,
  PAYMENT_METHODS,
  TEMPLATES,
} from "@/lib/constants";
import {
  claimTemplateForUser,
  getCurrentSession,
  loginLocalUser,
  registerLocalUser,
  updateLocalOrderStatus,
  upsertLocalOrder,
} from "@/lib/localStore";
import type { OrderRecord, PackageTier, SessionUser } from "@/lib/types";
import {
  Check,
  CreditCard,
  ShieldCheck,
  AlertCircle,
  ArrowLeft,
  QrCode,
  RefreshCw,
  Clock,
  CheckCircle2,
  X,
  Download,
  Copy,
} from "lucide-react";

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

  // KlikQRIS Payment State
  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [activeUserId, setActiveUserId] = useState<string>("");
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [claimedInvitationId, setClaimedInvitationId] = useState<string | null>(
    null
  );
  const [copiedNominal, setCopiedNominal] = useState(false);
  const [useSecondaryQr, setUseSecondaryQr] = useState(false);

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
  const activePackage = getPackageByTier(selectedPackage);

  const finalizeOrderSuccess = useCallback(
    (order: OrderRecord, userId: string) => {
      updateLocalOrderStatus(order.orderId, "SUCCESS", new Date().toISOString());
      setActiveOrder((prev) =>
        prev ? { ...prev, status: "SUCCESS", paidAt: new Date().toISOString() } : prev
      );

      if (!claimedInvitationId) {
        const tpl =
          TEMPLATES.find((t) => t.id === order.templateId) || activeTemplate;
        const created = claimTemplateForUser(userId, tpl, {
          packageTier: order.packageTier,
          title: `Pernikahan ${order.groomName} & ${order.brideName}`,
          groomName: order.groomName.split(" ")[0],
          groomFullName: order.groomName,
          brideName: order.brideName.split(" ")[0],
          brideFullName: order.brideName,
          akadDate: akadDate || "2027-06-20",
          resepsiDate: akadDate || "2027-06-20",
        });
        setClaimedInvitationId(created.id);
      }
    },
    [activeTemplate, akadDate, claimedInvitationId]
  );

  const checkPaymentStatus = useCallback(
    async (silent = false) => {
      if (!activeOrder || activeOrder.status === "SUCCESS") return;
      if (!silent) setCheckingStatus(true);
      try {
        const res = await fetch(
          `/api/payment/klikqris/status?order_id=${encodeURIComponent(
            activeOrder.orderId
          )}`
        );
        const data = await res.json();
        if (res.ok && data?.status === "SUCCESS") {
          setStatusMessage("Pembayaran QRIS terkonfirmasi! Mengaktifkan template...");
          finalizeOrderSuccess(activeOrder, activeUserId);
        } else if (res.ok && data?.status === "EXPIRED") {
          updateLocalOrderStatus(activeOrder.orderId, "EXPIRED");
          setActiveOrder((prev) =>
            prev ? { ...prev, status: "EXPIRED" } : prev
          );
          setStatusMessage("Kode QRIS telah kedaluwarsa. Silakan buat transaksi baru.");
        } else if (!silent) {
          setStatusMessage(
            "Menunggu pembayaran Anda. Silakan scan barcode QRIS di atas."
          );
        }
      } catch {
        if (!silent) {
          setStatusMessage("Gagal mengecek status ke server.");
        }
      } finally {
        if (!silent) setCheckingStatus(false);
      }
    },
    [activeOrder, activeUserId, finalizeOrderSuccess]
  );

  // Auto poll KlikQRIS every 5 seconds while QR modal is open & PENDING
  useEffect(() => {
    if (!activeOrder || activeOrder.status !== "PENDING") return;
    const interval = setInterval(() => {
      checkPaymentStatus(true);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeOrder, checkPaymentStatus]);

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
    setStatusMessage("");
    setClaimedInvitationId(null);

    try {
      const res = await fetch("/api/payment/klikqris/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: current.id,
          customerName: current.name,
          customerEmail: current.email,
          customerWhatsapp: current.whatsapp || customerWa,
          groomName: groomName.trim(),
          brideName: brideName.trim(),
          templateId: activeTemplate.id,
          templateSlug: activeTemplate.slug,
          packageTier: activePackage.id,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.order) {
        setError(data?.error || "Gagal membuat transaksi QRIS.");
        setProcessing(false);
        return;
      }

      const order = data.order as OrderRecord;
      upsertLocalOrder(order);
      setActiveUserId(current.id);
      setUseSecondaryQr(false);
      setActiveOrder(order);
    } catch {
      setError("Terjadi kesalahan saat menghubungi gateway pembayaran KlikQRIS.");
    } finally {
      setProcessing(false);
    }
  };

  const handleSimulateSuccess = async () => {
    if (!activeOrder) return;
    setCheckingStatus(true);
    try {
      await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: activeOrder.orderId,
          status: "SUCCESS",
        }),
      });
    } catch {
      // Proceed locally
    }
    setStatusMessage("Pembayaran terverifikasi! Template telah aktif.");
    finalizeOrderSuccess(activeOrder, activeUserId);
    setCheckingStatus(false);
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
          Checkout &amp; Pembayaran KlikQRIS
        </h1>
        <p className="mt-1.5 text-sm text-[#303841]/75 sm:text-base">
          Scan barcode QRIS yang muncul untuk mengaktifkan template langsung ke
          menu <strong>Undangan Saya</strong>.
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
              {TEMPLATES.map((tpl) => {
                const tplPkg = getPackageByTier(tpl.packageTier);
                return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setSelectedTemplateId(tpl.id);
                    setSelectedPackage(tpl.packageTier);
                  }}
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
                    <p className="text-xs text-[#303841]/60">
                      {tpl.category} • {tpl.packageTier}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#FF5722]">
                      {formatRupiah(tplPkg.price)}
                    </p>
                  </div>
                </button>
                );
              })}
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
                  href={`/login?redirect=${encodeURIComponent(
                    `/checkout?template=${activeTemplate.slug}`
                  )}`}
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

          {/* 5. Payment Method (KlikQRIS) */}
          <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#303841]">
              5. Metode Pembayaran
            </h2>
            <div className="mt-4 space-y-3">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.id}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-[#FF5722] bg-[#EFE8DD]/60 p-4 transition"
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                    className="mt-1 accent-[#FF5722]"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <QrCode className="h-4 w-4 text-[#FF5722]" />
                      <p className="text-sm font-bold text-[#303841]">
                        {pm.label}
                      </p>
                      <span className="rounded-full bg-[#76ABAE]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#303841]">
                        Otomatis
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#303841]/70">{pm.detail}</p>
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
              <QrCode className="h-4 w-4" />
              <span>
                {processing
                  ? "Membuat Barcode QRIS..."
                  : "Bayar Sekarang dengan KlikQRIS"}
              </span>
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[#303841]/55">
              <ShieldCheck className="h-4 w-4 text-[#76ABAE]" />
              <span>Barcode QRIS dinamis terhubung langsung ke KlikQRIS</span>
            </p>
          </div>
        </div>
      </form>

      {/* KlikQRIS Barcode Payment Modal */}
      {activeOrder && (
        <div
          className="fixed inset-0 z-[9999] overflow-y-auto bg-[#303841]/85 p-3 backdrop-blur-md sm:p-6"
          onClick={() => {
            if (activeOrder.status === "SUCCESS") setActiveOrder(null);
          }}
        >
          <div className="flex min-h-full items-start justify-center py-2 sm:items-center">
            <div
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#76ABAE]/40 bg-white shadow-2xl animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-[#303841] px-5 py-4 text-[#EFE8DD]">
                <div className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-[#76ABAE]" />
                  <div>
                    <h3 className="text-base font-bold">Pembayaran KlikQRIS</h3>
                    <p className="text-[11px] text-[#76ABAE]">
                      Order ID: {activeOrder.orderId}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveOrder(null)}
                  aria-label="Tutup pembayaran"
                  className="rounded-full bg-white/15 p-2 transition hover:bg-[#FF5722]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 text-center sm:p-6">
                {activeOrder.status === "SUCCESS" ? (
                  <div className="py-4 animate-fadeIn">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#76ABAE] text-white">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h4 className="mt-4 font-editorial text-2xl font-bold text-[#303841]">
                      Pembayaran Berhasil!
                    </h4>
                    <p className="mt-2 text-sm text-[#303841]/75">
                      Template <strong>{activeOrder.templateName}</strong> telah
                      aktif di akun <strong>Undangan Saya</strong> dan tercatat di
                      laporan penjualan.
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            claimedInvitationId
                              ? `/my-invitations/${claimedInvitationId}`
                              : "/my-invitations"
                          )
                        }
                        className="w-full rounded-full bg-[#FF5722] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#E64A19]"
                      >
                        Buka Editor Undangan Sekarang
                      </button>
                      <Link
                        href="/my-invitations"
                        className="w-full rounded-full border border-[#303841]/25 py-3 text-xs font-semibold text-[#303841] hover:bg-[#EFE8DD]"
                      >
                        Lihat Semua Undangan Saya
                      </Link>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="rounded-2xl border border-[#303841]/10 bg-[#EFE8DD]/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#303841]/65">
                        Total Tagihan QRIS
                      </p>
                      <div className="mt-1 flex items-center justify-center gap-2">
                        <p className="text-2xl font-extrabold text-[#FF5722] sm:text-3xl">
                          {formatRupiah(activeOrder.totalAmount)}
                        </p>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                String(activeOrder.totalAmount)
                              );
                              setCopiedNominal(true);
                              setTimeout(() => setCopiedNominal(false), 1800);
                            } catch {
                              // ignore
                            }
                          }}
                          title="Salin nominal transfer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#303841]/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#303841] hover:border-[#76ABAE]"
                        >
                          {copiedNominal ? (
                            <>
                              <Check className="h-3 w-3 text-[#76ABAE]" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 text-[#76ABAE]" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>
                      {activeOrder.amountUniq > 0 && (
                        <p className="mt-1 text-[11px] text-[#303841]/70">
                          (Termasuk kode unik Rp {activeOrder.amountUniq})
                        </p>
                      )}
                    </div>

                    {/* Barcode QRIS Display */}
                    <div className="mx-auto mt-5 flex w-full max-w-[290px] flex-col items-center rounded-2xl border-2 border-[#303841]/15 bg-white p-4 shadow-sm">
                      <div className="mb-2 flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#303841]">
                        <span>QRIS Nasional</span>
                        <span className="text-[#FF5722]">
                          {activeOrder.merchantName || "KlikQRIS"}
                        </span>
                      </div>
                      {(() => {
                        const primarySrc =
                          activeOrder.qrisImage || activeOrder.qrisUrl || "";
                        const fallbackSrc =
                          activeOrder.qrisUrl &&
                          activeOrder.qrisUrl !== primarySrc
                            ? activeOrder.qrisUrl
                            : "";
                        const activeSrc =
                          useSecondaryQr && fallbackSrc
                            ? fallbackSrc
                            : primarySrc;

                        if (!activeSrc) {
                          return (
                            <div className="flex h-56 w-56 items-center justify-center rounded-lg bg-[#EFE8DD] text-xs text-[#303841]/60">
                              Barcode QRIS tidak tersedia
                            </div>
                          );
                        }

                        return (
                          <img
                            src={activeSrc}
                            alt={`Barcode Pembayaran ${activeOrder.orderId}`}
                            onError={() => {
                              if (!useSecondaryQr && fallbackSrc) {
                                setUseSecondaryQr(true);
                              }
                            }}
                            className="h-56 w-56 rounded-lg bg-white object-contain p-1 sm:h-60 sm:w-60"
                          />
                        );
                      })()}
                      <p className="mt-2 text-[11px] text-[#303841]/65">
                        Scan menggunakan GoPay, OVO, DANA, ShopeePay, atau m-Banking
                      </p>
                      {activeOrder.expiredAt && (
                        <p className="mt-1 text-[10px] font-medium text-[#303841]/55">
                          Berlaku hingga:{" "}
                          {new Date(activeOrder.expiredAt).toLocaleString(
                            "id-ID",
                            { dateStyle: "short", timeStyle: "short" }
                          )}
                        </p>
                      )}
                    </div>

                    {activeOrder.gatewayMode === "fallback" && (
                      <div className="mt-4 rounded-xl border border-[#76ABAE]/40 bg-[#76ABAE]/15 px-3.5 py-2.5 text-left text-xs text-[#303841]">
                        <p className="font-semibold">Info Gateway KlikQRIS:</p>
                        <p className="mt-0.5 text-[#303841]/80">
                          {activeOrder.gatewayMessage}
                        </p>
                      </div>
                    )}

                    {statusMessage && (
                      <p className="mt-3 rounded-xl bg-[#EFE8DD] px-3 py-2 text-xs font-medium text-[#303841]">
                        {statusMessage}
                      </p>
                    )}

                    <div className="mt-5 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => checkPaymentStatus(false)}
                        disabled={checkingStatus}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#303841] py-3 text-xs font-semibold text-[#EFE8DD] transition hover:bg-[#242B33] disabled:opacity-60"
                      >
                        <RefreshCw
                          className={`h-4 w-4 text-[#76ABAE] ${
                            checkingStatus ? "animate-spin" : ""
                          }`}
                        />
                        <span>
                          {checkingStatus
                            ? "Mengecek Status..."
                            : "Cek Status Pembayaran"}
                        </span>
                      </button>

                      {(activeOrder.qrisUrl || activeOrder.qrisImage) && (
                        <a
                          href={activeOrder.qrisImage || activeOrder.qrisUrl}
                          download={`qris-${activeOrder.orderId}.png`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#303841]/25 py-2.5 text-xs font-semibold text-[#303841] hover:bg-[#EFE8DD]"
                        >
                          <Download className="h-3.5 w-3.5 text-[#76ABAE]" />
                          <span>Unduh Gambar QRIS</span>
                        </a>
                      )}

                      {activeOrder.gatewayMode === "fallback" && (
                        <button
                          type="button"
                          onClick={handleSimulateSuccess}
                          disabled={checkingStatus}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5722] py-3 text-xs font-semibold text-white shadow hover:bg-[#E64A19] disabled:opacity-60"
                        >
                          <Check className="h-4 w-4" />
                          <span>Simulasikan Bayar Berhasil (Mode Offline)</span>
                        </button>
                      )}
                    </div>

                    <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#303841]/60">
                      <Clock className="h-3.5 w-3.5 text-[#76ABAE]" />
                      <span>
                        Status diperbarui otomatis setiap 5 detik setelah transfer
                      </span>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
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
