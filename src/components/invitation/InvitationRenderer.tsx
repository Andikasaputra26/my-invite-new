"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  Copy,
  Check,
  Music,
  Pause,
  Play,
  Gift,
  Instagram,
  Send,
  X,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { MUSIC_TRACKS, THEME_STYLES } from "@/lib/constants";
import { addRsvpEntry, getRsvpEntries } from "@/lib/localStore";
import type { InvitationConfig, RsvpEntry, ThemeKey } from "@/lib/types";

interface InvitationRendererProps {
  invitation: InvitationConfig;
  guestName?: string;
  previewMode?: boolean;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

function formatIndoDate(dateStr: string): string {
  if (!dateStr) return "-";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getThemeMotionProfile(themeKey: ThemeKey) {
  switch (themeKey) {
    case "modern":
      return {
        ease: "expo.out",
        popEase: "power4.out",
        duration: 0.75,
        yOffset: 42,
        parallaxY: 22,
      };
    case "floral":
      return {
        ease: "power2.out",
        popEase: "back.out(1.45)",
        duration: 0.9,
        yOffset: 30,
        parallaxY: 14,
      };
    case "classic":
      return {
        ease: "power3.out",
        popEase: "power2.out",
        duration: 1.0,
        yOffset: 34,
        parallaxY: 16,
      };
    case "elegant":
    default:
      return {
        ease: "power3.out",
        popEase: "back.out(1.25)",
        duration: 0.9,
        yOffset: 36,
        parallaxY: 18,
      };
  }
}

export default function InvitationRenderer({
  invitation,
  guestName,
  previewMode = false,
  scrollContainerRef,
}: InvitationRendererProps) {
  const theme = THEME_STYLES[invitation.themeKey] || THEME_STYLES.elegant;
  const displayGuest = guestName?.trim() || "Bapak/Ibu/Saudara/i";

  const mainRef = useRef<HTMLElement | null>(null);
  const [opened, setOpened] = useState(previewMode);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    url: string;
    caption: string;
  } | null>(null);

  // Rich, theme-aware GSAP ScrollTrigger choreography for all 4 templates
  useEffect(() => {
    if (!opened || !mainRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const scroller = scrollContainerRef?.current || undefined;
    const motion = getThemeMotionProfile(invitation.themeKey);

    const ctx = gsap.context(() => {
      // 1. Hero opening choreography
      const heroTl = gsap.timeline({ defaults: { ease: motion.ease } });
      heroTl
        .fromTo(
          ".inv-hero-bg",
          { scale: 1.14, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 1.25 }
        )
        .fromTo(
          ".inv-hero-item",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 },
          "-=0.85"
        );

      // 2. Hero parallax + subtle fade out on scroll
      gsap.to(".inv-hero-bg", {
        yPercent: motion.parallaxY,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".inv-hero-section",
          scroller,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".inv-hero-content", {
        y: -40,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: ".inv-hero-section",
          scroller,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Ornamental divider lines draw animation
      gsap.utils.toArray<HTMLElement>(".inv-divider-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            ease: motion.ease,
            scrollTrigger: {
              trigger: line,
              scroller,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 4. Section headings & quote reveal
      gsap.utils.toArray<HTMLElement>(".inv-reveal-section").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: motion.yOffset },
          {
            opacity: 1,
            y: 0,
            duration: motion.duration,
            ease: motion.ease,
            scrollTrigger: {
              trigger: section,
              scroller,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      // 5. Couple cards + circular portrait zoom reveal
      gsap.utils.toArray<HTMLElement>(".inv-couple-card").forEach((card, idx) => {
        const photo = card.querySelector(".inv-couple-photo");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            scroller,
            start: "top 85%",
            once: true,
          },
        });

        tl.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: motion.duration,
            delay: idx * 0.12,
            ease: motion.popEase,
          }
        );

        if (photo) {
          tl.fromTo(
            photo,
            { scale: 1.18 },
            { scale: 1, duration: 1.0, ease: motion.ease },
            "-=0.6"
          );
        }
      });

      // 6. Countdown & Staggered Card Groups (Schedule, Gift, Wishes)
      gsap.utils.toArray<HTMLElement>(".inv-stagger-group").forEach((group) => {
        const children = group.querySelectorAll(".inv-stagger-item");
        if (children.length === 0) return;
        gsap.fromTo(
          children,
          { opacity: 0, y: 28, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: motion.popEase,
            scrollTrigger: {
              trigger: group,
              scroller,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 7. Love Story individual timeline milestone reveal
      gsap.utils.toArray<HTMLElement>(".inv-story-card").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 32, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: motion.ease,
            scrollTrigger: {
              trigger: item,
              scroller,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 8. Gallery staggered photo wave
      const galleryWrap = mainRef.current?.querySelector(".inv-gallery-grid");
      if (galleryWrap) {
        const photos = galleryWrap.querySelectorAll(".inv-gallery-item");
        if (photos.length > 0) {
          gsap.fromTo(
            photos,
            { opacity: 0, y: 30, scale: 0.92 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: { amount: 0.45, from: "start" },
              ease: motion.popEase,
              scrollTrigger: {
                trigger: galleryWrap,
                scroller,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      }

      // 9. Closing Footer grace reveal
      const footerEl = mainRef.current?.querySelector(".inv-footer-section");
      if (footerEl) {
        gsap.fromTo(
          footerEl.querySelectorAll(".inv-footer-item"),
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: motion.ease,
            scrollTrigger: {
              trigger: footerEl,
              scroller,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, mainRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [opened, invitation.themeKey, scrollContainerRef]);

  // Countdown state
  const targetTimestamp = useMemo(() => {
    const dt = new Date(`${invitation.akadDate || "2027-06-20"}T08:00:00`);
    return Number.isNaN(dt.getTime()) ? Date.now() + 86400000 : dt.getTime();
  }, [invitation.akadDate]);

  const [countdown, setCountdown] = useState({ d: 0, h: 0, m: 0, s: 0, passed: false });

  useEffect(() => {
    const update = () => {
      const diff = targetTimestamp - Date.now();
      if (diff <= 0) {
        setCountdown({ d: 0, h: 0, m: 0, s: 0, passed: true });
        return;
      }
      setCountdown({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
        passed: false,
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetTimestamp]);

  // RSVP state persisted in localStorage
  const rsvpStorageKey = `${invitation.groomName}-${invitation.brideName}-${invitation.akadDate}`
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");

  const [rsvps, setRsvps] = useState<RsvpEntry[]>([]);
  const [rsvpName, setRsvpName] = useState(guestName?.trim() || "");
  const [rsvpAttendance, setRsvpAttendance] = useState<
    "Hadir" | "Tidak Hadir" | "Ragu-ragu"
  >("Hadir");
  const [rsvpCount, setRsvpCount] = useState(1);
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpNotice, setRsvpNotice] = useState("");

  useEffect(() => {
    setRsvps(getRsvpEntries(rsvpStorageKey));
  }, [rsvpStorageKey]);

  useEffect(() => {
    if (guestName?.trim()) {
      setRsvpName(guestName.trim());
    }
  }, [guestName]);

  const activeTrack =
    MUSIC_TRACKS.find((t) => t.id === invitation.musicTrack) || MUSIC_TRACKS[0];

  const handleOpenInvitation = () => {
    setOpened(true);
    if (invitation.musicAutoplay && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const copyAccountNumber = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpMessage.trim()) {
      setRsvpNotice("Mohon isi nama dan ucapan Anda.");
      return;
    }
    const next = addRsvpEntry(rsvpStorageKey, {
      guestName: rsvpName.trim(),
      attendance: rsvpAttendance,
      guestsCount: rsvpAttendance === "Hadir" ? rsvpCount : 0,
      message: rsvpMessage.trim(),
    });
    setRsvps(next);
    setRsvpMessage("");
    setRsvpNotice("Terima kasih! Ucapan dan konfirmasi Anda telah tercatat.");
    setTimeout(() => setRsvpNotice(""), 3500);
  };

  const googleMapsHref =
    invitation.mapsUrl?.trim() ||
    `https://maps.google.com/?q=${encodeURIComponent(
      invitation.resepsiVenue || invitation.akadVenue || "Jakarta"
    )}`;

  return (
    <div className={`relative min-h-screen w-full overflow-x-clip ${theme.pageBg}`}>
      <audio ref={audioRef} loop src={activeTrack.src} preload="none" />

      {/* Cover Gate */}
      {!opened && (
        <section className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950 px-3 py-6 sm:items-center sm:p-4">
          <img
            src={invitation.coverPhoto}
            alt="Cover"
            className="fixed inset-0 h-full w-full object-cover opacity-40"
          />
          <div
            className={`fixed inset-0 bg-gradient-to-b ${theme.heroOverlay}`}
          />

          <div className="relative z-10 my-auto w-full max-w-md rounded-[2rem] border border-white/25 bg-white/10 p-5 text-center text-white shadow-2xl backdrop-blur-xl animate-slideUp sm:p-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-rose-100/90">
              The Wedding Of
            </p>

            <h1 className="mt-3 font-script text-3xl leading-tight text-white sm:text-5xl">
              {invitation.groomName} &amp; {invitation.brideName}
            </h1>

            <div className="mx-auto my-5 h-44 w-36 overflow-hidden rounded-t-full rounded-b-3xl border-2 border-white/40 shadow-xl sm:my-6 sm:h-60 sm:w-44">
              <img
                src={invitation.coverPhoto}
                alt={`${invitation.groomName} & ${invitation.brideName}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-white/15 bg-black/25 px-4 py-3.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/75">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-1 text-lg font-semibold text-white sm:text-xl">
                {displayGuest}
              </p>
              <p className="mt-0.5 text-xs text-white/70">Di Tempat</p>
            </div>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider shadow-xl transition hover:scale-[1.03] ${theme.accentButton}`}
            >
              <span>Buka Undangan</span>
            </button>
          </div>
        </section>
      )}

      {/* Main Invitation Body */}
      {opened && (
        <main ref={mainRef}>
          {/* Hero */}
          <section className="inv-hero-section relative flex min-h-[90svh] items-center justify-center overflow-hidden px-4 py-20 text-center text-white">
            <img
              src={invitation.heroPhoto || invitation.coverPhoto}
              alt={invitation.title}
              className="inv-hero-bg absolute inset-0 h-full w-full object-cover"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-b ${theme.heroOverlay}`}
            />

            <div className="inv-hero-content relative z-10 mx-auto max-w-2xl">
              <span className="inv-hero-item inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] backdrop-blur-md">
                Undangan Pernikahan
              </span>

              <h1 className="inv-hero-item mt-5 font-script text-5xl leading-tight sm:text-7xl">
                {invitation.groomName} &amp; {invitation.brideName}
              </h1>

              <p className="inv-hero-item mt-4 text-sm font-medium uppercase tracking-widest text-white/90 sm:text-base">
                {formatIndoDate(invitation.akadDate)}
              </p>

              {guestName?.trim() && (
                <p className="inv-hero-item mx-auto mt-6 inline-block rounded-full border border-white/25 bg-black/30 px-5 py-2 text-xs text-white/90 backdrop-blur sm:text-sm">
                  Tamu Undangan: <strong className="font-semibold">{guestName}</strong>
                </p>
              )}
            </div>
          </section>

          {/* Quote / Prayer */}
          {invitation.quoteText && (
            <section className={`inv-reveal-section px-4 py-16 sm:py-20 ${theme.surfaceBg}`}>
              <div className="mx-auto max-w-3xl text-center">
                <div className="mb-5 flex items-center justify-center gap-3">
                  <span className={`inv-divider-line h-px w-12 origin-right ${theme.accentBg} opacity-40`} />
                  <Heart className={`h-6 w-6 ${theme.accentText}`} />
                  <span className={`inv-divider-line h-px w-12 origin-left ${theme.accentBg} opacity-40`} />
                </div>
                <blockquote className="font-editorial text-lg italic leading-relaxed sm:text-2xl">
                  &ldquo;{invitation.quoteText}&rdquo;
                </blockquote>
                {invitation.quoteSource && (
                  <p className={`mt-4 text-sm font-semibold ${theme.accentText}`}>
                    — {invitation.quoteSource} —
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Bride & Groom */}
          <section className="px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="inv-reveal-section text-center">
                <span
                  className={`inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                >
                  Mempelai Berbahagia
                </span>
                <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                  {invitation.groomName} &amp; {invitation.brideName}
                </h2>
                <div className="mx-auto mt-4 flex items-center justify-center gap-2">
                  <span className={`inv-divider-line h-px w-16 ${theme.accentBg} opacity-40`} />
                </div>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2">
                {/* Groom Card */}
                <div
                  className={`inv-couple-card overflow-hidden rounded-3xl border p-6 text-center shadow-sm sm:p-8 ${theme.cardBg}`}
                >
                  <div className="mx-auto h-44 w-44 overflow-hidden rounded-full border-4 border-white/40 shadow-lg">
                    <img
                      src={invitation.groomPhoto}
                      alt={invitation.groomFullName}
                      className="inv-couple-photo h-full w-full object-cover"
                    />
                  </div>
                  <p className={`mt-5 font-script text-3xl ${theme.accentText}`}>
                    {invitation.groomName}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-bold">
                    {invitation.groomFullName}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${theme.textMuted}`}>
                    {invitation.groomParents}
                  </p>
                  {invitation.groomInstagram && (
                    <a
                      href={`https://instagram.com/${invitation.groomInstagram.replace("@", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition hover:opacity-80 ${theme.borderClass}`}
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{invitation.groomInstagram}</span>
                    </a>
                  )}
                </div>

                {/* Bride Card */}
                <div
                  className={`inv-couple-card overflow-hidden rounded-3xl border p-6 text-center shadow-sm sm:p-8 ${theme.cardBg}`}
                >
                  <div className="mx-auto h-44 w-44 overflow-hidden rounded-full border-4 border-white/40 shadow-lg">
                    <img
                      src={invitation.bridePhoto}
                      alt={invitation.brideFullName}
                      className="inv-couple-photo h-full w-full object-cover"
                    />
                  </div>
                  <p className={`mt-5 font-script text-3xl ${theme.accentText}`}>
                    {invitation.brideName}
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-bold">
                    {invitation.brideFullName}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${theme.textMuted}`}>
                    {invitation.brideParents}
                  </p>
                  {invitation.brideInstagram && (
                    <a
                      href={`https://instagram.com/${invitation.brideInstagram.replace("@", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition hover:opacity-80 ${theme.borderClass}`}
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{invitation.brideInstagram}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Countdown & Event Schedule */}
          <section className={`px-4 py-16 sm:py-24 ${theme.surfaceBg}`}>
            <div className="mx-auto max-w-5xl">
              <div className="inv-reveal-section text-center">
                <span
                  className={`inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                >
                  Rangkaian Acara
                </span>
                <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                  Menghitung Hari Bahagia
                </h2>
              </div>

              {/* Countdown Grid */}
              <div className="inv-stagger-group mx-auto mt-8 grid max-w-xl grid-cols-4 gap-2 sm:gap-4">
                {[
                  { label: "Hari", val: countdown.d },
                  { label: "Jam", val: countdown.h },
                  { label: "Menit", val: countdown.m },
                  { label: "Detik", val: countdown.s },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`inv-stagger-item rounded-2xl border p-2.5 text-center shadow-sm sm:p-4 ${theme.cardBg}`}
                  >
                    <p className={`text-xl font-extrabold sm:text-4xl ${theme.accentText}`}>
                      {String(item.val).padStart(2, "0")}
                    </p>
                    <p className={`mt-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px] ${theme.textMuted}`}>
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {countdown.passed && (
                <p className={`mt-4 text-center text-sm font-medium ${theme.accentText}`}>
                  Hari bahagia telah tiba! Terima kasih atas doa restu Anda.
                </p>
              )}

              {/* Akad & Resepsi */}
              <div className="inv-stagger-group mt-12 grid gap-6 md:grid-cols-2">
                <div className={`inv-stagger-item rounded-3xl border p-6 shadow-sm sm:p-7 ${theme.cardBg}`}>
                  <h3 className={`font-editorial text-2xl font-bold ${theme.accentText}`}>
                    Akad Nikah
                  </h3>
                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <span>{formatIndoDate(invitation.akadDate)}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <span>{invitation.akadTime}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <div>
                        <p className="font-semibold">{invitation.akadVenue}</p>
                        <p className={`mt-0.5 ${theme.textMuted}`}>
                          {invitation.akadAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`inv-stagger-item rounded-3xl border p-6 shadow-sm sm:p-7 ${theme.cardBg}`}>
                  <h3 className={`font-editorial text-2xl font-bold ${theme.accentText}`}>
                    Resepsi Pernikahan
                  </h3>
                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Calendar className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <span>{formatIndoDate(invitation.resepsiDate)}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <span>{invitation.resepsiTime}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} />
                      <div>
                        <p className="font-semibold">{invitation.resepsiVenue}</p>
                        <p className={`mt-0.5 ${theme.textMuted}`}>
                          {invitation.resepsiAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="inv-reveal-section mt-8 text-center">
                <a
                  href={googleMapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-md transition hover:scale-[1.03] ${theme.accentButton}`}
                >
                  <MapPin className="h-4 w-4" />
                  <span>Buka Petunjuk Arah Google Maps</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>

          {/* Love Story */}
          {invitation.loveStory.length > 0 && (
            <section className="px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-4xl">
                <div className="inv-reveal-section text-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Kisah Cinta
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                    Perjalanan Kami
                  </h2>
                </div>

                <div className="mt-10 space-y-5">
                  {invitation.loveStory.map((item, i) => (
                    <div
                      key={`${item.title}-${i}`}
                      className={`inv-story-card rounded-3xl border p-6 shadow-sm sm:p-7 ${theme.cardBg}`}
                    >
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${theme.badgeClass}`}
                      >
                        {item.date}
                      </span>
                      <h3 className="mt-3 font-editorial text-2xl font-bold">
                        {item.title}
                      </h3>
                      <p className={`mt-2 text-sm leading-relaxed sm:text-base ${theme.textMuted}`}>
                        {item.story}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Gallery */}
          {invitation.gallery.length > 0 && (
            <section className={`px-4 py-16 sm:py-24 ${theme.surfaceBg}`}>
              <div className="mx-auto max-w-6xl">
                <div className="inv-reveal-section text-center">
                  <span
                    className={`inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                  >
                    Galeri Momen
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                    Potret Kebahagiaan
                  </h2>
                </div>

                <div className="inv-gallery-grid mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {invitation.gallery.map((photo, idx) => (
                    <button
                      key={`${photo.url}-${idx}`}
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      className="inv-gallery-item group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Foto ${idx + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      {photo.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-left text-xs font-medium text-white">
                          {photo.caption}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Amplop Digital */}
          {invitation.giftAccounts.length > 0 && (
            <section className="px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-4xl text-center">
                <div className="inv-reveal-section">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                  >
                    <Gift className="h-3.5 w-3.5" />
                    Tanda Kasih
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                    Amplop Digital
                  </h2>
                  <p className={`mx-auto mt-3 max-w-xl text-sm sm:text-base ${theme.textMuted}`}>
                    Doa restu Anda merupakan karunia terindah. Apabila ingin
                    mengirimkan tanda kasih secara cashless, dapat melalui rekening
                    berikut:
                  </p>
                </div>

                <div className="inv-stagger-group mt-10 grid gap-5 sm:grid-cols-2">
                  {invitation.giftAccounts.map((acc, idx) => (
                    <div
                      key={`${acc.bank}-${idx}`}
                      className={`inv-stagger-item min-w-0 rounded-3xl border p-5 text-left shadow-sm sm:p-6 ${theme.cardBg}`}
                    >
                      <p className={`text-xs font-bold uppercase tracking-wider ${theme.accentText}`}>
                        {acc.bank}
                      </p>
                      <p className="mt-2 break-all text-xl font-extrabold tracking-wide sm:text-2xl">
                        {acc.accountNumber}
                      </p>
                      <p className={`mt-1 text-sm ${theme.textMuted}`}>
                        a.n. {acc.accountName}
                      </p>

                      <button
                        type="button"
                        onClick={() => copyAccountNumber(acc.accountNumber, idx)}
                        className={`mt-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${theme.borderClass}`}
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Nomor Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Nomor Rekening</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* RSVP & Ucapan */}
          <section className={`inv-reveal-section px-4 py-16 sm:py-24 ${theme.surfaceBg}`}>
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <span
                  className={`inline-block rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-widest ${theme.badgeClass}`}
                >
                  Buku Tamu &amp; RSVP
                </span>
                <h2 className="mt-3 font-editorial text-3xl font-bold sm:text-5xl">
                  Ucapan &amp; Doa Restu
                </h2>
              </div>

              <form
                onSubmit={handleRsvpSubmit}
                className={`mt-8 space-y-4 rounded-3xl border p-5 shadow-md sm:p-8 ${theme.cardBg}`}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
                      Nama Tamu
                    </label>
                    <input
                      type="text"
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      placeholder="Nama lengkap Anda"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-rose-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
                      Konfirmasi Kehadiran
                    </label>
                    <select
                      value={rsvpAttendance}
                      onChange={(e) =>
                        setRsvpAttendance(
                          e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
                        )
                      }
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-rose-500"
                    >
                      <option value="Hadir">InsyaAllah Hadir</option>
                      <option value="Ragu-ragu">Masih Ragu-ragu</option>
                      <option value="Tidak Hadir">Berhalangan Hadir</option>
                    </select>
                  </div>
                </div>

                {rsvpAttendance === "Hadir" && (
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
                      Jumlah Tamu
                    </label>
                    <select
                      value={rsvpCount}
                      onChange={(e) => setRsvpCount(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-rose-500"
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num} Orang
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
                    Ucapan &amp; Doa
                  </label>
                  <textarea
                    value={rsvpMessage}
                    onChange={(e) => setRsvpMessage(e.target.value)}
                    rows={3}
                    placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
                    className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-rose-500"
                  />
                </div>

                {rsvpNotice && (
                  <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-700">
                    {rsvpNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold shadow-md transition hover:opacity-95 ${theme.accentButton}`}
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Ucapan</span>
                </button>
              </form>

              <div className="inv-stagger-group mt-8 space-y-4">
                {rsvps.map((entry) => (
                  <div
                    key={entry.id}
                    className={`inv-stagger-item flex gap-3.5 rounded-2xl border p-5 shadow-sm ${theme.cardBg}`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${theme.accentBg}`}
                    >
                      {entry.guestName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{entry.guestName}</p>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            entry.attendance === "Hadir"
                              ? "bg-emerald-100 text-emerald-700"
                              : entry.attendance === "Ragu-ragu"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {entry.attendance}
                        </span>
                      </div>
                      <p className={`mt-1.5 break-words text-sm leading-relaxed ${theme.textMuted}`}>
                        {entry.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="inv-footer-section bg-slate-950 px-4 py-16 text-center text-slate-200">
            <h3 className="inv-footer-item font-script text-4xl text-rose-200">
              Terima Kasih
            </h3>
            <p className="inv-footer-item mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            </p>
            <div className="inv-footer-item inv-divider-line mx-auto my-6 h-px w-20 bg-white/20" />
            <p className="inv-footer-item font-editorial text-xl font-semibold text-white">
              {invitation.groomName} &amp; {invitation.brideName}
            </p>
          </footer>
        </main>
      )}

      {/* Floating Music Button */}
      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          title={isPlaying ? `Jeda: ${activeTrack.label}` : `Putar: ${activeTrack.label}`}
          aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
          className={`fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition hover:scale-105 ${theme.accentButton}`}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <div className="relative flex items-center justify-center">
              <Music className="h-4 w-4" />
              <Play className="ml-0.5 h-3 w-3" />
            </div>
          )}
        </button>
      )}

      {/* Gallery Lightbox */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Tutup foto"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.caption}
              className="max-h-[80vh] w-auto object-contain"
            />
            {lightboxPhoto.caption && (
              <p className="px-4 py-3 text-center text-sm text-white">
                {lightboxPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
