"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import InvitationRenderer from "@/components/invitation/InvitationRenderer";
import { getPackagePermissions, MUSIC_TRACKS, THEME_STYLES } from "@/lib/constants";
import { buildPublicInvitationPath } from "@/lib/invitationCodec";
import {
  getCurrentSession,
  getInvitationByIdForUser,
  updateUserInvitation,
} from "@/lib/localStore";
import type { InvitationConfig, ThemeKey } from "@/lib/types";
import {
  ArrowLeft,
  Save,
  Check,
  ExternalLink,
  Copy,
  Users,
  Calendar,
  Image as ImageIcon,
  Gift,
  Share2,
  Plus,
  Trash2,
  Eye,
  Volume2,
  Send,
  Lock,
} from "lucide-react";

type EditorTab = "couple" | "event" | "gallery" | "gift" | "share";

export default function InvitationEditorPage() {
  const params = useParams<{ id: string }>();
  const invitationId = params.id;

  const [loading, setLoading] = useState(true);
  const [inv, setInv] = useState<InvitationConfig | null>(null);
  const [ownerId, setOwnerId] = useState<string | null>(null);
  const [tab, setTab] = useState<EditorTab>("couple");
  const [savedNotice, setSavedNotice] = useState(false);
  const [showLivePreview, setShowLivePreview] = useState(false);

  const [quickGuestName, setQuickGuestName] = useState("");
  const [newGuestGroup, setNewGuestGroup] = useState("Teman");
  const [newGuestWa, setNewGuestWa] = useState("");
  const [copiedLinkKey, setCopiedLinkKey] = useState<string | null>(null);

  const audioTestRef = useRef<HTMLAudioElement | null>(null);
  const livePreviewScrollRef = useRef<HTMLDivElement | null>(null);
  const [testingTrack, setTestingTrack] = useState<string | null>(null);

  useEffect(() => {
    const s = getCurrentSession();
    if (!s) {
      setLoading(false);
      return;
    }
    setOwnerId(s.id);
    const found = getInvitationByIdForUser(s.id, invitationId);
    setInv(found);
    setLoading(false);
  }, [invitationId]);

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const publicUrl = useMemo(() => {
    if (!inv) return "";
    return `${origin}${buildPublicInvitationPath(inv, quickGuestName)}`;
  }, [inv, origin, quickGuestName]);

  const persistUpdate = (next: InvitationConfig) => {
    setInv(next);
    if (ownerId) {
      updateUserInvitation(ownerId, next.id, next);
    }
  };

  const handleSaveButton = () => {
    if (!inv || !ownerId) return;
    updateUserInvitation(ownerId, inv.id, inv);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLinkKey(key);
      setTimeout(() => setCopiedLinkKey(null), 2000);
    } catch {
      // Ignore
    }
  };

  const toggleTestTrack = (src: string, trackId: string) => {
    if (!audioTestRef.current) return;
    if (testingTrack === trackId) {
      audioTestRef.current.pause();
      setTestingTrack(null);
    } else {
      audioTestRef.current.src = src;
      audioTestRef.current
        .play()
        .then(() => setTestingTrack(trackId))
        .catch(() => setTestingTrack(null));
    }
  };

  const addGuestToList = () => {
    if (!inv || !quickGuestName.trim()) return;
    const next: InvitationConfig = {
      ...inv,
      guests: [
        {
          id: `g-${Date.now()}`,
          name: quickGuestName.trim(),
          group: newGuestGroup,
          whatsapp: newGuestWa.trim(),
        },
        ...inv.guests,
      ],
    };
    persistUpdate(next);
    setQuickGuestName("");
    setNewGuestWa("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EFE8DD]">
        <Navbar />
        <div className="pt-32 text-center text-sm text-[#303841]/60">
          Memuat editor undangan...
        </div>
      </div>
    );
  }

  if (!inv) {
    return (
      <div className="min-h-screen bg-[#EFE8DD]">
        <Navbar />
        <div className="mx-auto max-w-lg px-4 pt-32 text-center">
          <h1 className="font-editorial text-3xl font-bold text-[#303841]">
            Undangan Tidak Ditemukan
          </h1>
          <p className="mt-2 text-sm text-[#303841]/75">
            Pastikan Anda masuk dengan akun pemilik undangan ini di browser yang
            sama.
          </p>
          <Link
            href="/my-invitations"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Undangan Saya</span>
          </Link>
        </div>
      </div>
    );
  }

  const perms = getPackagePermissions(inv.packageTier);

  const tabs: { id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "couple", label: "Mempelai & Tema", icon: Users },
    { id: "event", label: "Acara & Lokasi", icon: Calendar },
    { id: "gallery", label: "Galeri & Cerita", icon: ImageIcon },
    { id: "gift", label: "Amplop & Musik", icon: Gift },
    { id: "share", label: "Tamu & Bagikan", icon: Share2 },
  ];

  return (
    <div className="min-h-screen bg-[#EFE8DD] text-[#303841]">
      <Navbar />
      <audio ref={audioTestRef} onEnded={() => setTestingTrack(null)} />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#303841]/15 pb-5 lg:flex-row lg:items-center">
          <div>
            <Link
              href="/my-invitations"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#303841]/70 hover:text-[#FF5722]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Undangan Saya</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="mt-1.5 font-editorial text-2xl font-bold text-[#303841] sm:text-3xl">
                Editor: {inv.groomName} &amp; {inv.brideName}
              </h1>
              <span className="mt-1 rounded-full bg-[#76ABAE]/20 px-3 py-1 text-xs font-semibold text-[#303841]">
                Paket {inv.packageTier}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowLivePreview(!showLivePreview)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
            >
              <Eye className="h-4 w-4 text-[#76ABAE]" />
              <span>{showLivePreview ? "Sembunyikan Preview" : "Live Preview"}</span>
            </button>

            <Link
              href={buildPublicInvitationPath(inv)}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#76ABAE] bg-[#76ABAE]/15 px-4 py-2.5 text-xs font-semibold text-[#303841] hover:bg-[#76ABAE] hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Buka Link Publik</span>
            </Link>

            <button
              type="button"
              onClick={handleSaveButton}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5722] px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#E64A19]"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Tersimpan!</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Simpan Perubahan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  tab === t.id
                    ? "bg-[#303841] text-[#EFE8DD] shadow-sm"
                    : "border border-[#303841]/15 bg-white text-[#303841]/75 hover:border-[#76ABAE] hover:text-[#303841]"
                }`}
              >
                <Icon className="h-4 w-4 text-[#76ABAE]" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className={`min-w-0 ${showLivePreview ? "lg:col-span-7" : "lg:col-span-12"}`}>
            {/* TAB 1: COUPLE & THEME */}
            {tab === "couple" && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-base font-bold text-[#303841]">
                      Pilih Tema Tampilan
                    </h2>
                    {!perms.allowThemeSwitch && (
                      <Link
                        href={`/checkout?template=${inv.templateSlug}&package=Premium`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5722]/10 px-3 py-1 text-xs font-semibold text-[#FF5722] hover:bg-[#FF5722] hover:text-white"
                      >
                        <Lock className="h-3 w-3" />
                        <span>Upgrade ke Premium untuk ganti bebas 5 tema</span>
                      </Link>
                    )}
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-5">
                    {(Object.keys(THEME_STYLES) as ThemeKey[]).map((key) => {
                      const meta = THEME_STYLES[key];
                      const active = inv.themeKey === key;
                      const locked = !perms.allowThemeSwitch && !active;
                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={locked}
                          onClick={() => {
                            if (!locked) persistUpdate({ ...inv, themeKey: key });
                          }}
                          className={`rounded-2xl border-2 p-3.5 text-left transition ${
                            active
                              ? "border-[#FF5722] bg-[#EFE8DD]/70"
                              : locked
                              ? "cursor-not-allowed border-[#303841]/10 bg-[#303841]/5 opacity-55"
                              : "border-[#303841]/15 hover:border-[#76ABAE]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-sm font-bold text-[#303841]">
                              {meta.label}
                            </p>
                            {locked && <Lock className="h-3.5 w-3.5 shrink-0 text-[#303841]/60" />}
                          </div>
                          <p className="mt-0.5 text-[11px] uppercase text-[#303841]/60">
                            {key}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Groom */}
                  <div className="space-y-4 rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-[#303841]">
                      Mempelai Pria
                    </h3>
                    <InputField
                      label="Nama Panggilan"
                      value={inv.groomName}
                      onChange={(v) => persistUpdate({ ...inv, groomName: v })}
                    />
                    <InputField
                      label="Nama Lengkap & Gelar"
                      value={inv.groomFullName}
                      onChange={(v) => persistUpdate({ ...inv, groomFullName: v })}
                    />
                    <InputField
                      label="Nama Kedua Orang Tua"
                      value={inv.groomParents}
                      onChange={(v) => persistUpdate({ ...inv, groomParents: v })}
                    />
                    <InputField
                      label="Username Instagram"
                      value={inv.groomInstagram}
                      onChange={(v) => persistUpdate({ ...inv, groomInstagram: v })}
                    />
                    <InputField
                      label="URL Foto Mempelai Pria"
                      value={inv.groomPhoto}
                      onChange={(v) => persistUpdate({ ...inv, groomPhoto: v })}
                    />
                  </div>

                  {/* Bride */}
                  <div className="space-y-4 rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-[#303841]">
                      Mempelai Wanita
                    </h3>
                    <InputField
                      label="Nama Panggilan"
                      value={inv.brideName}
                      onChange={(v) => persistUpdate({ ...inv, brideName: v })}
                    />
                    <InputField
                      label="Nama Lengkap & Gelar"
                      value={inv.brideFullName}
                      onChange={(v) => persistUpdate({ ...inv, brideFullName: v })}
                    />
                    <InputField
                      label="Nama Kedua Orang Tua"
                      value={inv.brideParents}
                      onChange={(v) => persistUpdate({ ...inv, brideParents: v })}
                    />
                    <InputField
                      label="Username Instagram"
                      value={inv.brideInstagram}
                      onChange={(v) => persistUpdate({ ...inv, brideInstagram: v })}
                    />
                    <InputField
                      label="URL Foto Mempelai Wanita"
                      value={inv.bridePhoto}
                      onChange={(v) => persistUpdate({ ...inv, bridePhoto: v })}
                    />
                  </div>
                </div>

                {/* Cover & Quote */}
                <div className="space-y-4 rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  <h3 className="text-base font-bold text-[#303841]">
                    Foto Sampul &amp; Kutipan Doa
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField
                      label="URL Foto Sampul (Cover)"
                      value={inv.coverPhoto}
                      onChange={(v) => persistUpdate({ ...inv, coverPhoto: v })}
                    />
                    <InputField
                      label="URL Foto Hero"
                      value={inv.heroPhoto}
                      onChange={(v) => persistUpdate({ ...inv, heroPhoto: v })}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                      Teks Kutipan / Ayat
                    </label>
                    <textarea
                      rows={3}
                      value={inv.quoteText}
                      onChange={(e) =>
                        persistUpdate({ ...inv, quoteText: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                    />
                  </div>
                  <InputField
                    label="Sumber Kutipan"
                    value={inv.quoteSource}
                    onChange={(v) => persistUpdate({ ...inv, quoteSource: v })}
                  />
                </div>
              </div>
            )}

            {/* TAB 2: EVENT & LOCATION */}
            {tab === "event" && (
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4 rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-[#303841]">
                      Jadwal Akad Nikah
                    </h3>
                    <InputField
                      label="Tanggal Akad"
                      type="date"
                      value={inv.akadDate}
                      onChange={(v) => persistUpdate({ ...inv, akadDate: v })}
                    />
                    <InputField
                      label="Waktu Akad"
                      value={inv.akadTime}
                      onChange={(v) => persistUpdate({ ...inv, akadTime: v })}
                    />
                    <InputField
                      label="Nama Tempat / Masjid / Gedung"
                      value={inv.akadVenue}
                      onChange={(v) => persistUpdate({ ...inv, akadVenue: v })}
                    />
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                        Alamat Lengkap Akad
                      </label>
                      <textarea
                        rows={2}
                        value={inv.akadAddress}
                        onChange={(e) =>
                          persistUpdate({ ...inv, akadAddress: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                    <h3 className="text-base font-bold text-[#303841]">
                      Jadwal Resepsi
                    </h3>
                    <InputField
                      label="Tanggal Resepsi"
                      type="date"
                      value={inv.resepsiDate}
                      onChange={(v) => persistUpdate({ ...inv, resepsiDate: v })}
                    />
                    <InputField
                      label="Waktu Resepsi"
                      value={inv.resepsiTime}
                      onChange={(v) => persistUpdate({ ...inv, resepsiTime: v })}
                    />
                    <InputField
                      label="Nama Gedung / Venue"
                      value={inv.resepsiVenue}
                      onChange={(v) => persistUpdate({ ...inv, resepsiVenue: v })}
                    />
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
                        Alamat Lengkap Resepsi
                      </label>
                      <textarea
                        rows={2}
                        value={inv.resepsiAddress}
                        onChange={(e) =>
                          persistUpdate({ ...inv, resepsiAddress: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  <InputField
                    label="Tautan Google Maps"
                    value={inv.mapsUrl}
                    onChange={(v) => persistUpdate({ ...inv, mapsUrl: v })}
                  />
                </div>
              </div>
            )}

            {/* TAB 3: GALLERY & STORY */}
            {tab === "gallery" && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#303841]">
                      Galeri Foto ({inv.gallery.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        persistUpdate({
                          ...inv,
                          gallery: [
                            ...inv.gallery,
                            {
                              url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
                              caption: "Momen Bahagia",
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3.5 py-1.5 text-xs font-semibold text-[#303841] hover:bg-[#76ABAE] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah Foto</span>
                    </button>
                  </div>

                  <div className="mt-4 space-y-4">
                    {inv.gallery.map((g, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-3 rounded-2xl border border-[#303841]/15 p-4 sm:flex-row sm:items-center"
                      >
                        <img
                          src={g.url}
                          alt={g.caption}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                        <div className="grid flex-1 gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            value={g.url}
                            onChange={(e) => {
                              const next = [...inv.gallery];
                              next[idx] = { ...next[idx], url: e.target.value };
                              persistUpdate({ ...inv, gallery: next });
                            }}
                            placeholder="URL Foto HTTPS"
                            className="w-full rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                          />
                          <input
                            type="text"
                            value={g.caption}
                            onChange={(e) => {
                              const next = [...inv.gallery];
                              next[idx] = { ...next[idx], caption: e.target.value };
                              persistUpdate({ ...inv, gallery: next });
                            }}
                            placeholder="Keterangan Foto"
                            className="w-full rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const next = inv.gallery.filter((_, i) => i !== idx);
                            persistUpdate({ ...inv, gallery: next });
                          }}
                          className="self-end rounded-full p-2 text-[#303841]/50 hover:bg-[#FF5722]/10 hover:text-[#FF5722] sm:self-center"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Love Story */}
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  {!perms.allowLoveStory ? (
                    <LockedFeatureNotice
                      title="Timeline Kisah Cinta (Love Story)"
                      requiredTier="Standard"
                      templateSlug={inv.templateSlug}
                    />
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-[#303841]">
                          Timeline Kisah Cinta ({inv.loveStory.length})
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            persistUpdate({
                              ...inv,
                              loveStory: [
                                ...inv.loveStory,
                                {
                                  date: "2026",
                                  title: "Langkah Baru",
                                  story: "Ceritakan momen berkesan Anda di sini.",
                                },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3.5 py-1.5 text-xs font-semibold text-[#303841] hover:bg-[#76ABAE] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Tambah Cerita</span>
                        </button>
                      </div>

                      <div className="mt-4 space-y-4">
                        {inv.loveStory.map((item, idx) => (
                          <div
                            key={idx}
                            className="space-y-3 rounded-2xl border border-[#303841]/15 p-4"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="grid flex-1 gap-3 sm:grid-cols-2">
                                <input
                                  type="text"
                                  value={item.date}
                                  onChange={(e) => {
                                    const next = [...inv.loveStory];
                                    next[idx] = { ...next[idx], date: e.target.value };
                                    persistUpdate({ ...inv, loveStory: next });
                                  }}
                                  placeholder="Bulan / Tahun"
                                  className="rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                                />
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) => {
                                    const next = [...inv.loveStory];
                                    next[idx] = { ...next[idx], title: e.target.value };
                                    persistUpdate({ ...inv, loveStory: next });
                                  }}
                                  placeholder="Judul Momen"
                                  className="rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = inv.loveStory.filter((_, i) => i !== idx);
                                  persistUpdate({ ...inv, loveStory: next });
                                }}
                                className="rounded-full p-2 text-[#303841]/50 hover:bg-[#FF5722]/10 hover:text-[#FF5722]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <textarea
                              rows={2}
                              value={item.story}
                              onChange={(e) => {
                                const next = [...inv.loveStory];
                                next[idx] = { ...next[idx], story: e.target.value };
                                persistUpdate({ ...inv, loveStory: next });
                              }}
                              className="w-full rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                            />
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: GIFT & MUSIC */}
            {tab === "gift" && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  {!perms.allowDigitalGift ? (
                    <LockedFeatureNotice
                      title="Rekening Amplop Digital"
                      requiredTier="Premium"
                      templateSlug={inv.templateSlug}
                    />
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-[#303841]">
                          Rekening Amplop Digital
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            persistUpdate({
                              ...inv,
                              giftAccounts: [
                                ...inv.giftAccounts,
                                {
                                  bank: "Bank BCA",
                                  accountNumber: "",
                                  accountName: inv.groomFullName,
                                },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE]/20 px-3.5 py-1.5 text-xs font-semibold text-[#303841] hover:bg-[#76ABAE] hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Tambah Rekening</span>
                        </button>
                      </div>

                      <div className="mt-4 space-y-3">
                        {inv.giftAccounts.map((acc, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-3 rounded-2xl border border-[#303841]/15 p-4 sm:flex-row sm:items-center"
                          >
                            <div className="grid flex-1 gap-3 sm:grid-cols-3">
                              <input
                                type="text"
                                value={acc.bank}
                                onChange={(e) => {
                                  const next = [...inv.giftAccounts];
                                  next[idx] = { ...next[idx], bank: e.target.value };
                                  persistUpdate({ ...inv, giftAccounts: next });
                                }}
                                placeholder="Bank / E-Wallet"
                                className="rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                              />
                              <input
                                type="text"
                                value={acc.accountNumber}
                                onChange={(e) => {
                                  const next = [...inv.giftAccounts];
                                  next[idx] = {
                                    ...next[idx],
                                    accountNumber: e.target.value,
                                  };
                                  persistUpdate({ ...inv, giftAccounts: next });
                                }}
                                placeholder="Nomor Rekening"
                                className="rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                              />
                              <input
                                type="text"
                                value={acc.accountName}
                                onChange={(e) => {
                                  const next = [...inv.giftAccounts];
                                  next[idx] = {
                                    ...next[idx],
                                    accountName: e.target.value,
                                  };
                                  persistUpdate({ ...inv, giftAccounts: next });
                                }}
                                placeholder="Atas Nama"
                                className="rounded-xl border border-[#303841]/25 px-3 py-2 text-xs text-[#303841]"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const next = inv.giftAccounts.filter((_, i) => i !== idx);
                                persistUpdate({ ...inv, giftAccounts: next });
                              }}
                              className="self-end rounded-full p-2 text-[#303841]/50 hover:bg-[#FF5722]/10 hover:text-[#FF5722] sm:self-center"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Music Selector */}
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  {!perms.allowMusic ? (
                    <LockedFeatureNotice
                      title="Musik Latar Undangan"
                      requiredTier="Standard"
                      templateSlug={inv.templateSlug}
                    />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-base font-bold text-[#303841]">
                          Musik Latar Undangan
                        </h3>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#303841]/80">
                          <input
                            type="checkbox"
                            checked={inv.musicAutoplay}
                            onChange={(e) =>
                              persistUpdate({ ...inv, musicAutoplay: e.target.checked })
                            }
                            className="accent-[#FF5722]"
                          />
                          <span>Putar otomatis saat tombol Buka Undangan diklik</span>
                        </label>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {MUSIC_TRACKS.map((track) => (
                          <div
                            key={track.id}
                            className={`flex items-center justify-between rounded-2xl border-2 p-4 transition ${
                              inv.musicTrack === track.id
                                ? "border-[#FF5722] bg-[#EFE8DD]/70"
                                : "border-[#303841]/15"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                persistUpdate({ ...inv, musicTrack: track.id })
                              }
                              className="flex-1 text-left"
                            >
                              <p className="text-sm font-bold text-[#303841]">
                                {track.label}
                              </p>
                              <p className="text-xs text-[#303841]/60">{track.mood}</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleTestTrack(track.src, track.id)}
                              className="rounded-full border border-[#303841]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                            >
                              <Volume2 className="mr-1 inline h-3.5 w-3.5 text-[#76ABAE]" />
                              {testingTrack === track.id ? "Stop" : "Dengar"}
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: GUESTS & SHAREABLE LINK */}
            {tab === "share" && (
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#76ABAE]/40 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-[#303841]">
                    Generator Tautan Tamu Mandiri (`?to=Nama+Tamu`)
                  </h3>
                  <p className="mt-1 text-sm text-[#303841]/75">
                    Semua data kustomisasi Anda otomatis terenkode di dalam tautan
                    publik `/u/...` sehingga dapat dibuka oleh siapa pun tanpa
                    database server.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={quickGuestName}
                      onChange={(e) => setQuickGuestName(e.target.value)}
                      placeholder="Ketik Nama Tamu (mis: Budi Santoso)"
                      className="rounded-xl border border-[#303841]/25 bg-white px-4 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE] sm:col-span-2"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newGuestWa}
                        onChange={(e) => setNewGuestWa(e.target.value)}
                        placeholder="No. WA (opsional)"
                        className="w-full rounded-xl border border-[#303841]/25 bg-white px-3 py-3 text-sm text-[#303841] outline-none focus:border-[#76ABAE]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <select
                      value={newGuestGroup}
                      onChange={(e) => setNewGuestGroup(e.target.value)}
                      className="rounded-full border border-[#303841]/25 bg-white px-4 py-2 text-xs font-semibold text-[#303841]"
                    >
                      <option value="Keluarga">Keluarga</option>
                      <option value="Sahabat">Sahabat</option>
                      <option value="Rekan Kerja">Rekan Kerja</option>
                      <option value="VIP">VIP</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => copyText(publicUrl, "quick")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#303841] px-5 py-2 text-xs font-semibold text-[#EFE8DD] hover:bg-[#242B33]"
                    >
                      {copiedLinkKey === "quick" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#76ABAE]" />
                          <span>Link Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#76ABAE]" />
                          <span>Salin Link Tamu Ini</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={addGuestToList}
                      disabled={!quickGuestName.trim()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5722] px-5 py-2 text-xs font-semibold text-white hover:bg-[#E64A19] disabled:opacity-50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Simpan ke Daftar Tamu</span>
                    </button>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl border border-[#303841]/15 bg-[#EFE8DD]/55 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#303841]/55">
                      Pratinjau Tautan Publik
                    </p>
                    <p className="mt-1 max-h-20 overflow-y-auto break-all font-mono text-xs text-[#303841]">
                      {publicUrl}
                    </p>
                  </div>
                </div>

                {/* Guest List */}
                <div className="rounded-3xl border border-[#303841]/10 bg-white p-6 shadow-sm">
                  <h3 className="text-base font-bold text-[#303841]">
                    Daftar Tamu Tersimpan ({inv.guests.length})
                  </h3>

                  <div className="mt-4 space-y-3">
                    {inv.guests.map((g) => {
                      const guestUrl = `${origin}${buildPublicInvitationPath(inv, g.name)}`;
                      const waText = `Kepada Yth. ${g.name},\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami (${inv.groomName} & ${inv.brideName}).\n\nBuka undangan digital:\n${guestUrl}`;
                      const waHref = `https://wa.me/${g.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waText)}`;

                      return (
                        <div
                          key={g.id}
                          className="flex flex-col justify-between gap-3 rounded-2xl border border-[#303841]/15 p-4 sm:flex-row sm:items-center"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-[#303841]">
                                {g.name}
                              </p>
                              <span className="rounded-full bg-[#EFE8DD] px-2.5 py-0.5 text-[11px] font-medium text-[#303841]">
                                {g.group}
                              </span>
                            </div>
                            {g.whatsapp && (
                              <p className="mt-0.5 text-xs text-[#303841]/60">
                                WA: {g.whatsapp}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => copyText(guestUrl, g.id)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#303841]/25 px-3.5 py-1.5 text-xs font-semibold text-[#303841] hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                            >
                              {copiedLinkKey === g.id ? (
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

                            <a
                              href={waHref}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#76ABAE] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                            >
                              <Send className="h-3.5 w-3.5" />
                              <span>Kirim WA</span>
                            </a>

                            <button
                              type="button"
                              onClick={() =>
                                persistUpdate({
                                  ...inv,
                                  guests: inv.guests.filter((x) => x.id !== g.id),
                                })
                              }
                              className="rounded-full p-1.5 text-[#303841]/50 hover:bg-[#FF5722]/10 hover:text-[#FF5722]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live Preview Pane */}
          {showLivePreview && (
            <div className="min-w-0 lg:col-span-5">
              <div className="mx-auto max-w-[360px] overflow-hidden rounded-[2.25rem] border-[6px] border-[#303841] bg-[#303841] shadow-2xl sm:border-[8px] lg:sticky lg:top-24 lg:max-w-none">
                <div
                  ref={livePreviewScrollRef}
                  className="h-[540px] overflow-y-auto bg-white sm:h-[680px]"
                >
                  <InvitationRenderer
                    invitation={inv}
                    guestName={quickGuestName || "Tamu Spesial"}
                    previewMode={true}
                    scrollContainerRef={livePreviewScrollRef}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function LockedFeatureNotice({
  title,
  requiredTier,
  templateSlug,
}: {
  title: string;
  requiredTier: "Standard" | "Premium";
  templateSlug: string;
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-[#FF5722]" />
          <h3 className="text-base font-bold text-[#303841]">{title}</h3>
        </div>
        <p className="mt-1 text-xs text-[#303841]/70">
          Fitur ini terkunci untuk paket Anda dan tersedia mulai{" "}
          <strong>Paket {requiredTier}</strong>.
        </p>
      </div>
      <Link
        href={`/checkout?template=${templateSlug}&package=${requiredTier}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#E64A19]"
      >
        <span>Upgrade ke {requiredTier}</span>
      </Link>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#303841]/70">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#303841]/25 bg-white px-4 py-2.5 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
      />
    </div>
  );
}
