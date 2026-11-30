"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  DEMO_USER_EMAIL,
  DEMO_USER_PASS,
  getCurrentSession,
  loginLocalUser,
  registerLocalUser,
} from "@/lib/localStore";
import { AlertCircle, ArrowRight, Lock, Mail, User, Phone } from "lucide-react";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/my-invitations";

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (getCurrentSession()) {
      router.replace(redirectTarget);
    }
  }, [redirectTarget, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      const res = loginLocalUser(email, password);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectTarget);
    } else {
      const res = registerLocalUser({ name, email, whatsapp, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectTarget);
    }
  };

  const handleDemoLogin = () => {
    setError("");
    const res = loginLocalUser(DEMO_USER_EMAIL, DEMO_USER_PASS);
    if (res.ok) {
      router.push(redirectTarget);
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-[#303841]/15 bg-white p-7 shadow-xl sm:p-9">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3.5 py-1 text-xs font-semibold text-[#303841]">
          Akun Customer (Sesi Browser)
        </span>
        <h1 className="mt-3 font-editorial text-3xl font-bold text-[#303841]">
          {mode === "login" ? "Masuk ke Undangan Saya" : "Daftar Akun Baru"}
        </h1>
        <p className="mt-1.5 text-sm text-[#303841]/70">
          Semua template &amp; draf undangan Anda tersimpan aman di perangkat
          browser Anda.
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="mt-6 grid grid-cols-2 rounded-2xl bg-[#EFE8DD] p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`rounded-xl py-2 text-sm font-semibold transition ${
            mode === "login"
              ? "bg-[#303841] text-[#EFE8DD] shadow-sm"
              : "text-[#303841]/70 hover:text-[#303841]"
          }`}
        >
          Masuk
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setError("");
          }}
          className={`rounded-xl py-2 text-sm font-semibold transition ${
            mode === "register"
              ? "bg-[#303841] text-[#EFE8DD] shadow-sm"
              : "text-[#303841]/70 hover:text-[#303841]"
          }`}
        >
          Daftar Baru
        </button>
      </div>

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#FF5722]/40 bg-[#FF5722]/10 px-4 py-3 text-sm text-[#303841]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5722]" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {mode === "register" && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/75">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#76ABAE]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Rizky & Anisa"
                  className="w-full rounded-xl border border-[#303841]/25 bg-white py-3 pl-10 pr-4 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/75">
                Nomor WhatsApp
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#76ABAE]" />
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="w-full rounded-xl border border-[#303841]/25 bg-white py-3 pl-10 pr-4 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
                />
              </div>
            </div>
          </>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/75">
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#76ABAE]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-xl border border-[#303841]/25 bg-white py-3 pl-10 pr-4 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
            />
          </div>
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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-xl border border-[#303841]/25 bg-white py-3 pl-10 pr-4 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5722] py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#E64A19]"
        >
          <span>{mode === "login" ? "Masuk Sekarang" : "Daftar & Mulai"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-[#76ABAE]/40 bg-[#EFE8DD]/70 p-4 text-center">
        <p className="text-xs font-medium text-[#303841]/75">
          Ingin langsung mencoba dengan contoh undangan tersedia?
        </p>
        <button
          type="button"
          onClick={handleDemoLogin}
          className="mt-2.5 w-full rounded-full border border-[#76ABAE] bg-white px-4 py-2 text-xs font-semibold text-[#303841] transition hover:bg-[#76ABAE] hover:text-white"
        >
          Masuk Cepat Akun Demo ({DEMO_USER_EMAIL})
        </button>
      </div>

      <p className="mt-5 text-center text-xs text-[#303841]/60">
        Kembali ke{" "}
        <Link href="/templates" className="font-semibold text-[#FF5722] hover:underline">
          Katalog Template
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#EFE8DD]">
      <Navbar />
      <main className="flex min-h-screen items-center justify-center px-4 pb-12 pt-28">
        <Suspense fallback={<div className="text-sm text-[#303841]/60">Memuat...</div>}>
          <LoginFormContent />
        </Suspense>
      </main>
    </div>
  );
}
