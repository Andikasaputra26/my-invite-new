"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatRupiah, PACKAGES, TEMPLATES } from "@/lib/constants";
import {
  ADMIN_DEMO_EMAIL,
  ADMIN_DEMO_PASS,
  getAdminSession,
  getLocalOrders,
  loginSuperadmin,
  logoutSuperadmin,
  updateLocalOrderStatus,
} from "@/lib/localStore";
import type { OrderRecord, OrderStatus } from "@/lib/types";
import {
  Shield,
  TrendingUp,
  CheckCircle2,
  Clock,
  Receipt,
  Search,
  Download,
  RefreshCw,
  LogOut,
  Check,
  AlertCircle,
  Lock,
  BarChart3,
} from "lucide-react";

export default function SuperadminSalesPage() {
  const [mounted, setMounted] = useState(false);
  const [adminSession, setAdminSession] = useState<{
    email: string;
    name: string;
  } | null>(null);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Sales data state
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [apiSource, setApiSource] = useState<"klikqris-api" | "local-fallback">("local-fallback");
  const [apiMessage, setApiMessage] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [packageFilter, setPackageFilter] = useState<string>("ALL");
  const [actionOrderId, setActionOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  const fetchOrders = useCallback(async (targetPage = 1) => {
    setLoadingOrders(true);
    try {
      const res = await fetch(`/api/orders?page=${targetPage}`, {
        cache: "no-store",
      });
      const data = await res.json().catch(() => null);
      const serverOrders: OrderRecord[] = Array.isArray(data?.orders)
        ? data.orders
        : [];
      const localOrders = getLocalOrders();

      setApiSource(
        data?.source === "klikqris-api" ? "klikqris-api" : "local-fallback"
      );
      setApiMessage(String(data?.apiMessage || ""));
      setPage(Number(data?.pagination?.currentPage || targetPage));
      setLastPage(Number(data?.pagination?.lastPage || 1));

      const map = new Map<string, OrderRecord>();
      for (const o of serverOrders) map.set(o.orderId, o);
      for (const o of localOrders) {
        if (!map.has(o.orderId)) {
          map.set(o.orderId, o);
        }
      }

      const merged = Array.from(map.values()).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      );
      setOrders(merged);
    } catch {
      setApiSource("local-fallback");
      setApiMessage("Gagal menghubungi server API transaksi.");
      setOrders(getLocalOrders());
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    const s = getAdminSession();
    setAdminSession(s);
    if (s) {
      fetchOrders();
    }
  }, [fetchOrders]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = loginSuperadmin(email, password);
    if (!res.ok) {
      setLoginError(res.error);
      return;
    }
    setAdminSession(getAdminSession());
    fetchOrders();
  };

  const handleQuickAdminLogin = () => {
    setLoginError("");
    const res = loginSuperadmin(ADMIN_DEMO_EMAIL, ADMIN_DEMO_PASS);
    if (res.ok) {
      setAdminSession(getAdminSession());
      fetchOrders();
    }
  };

  const handleLogout = () => {
    logoutSuperadmin();
    setAdminSession(null);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleSyncKlikQris = async (orderId: string) => {
    setActionOrderId(orderId);
    try {
      const res = await fetch(
        `/api/payment/klikqris/status?order_id=${encodeURIComponent(orderId)}`
      );
      const data = await res.json();
      if (res.ok && data?.status) {
        updateLocalOrderStatus(orderId, data.status);
        await fetchOrders();
        showToast(`Status ${orderId} diperbarui: ${data.status}`);
      } else {
        showToast(`Gagal sinkronisasi status ${orderId}.`);
      }
    } catch {
      showToast("Terjadi kesalahan koneksi.");
    } finally {
      setActionOrderId(null);
    }
  };

  const handleMarkPaid = async (orderId: string) => {
    setActionOrderId(orderId);
    try {
      await fetch("/api/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: "SUCCESS" }),
      });
      updateLocalOrderStatus(orderId, "SUCCESS", new Date().toISOString());
      await fetchOrders();
      showToast(`Order ${orderId} ditandai LUNAS (SUCCESS).`);
    } catch {
      showToast("Gagal memperbarui status order.");
    } finally {
      setActionOrderId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "ALL" && o.status !== statusFilter) return false;
      if (packageFilter !== "ALL" && o.packageTier !== packageFilter) return false;
      if (!q) return true;
      return (
        o.orderId.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        o.groomName.toLowerCase().includes(q) ||
        o.brideName.toLowerCase().includes(q) ||
        o.templateName.toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter, packageFilter]);

  const metrics = useMemo(() => {
    const paid = orders.filter((o) => o.status === "SUCCESS");
    const pending = orders.filter((o) => o.status === "PENDING");
    const expired = orders.filter((o) => o.status === "EXPIRED");

    const totalRevenue = paid.reduce(
      (sum, o) => sum + Number(o.totalAmount || o.amount || 0),
      0
    );
    const pendingRevenue = pending.reduce(
      (sum, o) => sum + Number(o.totalAmount || o.amount || 0),
      0
    );
    const avgOrder = paid.length > 0 ? Math.round(totalRevenue / paid.length) : 0;

    const byPackage = PACKAGES.map((pkg) => {
      const items = paid.filter((o) => o.packageTier === pkg.id);
      const rev = items.reduce(
        (s, o) => s + Number(o.totalAmount || o.amount || 0),
        0
      );
      return {
        name: pkg.name,
        count: items.length,
        revenue: rev,
        share: totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0,
      };
    });

    const byTemplate = TEMPLATES.map((tpl) => {
      const items = paid.filter(
        (o) => o.templateId === tpl.id || o.templateSlug === tpl.slug
      );
      const rev = items.reduce(
        (s, o) => s + Number(o.totalAmount || o.amount || 0),
        0
      );
      return {
        name: tpl.name,
        count: items.length,
        revenue: rev,
        share: totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0,
      };
    });

    return {
      totalOrders: orders.length,
      paidCount: paid.length,
      pendingCount: pending.length,
      expiredCount: expired.length,
      totalRevenue,
      pendingRevenue,
      avgOrder,
      byPackage,
      byTemplate,
    };
  }, [orders]);

  const handleExportCsv = () => {
    const header = [
      "Order ID",
      "Tanggal",
      "Customer",
      "Email",
      "WhatsApp",
      "Mempelai",
      "Tema",
      "Paket",
      "Nominal",
      "Kode Unik",
      "Total Bayar",
      "Metode",
      "Status",
      "Waktu Lunas",
    ];
    const rows = filteredOrders.map((o) => [
      o.orderId,
      o.createdAt,
      o.customerName,
      o.customerEmail,
      o.customerWhatsapp,
      `${o.groomName} & ${o.brideName}`,
      o.templateName,
      o.packageTier,
      o.amount,
      o.amountUniq,
      o.totalAmount,
      "KlikQRIS",
      o.status,
      o.paidAt || "",
    ]);

    const csvContent =
      "\uFEFF" +
      [header, ...rows]
        .map((row) =>
          row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")
        )
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-penjualan-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#EFE8DD] text-[#303841]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        {!mounted ? (
          <div className="py-20 text-center text-sm text-[#303841]/60">
            Memuat panel Superadmin...
          </div>
        ) : !adminSession ? (
          <div className="mx-auto max-w-md rounded-3xl border border-[#303841]/15 bg-white p-7 shadow-xl sm:p-9">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#303841] text-[#76ABAE]">
                <Shield className="h-7 w-7" />
              </div>
              <h1 className="mt-4 font-editorial text-3xl font-bold text-[#303841]">
                Portal Superadmin
              </h1>
              <p className="mt-1.5 text-sm text-[#303841]/70">
                Masuk untuk memantau laporan penjualan, omzet, dan status
                pembayaran KlikQRIS.
              </p>
            </div>

            {loginError && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#FF5722]/40 bg-[#FF5722]/10 px-4 py-3 text-sm text-[#303841]">
                <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5722]" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/75">
                  Email Superadmin
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="superadmin@undangandigital.id"
                  className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/75">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#76ABAE]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full rounded-xl border border-[#303841]/25 bg-white py-3 pl-10 pr-4 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#FF5722] py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-[#E64A19]"
              >
                Masuk ke Laporan Penjualan
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-[#76ABAE]/40 bg-[#EFE8DD]/70 p-4 text-center">
              <p className="text-xs font-medium text-[#303841]/75">
                Akses demo untuk tinjau laporan penjualan:
              </p>
              <button
                type="button"
                onClick={handleQuickAdminLogin}
                className="mt-2.5 w-full rounded-full border border-[#76ABAE] bg-white px-4 py-2 text-xs font-semibold text-[#303841] transition hover:bg-[#76ABAE] hover:text-white"
              >
                Masuk Cepat Superadmin ({ADMIN_DEMO_EMAIL})
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#303841]/15 pb-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#303841] px-3.5 py-1 text-xs font-semibold text-[#76ABAE]">
                    <Shield className="h-3.5 w-3.5 text-[#FF5722]" />
                    Superadmin • Laporan Penjualan
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      apiSource === "klikqris-api"
                        ? "bg-[#76ABAE]/25 text-[#303841]"
                        : "bg-white text-[#303841]/75 border border-[#303841]/15"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        apiSource === "klikqris-api"
                          ? "bg-emerald-500"
                          : "bg-[#FF5722]"
                      }`}
                    />
                    {apiSource === "klikqris-api"
                      ? "Tersinkron KlikQRIS API"
                      : "Data Lokal / Fallback"}
                  </span>
                </div>
                <h1 className="mt-2 font-editorial text-3xl font-bold text-[#303841] sm:text-4xl">
                  Laporan Penjualan Undangan Digital
                </h1>
                <p className="mt-1 text-sm text-[#303841]/75">
                  Pantau omzet penjualan, data transaksi dari API KlikQRIS,
                  performa per tema, dan ekspor laporan CSV.
                </p>
                {apiMessage && (
                  <p className="mt-1.5 text-xs text-[#303841]/60">
                    Info API: {apiMessage}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fetchOrders(page)}
                  disabled={loadingOrders}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 text-[#76ABAE] ${
                      loadingOrders ? "animate-spin" : ""
                    }`}
                  />
                  <span>Sinkronkan API Transaksi</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Ekspor CSV</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#303841] hover:bg-[#FF5722] hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>

            {toast && (
              <div className="mt-4 rounded-2xl border border-[#76ABAE] bg-white px-4 py-3 text-xs font-semibold text-[#303841] shadow-sm">
                {toast}
              </div>
            )}

            {/* KPI Summary Cards */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-[#303841]/10 bg-[#303841] p-6 text-[#EFE8DD] shadow-md">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#76ABAE]">
                    Total Omzet Lunas
                  </p>
                  <TrendingUp className="h-5 w-5 text-[#FF5722]" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  {formatRupiah(metrics.totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-[#EFE8DD]/70">
                  Dari {metrics.paidCount} transaksi sukses
                </p>
              </div>

              <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#303841]/65">
                    Transaksi Lunas
                  </p>
                  <CheckCircle2 className="h-5 w-5 text-[#76ABAE]" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-[#303841] sm:text-3xl">
                  {metrics.paidCount}
                  <span className="ml-1.5 text-sm font-medium text-[#303841]/55">
                    / {metrics.totalOrders} order
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#303841]/65">
                  Konversi pembayaran QRIS
                </p>
              </div>

              <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#303841]/65">
                    Menunggu Bayar
                  </p>
                  <Clock className="h-5 w-5 text-[#FF5722]" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-[#FF5722] sm:text-3xl">
                  {formatRupiah(metrics.pendingRevenue)}
                </p>
                <p className="mt-1 text-xs text-[#303841]/65">
                  {metrics.pendingCount} transaksi PENDING
                </p>
              </div>

              <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#303841]/65">
                    Rata-rata Order
                  </p>
                  <Receipt className="h-5 w-5 text-[#76ABAE]" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-[#303841] sm:text-3xl">
                  {formatRupiah(metrics.avgOrder)}
                </p>
                <p className="mt-1 text-xs text-[#303841]/65">
                  Nilai rata-rata per transaksi lunas
                </p>
              </div>
            </div>

            {/* Breakdown Charts */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#FF5722]" />
                  <h2 className="text-base font-bold text-[#303841]">
                    Penjualan Berdasarkan Paket
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {metrics.byPackage.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>
                          Paket {item.name} ({item.count} terjual)
                        </span>
                        <span className="text-[#FF5722]">
                          {formatRupiah(item.revenue)} ({item.share}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE8DD]">
                        <div
                          className="h-full rounded-full bg-[#FF5722] transition-all"
                          style={{ width: `${item.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-[#76ABAE]" />
                  <h2 className="text-base font-bold text-[#303841]">
                    Penjualan Berdasarkan Tema Template
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {metrics.byTemplate.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>
                          {item.name} ({item.count} terjual)
                        </span>
                        <span className="text-[#303841]">
                          {formatRupiah(item.revenue)} ({item.share}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE8DD]">
                        <div
                          className="h-full rounded-full bg-[#76ABAE] transition-all"
                          style={{ width: `${item.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Filters & Table */}
            <div className="mt-8 rounded-3xl border border-[#303841]/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="text-lg font-bold text-[#303841]">
                  Riwayat Transaksi ({filteredOrders.length})
                </h2>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#303841]/45" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari order ID, nama, email..."
                      className="w-full rounded-full border border-[#303841]/20 bg-[#EFE8DD]/40 py-2 pl-9 pr-4 text-xs text-[#303841] outline-none focus:border-[#76ABAE] sm:w-56"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as "ALL" | OrderStatus)
                    }
                    className="rounded-full border border-[#303841]/20 bg-white px-4 py-2 text-xs font-semibold text-[#303841]"
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="SUCCESS">Lunas (SUCCESS)</option>
                    <option value="PENDING">Pending</option>
                    <option value="EXPIRED">Expired</option>
                  </select>

                  <select
                    value={packageFilter}
                    onChange={(e) => setPackageFilter(e.target.value)}
                    className="rounded-full border border-[#303841]/20 bg-white px-4 py-2 text-xs font-semibold text-[#303841]"
                  >
                    <option value="ALL">Semua Paket</option>
                    <option value="Basic">Basic</option>
                    <option value="Standard">Standard</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>

              {/* Desktop Table / Mobile Cards */}
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#303841]/15 text-[11px] uppercase tracking-wider text-[#303841]/60">
                      <th className="py-3 pr-4">Order ID &amp; Tanggal</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Tema &amp; Paket</th>
                      <th className="py-3 pr-4">Total QRIS</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#303841]/10">
                    {filteredOrders.map((o) => (
                      <tr key={o.orderId} className="hover:bg-[#EFE8DD]/35">
                        <td className="py-3.5 pr-4">
                          <p className="font-mono font-bold text-[#303841]">
                            {o.orderId}
                          </p>
                          <p className="text-[11px] text-[#303841]/60">
                            {new Date(o.createdAt).toLocaleString("id-ID", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-semibold text-[#303841]">
                            {o.customerName}
                          </p>
                          <p className="text-[11px] text-[#303841]/60">
                            {o.customerEmail}
                          </p>
                          <p className="text-[11px] text-[#303841]/60">
                            Mempelai: {o.groomName} &amp; {o.brideName}
                          </p>
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-semibold text-[#303841]">
                            {o.templateName}
                          </p>
                          <span className="mt-0.5 inline-block rounded-full bg-[#EFE8DD] px-2.5 py-0.5 text-[10px] font-semibold text-[#303841]">
                            Paket {o.packageTier}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4">
                          <p className="font-bold text-[#FF5722]">
                            {formatRupiah(o.totalAmount || o.amount)}
                          </p>
                          <p className="text-[10px] text-[#303841]/55">
                            KlikQRIS {o.gatewayMode === "fallback" ? "(Fallback)" : "(Live)"}
                          </p>
                        </td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                              o.status === "SUCCESS"
                                ? "bg-[#76ABAE]/25 text-[#303841]"
                                : o.status === "PENDING"
                                ? "bg-[#FF5722]/15 text-[#FF5722]"
                                : "bg-[#303841]/15 text-[#303841]/70"
                            }`}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {o.status === "PENDING" && (
                              <>
                                <button
                                  type="button"
                                  disabled={actionOrderId === o.orderId}
                                  onClick={() => handleSyncKlikQris(o.orderId)}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#303841]/20 px-3 py-1.5 text-[11px] font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15 disabled:opacity-50"
                                >
                                  <RefreshCw className="h-3 w-3 text-[#76ABAE]" />
                                  <span>Sync</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={actionOrderId === o.orderId}
                                  onClick={() => handleMarkPaid(o.orderId)}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#FF5722] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#E64A19] disabled:opacity-50"
                                >
                                  <Check className="h-3 w-3" />
                                  <span>Tandai Lunas</span>
                                </button>
                              </>
                            )}
                            {o.status === "SUCCESS" && (
                              <span className="text-[11px] font-medium text-[#76ABAE]">
                                Selesai
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-10 text-center text-xs text-[#303841]/55"
                        >
                          Tidak ada transaksi yang cocok dengan filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {lastPage > 1 && (
                <div className="mt-5 flex items-center justify-between border-t border-[#303841]/10 pt-4 text-xs">
                  <span className="text-[#303841]/70">
                    Halaman {page} dari {lastPage} (KlikQRIS API)
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={page <= 1 || loadingOrders}
                      onClick={() => fetchOrders(page - 1)}
                      className="rounded-full border border-[#303841]/25 px-3.5 py-1.5 font-semibold text-[#303841] disabled:opacity-40"
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      disabled={page >= lastPage || loadingOrders}
                      onClick={() => fetchOrders(page + 1)}
                      className="rounded-full border border-[#303841]/25 px-3.5 py-1.5 font-semibold text-[#303841] disabled:opacity-40"
                    >
                      Berikutnya
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-xs font-semibold text-[#303841]/70 hover:text-[#FF5722]"
              >
                ← Kembali ke Halaman Utama
              </Link>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
