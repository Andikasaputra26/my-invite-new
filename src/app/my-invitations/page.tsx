"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  DEMO_USER_EMAIL,
  DEMO_USER_PASS,
  deleteUserInvitation,
  getCurrentSession,
  getUserInvitations,
  loginLocalUser,
} from "@/lib/localStore";
import { buildPublicInvitationPath } from "@/lib/invitationCodec";
import { THEME_STYLES } from "@/lib/constants";
import type { InvitationConfig, SessionUser } from "@/lib/types";
import {
  Plus,
  Edit3,
  ExternalLink,
  Copy,
  Check,
  Trash2,
  Calendar,
  MapPin,
  Lock,
} from "lucide-react";

export default function MyInvitationsPage() {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<SessionUser | null>(null);
  const [invitations, setInvitations] = useState<InvitationConfig[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const refreshData = () => {
    const s = getCurrentSession();
    setSession(s);
    if (s) {
      setInvitations(getUserInvitations(s.id));
    } else {
      setInvitations([]);
    }
  };

  useEffect(() => {
    setMounted(true);
    refreshData();
    window.addEventListener("ud-auth-change", refreshData);
    window.addEventListener("ud-invitations-change", refreshData);
    return () => {
      window.removeEventListener("ud-auth-change", refreshData);
      window.removeEventListener("ud-invitations-change", refreshData);
    };
  }, []);

  const handleQuickDemoLogin = () => {
    loginLocalUser(DEMO_USER_EMAIL, DEMO_USER_PASS);
    refreshData();
  };

  const handleCopyPublicLink = async (inv: InvitationConfig) => {
    const path = buildPublicInvitationPath(inv);
    const fullUrl = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedId(inv.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore
    }
  };

  const handleDelete = (id: string) => {
    if (!session) return;
    if (window.confirm("Hapus draf undangan ini dari daftar Anda?")) {
      deleteUserInvitation(session.id, id);
      refreshData();
    }
  };

  return (
    <div className="min-h-screen bg-[#EFE8DD] text-[#303841]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        {!mounted ? (
          <div className="py-20 text-center text-sm text-[#303841]/60">
            Memuat data undangan Anda...
          </div>
        ) : !session ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-[#303841]/15 bg-white p-8 text-center shadow-lg sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#76ABAE]/20 text-[#303841]">
              <Lock className="h-6 w-6 text-[#FF5722]" />
            </div>
            <h1 className="mt-4 font-editorial text-3xl font-bold text-[#303841]">
              Masuk untuk Mengelola Undangan
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#303841]/75">
              Setiap customer memiliki daftar undangan &amp; draf pribadi yang
              tersimpan di browser. Silakan masuk atau coba akun demo.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                href="/login?redirect=/my-invitations"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5722] py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#E64A19]"
              >
                <span>Masuk / Daftar Akun</span>
              </Link>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#76ABAE] bg-[#76ABAE]/15 py-3 text-sm font-semibold text-[#303841] hover:bg-[#76ABAE] hover:text-white"
              >
                <span>Coba Cepat Akun Demo</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col justify-between gap-4 border-b border-[#303841]/15 pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3 py-1 text-xs font-semibold text-[#303841]">
                  Akun: {session.email}
                </span>
                <h1 className="mt-2 font-editorial text-3xl font-bold text-[#303841] sm:text-4xl">
                  Undangan Saya
                </h1>
                <p className="mt-1 text-sm text-[#303841]/75">
                  Kelola template yang Anda miliki, ubah konten undangan, dan
                  bagikan tautan mandiri ke tamu.
                </p>
              </div>

              <Link
                href="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#E64A19]"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah Template Baru</span>
              </Link>
            </div>

            {invitations.length === 0 ? (
              <div className="mt-12 rounded-3xl border border-dashed border-[#303841]/25 bg-white p-12 text-center">
                <h2 className="font-editorial text-2xl font-bold text-[#303841]">
                  Belum Ada Undangan di Akun Ini
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#303841]/70">
                  Pilih salah satu tema favorit Anda dari katalog untuk mulai
                  mengkustomisasi undangan pernikahan digital.
                </p>
                <Link
                  href="/templates"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5722] px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#E64A19]"
                >
                  <span>Jelajahi Katalog Template</span>
                </Link>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {invitations.map((inv) => {
                  const themeMeta = THEME_STYLES[inv.themeKey] || THEME_STYLES.elegant;
                  const publicPath = buildPublicInvitationPath(inv);

                  return (
                    <div
                      key={inv.id}
                      className="min-w-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#303841]/15 bg-white shadow-sm transition hover:border-[#76ABAE] hover:shadow-lg"
                    >
                      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:gap-5 sm:p-6">
                        <img
                          src={inv.coverPhoto}
                          alt={inv.title}
                          className="h-44 w-full shrink-0 rounded-2xl object-cover sm:h-40 sm:w-32"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${themeMeta.badgeClass}`}
                            >
                              Tema: {themeMeta.label}
                            </span>
                            <span className="rounded-full bg-[#EFE8DD] px-2.5 py-0.5 text-[11px] font-semibold text-[#303841]">
                              Paket {inv.packageTier}
                            </span>
                          </div>

                          <h2 className="mt-2.5 truncate font-editorial text-2xl font-bold text-[#303841]">
                            {inv.groomName} &amp; {inv.brideName}
                          </h2>
                          <p className="truncate text-xs text-[#303841]/60">
                            {inv.title}
                          </p>

                          <div className="mt-4 space-y-1.5 text-xs text-[#303841]/80">
                            <p className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5 text-[#FF5722]" />
                              <span>{inv.akadDate}</span>
                            </p>
                            <p className="flex items-center gap-2 truncate">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#76ABAE]" />
                              <span className="truncate">{inv.resepsiVenue || inv.akadVenue}</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#303841]/10 bg-[#EFE8DD]/55 px-4 py-3.5 sm:px-6 sm:py-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/my-invitations/${inv.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#E64A19]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </Link>

                          <Link
                            href={publicPath}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-[#76ABAE]" />
                            <span>Buka Undangan</span>
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleCopyPublicLink(inv)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                          >
                            {copiedId === inv.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#76ABAE]" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#76ABAE]" />
                                <span>Salin Link</span>
                              </>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDelete(inv.id)}
                          aria-label="Hapus undangan"
                          className="rounded-full p-2 text-[#303841]/50 transition hover:bg-[#FF5722]/10 hover:text-[#FF5722]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
