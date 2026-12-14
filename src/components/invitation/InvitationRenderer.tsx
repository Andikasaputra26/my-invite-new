"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Music, Pause, Play, X } from "lucide-react";
import { getPackagePermissions, MUSIC_TRACKS, THEME_STYLES } from "@/lib/constants";
import { addRsvpEntry, getRsvpEntries } from "@/lib/localStore";
import type { InvitationConfig, RsvpEntry, ThemeKey } from "@/lib/types";
import TemplateModernLettra from "./TemplateModernLettra";
import TemplateElegantArch from "./TemplateElegantArch";
import TemplateFloralBotanical from "./TemplateFloralBotanical";
import TemplateClassicRoyal from "./TemplateClassicRoyal";
import TemplateChateauGarden from "./TemplateChateauGarden";
import Invitation3DBackdrop from "./Invitation3DBackdrop";
import type { InvitationTemplateProps } from "./shared";

interface InvitationRendererProps {
  invitation: InvitationConfig;
  guestName?: string;
  previewMode?: boolean;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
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
    case "garden":
      return {
        ease: "power2.out",
        popEase: "power3.out",
        duration: 0.85,
        yOffset: 24,
        parallaxY: 12,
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

  const mainRef = useRef<HTMLDivElement | null>(null);
  const [opened, setOpened] = useState(previewMode);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    url: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    if (!opened || !mainRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const scroller = scrollContainerRef?.current || undefined;
    const motion = getThemeMotionProfile(invitation.themeKey);

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: motion.ease } });
      if (mainRef.current?.querySelector(".inv-hero-bg")) {
        heroTl.fromTo(
          ".inv-hero-bg",
          { scale: 1.12, opacity: 0.7 },
          { scale: 1, opacity: 1, duration: 1.2 }
        );
      }
      if (mainRef.current?.querySelector(".inv-hero-item")) {
        heroTl.fromTo(
          ".inv-hero-item",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          heroTl.duration() > 0 ? "-=0.8" : "0"
        );
      }

      if (mainRef.current?.querySelector(".inv-hero-bg")) {
        gsap.to(".inv-hero-bg", {
          yPercent: motion.parallaxY,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".inv-hero-section",
            scroller,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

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
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".inv-couple-card").forEach((card, idx) => {
        const photo = card.querySelector(".inv-couple-photo");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            scroller,
            start: "top 95%",
            once: true,
          },
        });

        tl.fromTo(
          card,
          { opacity: 0, y: 36, scale: 0.96 },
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
            { scale: 1.14 },
            { scale: 1, duration: 0.95, ease: motion.ease },
            "-=0.55"
          );
        }
      });

      gsap.utils.toArray<HTMLElement>(".inv-stagger-group").forEach((group) => {
        const children = group.querySelectorAll(".inv-stagger-item");
        if (children.length === 0) return;
        gsap.fromTo(
          children,
          { opacity: 0, y: 24, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: motion.popEase,
            scrollTrigger: {
              trigger: group,
              scroller,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".inv-story-card").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: motion.ease,
            scrollTrigger: {
              trigger: item,
              scroller,
              start: "top 95%",
              once: true,
            },
          }
        );
      });

      const galleryWrap = mainRef.current?.querySelector(".inv-gallery-grid");
      if (galleryWrap) {
        const photos = galleryWrap.querySelectorAll(".inv-gallery-item");
        if (photos.length > 0) {
          gsap.fromTo(
            photos,
            { opacity: 0, y: 28, scale: 0.93 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              stagger: { amount: 0.4, from: "start" },
              ease: motion.popEase,
              scrollTrigger: {
                trigger: galleryWrap,
                scroller,
                start: "top 95%",
                once: true,
              },
            }
          );
        }
      }

      const footerEl = mainRef.current?.querySelector(".inv-footer-section");
      if (footerEl) {
        gsap.fromTo(
          footerEl.querySelectorAll(".inv-footer-item"),
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: motion.ease,
            scrollTrigger: {
              trigger: footerEl,
              scroller,
              start: "top 96%",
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

  const perms = getPackagePermissions(invitation.packageTier);
  const isDemoPreview = invitation.ownerId === "demo-preview";
  const canShowMusic = isDemoPreview || perms.allowMusic;

  const scopedInvitation = useMemo<InvitationConfig>(
    () => ({
      ...invitation,
      loveStory:
        isDemoPreview || perms.allowLoveStory ? invitation.loveStory : [],
      giftAccounts:
        isDemoPreview || perms.allowDigitalGift ? invitation.giftAccounts : [],
    }),
    [invitation, isDemoPreview, perms.allowDigitalGift, perms.allowLoveStory]
  );

  const activeTrack =
    MUSIC_TRACKS.find((t) => t.id === invitation.musicTrack) || MUSIC_TRACKS[0];

  const handleOpenInvitation = () => {
    setOpened(true);
    if (canShowMusic && invitation.musicAutoplay && audioRef.current) {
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

  const templateProps: InvitationTemplateProps = {
    invitation: scopedInvitation,
    guestName,
    displayGuest,
    opened,
    previewMode,
    onOpenInvitation: handleOpenInvitation,
    countdown,
    googleMapsHref,
    copiedIdx,
    onCopyAccount: copyAccountNumber,
    onOpenLightbox: setLightboxPhoto,
    rsvp: {
      rsvps,
      rsvpName,
      onNameChange: setRsvpName,
      rsvpAttendance,
      onAttendanceChange: setRsvpAttendance,
      rsvpCount,
      onCountChange: setRsvpCount,
      rsvpMessage,
      onMessageChange: setRsvpMessage,
      rsvpNotice,
      onSubmit: handleRsvpSubmit,
    },
  };

  const renderTemplate = () => {
    switch (invitation.themeKey) {
      case "modern":
        return <TemplateModernLettra {...templateProps} />;
      case "floral":
        return <TemplateFloralBotanical {...templateProps} />;
      case "classic":
        return <TemplateClassicRoyal {...templateProps} />;
      case "garden":
        return <TemplateChateauGarden {...templateProps} />;
      case "elegant":
      default:
        return <TemplateElegantArch {...templateProps} />;
    }
  };

  return (
    <div ref={mainRef} className={`relative min-h-screen w-full overflow-x-clip ${theme.pageBg}`}>
      <audio ref={audioRef} loop src={activeTrack.src} preload="none" />

      {opened && (
        <Invitation3DBackdrop
          themeKey={invitation.themeKey}
          scrollContainerRef={scrollContainerRef}
        />
      )}

      <div className="relative z-10">{renderTemplate()}</div>

      {/* Floating Music Button */}
      {opened && canShowMusic && (
        <div
          className={
            previewMode
              ? "pointer-events-none sticky bottom-4 z-40 -mt-16 flex justify-end px-4 pb-4"
              : "pointer-events-none fixed bottom-5 right-5 z-40"
          }
        >
          <button
            type="button"
            onClick={toggleMusic}
            title={isPlaying ? `Jeda: ${activeTrack.label}` : `Putar: ${activeTrack.label}`}
            aria-label={isPlaying ? "Jeda musik latar" : "Putar musik latar"}
            className={`pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition hover:scale-105 ${theme.accentButton}`}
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
        </div>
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
