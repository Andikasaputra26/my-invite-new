"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Gift,
  Heart,
  Instagram,
  MapPin,
  MessageCircleHeart,
  Navigation,
  Send,
  X,
} from "lucide-react";
import {
  JavaFloralCornerGarland,
  JavaJogloDivider,
  JavaMegaMendungCorner,
  JavaOvalPortraitFrame,
  JavaPendopoTopFrame,
  JavaSepiaBgPattern,
  JavaWayangCornerOrnament,
} from "./JavaMaroonOrnaments";
import type { InvitationTemplateProps } from "./shared";

const BODY_SANS = '"Montserrat", "Plus Jakarta Sans", sans-serif';
const DISPLAY_SERIF = '"Playfair Display", "Cormorant Garamond", serif';
const DISPLAY_SCRIPT = '"Great Vibes", "MonteCarlo", cursive';

function getDayParts(dateStr: string) {
  const d = new Date(`${dateStr || "2027-06-20"}T00:00:00`);
  if (Number.isNaN(d.getTime())) {
    return { weekday: "Sabtu", day: "19", monthYear: "Desember 2026" };
  }
  return {
    weekday: d.toLocaleDateString("id-ID", { weekday: "long" }),
    day: String(d.getDate()).padStart(2, "0"),
    monthYear: `${d.toLocaleDateString("id-ID", { month: "long" })} ${d.getFullYear()}`,
  };
}

export default function TemplateFloralBotanical({
  invitation,
  guestName,
  displayGuest,
  opened,
  onOpenInvitation,
  countdown,
  googleMapsHref,
  copiedIdx,
  onCopyAccount,
  onOpenLightbox,
  rsvp,
}: InvitationTemplateProps) {
  const [openingCover, setOpeningCover] = useState(false);
  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);

  const handleOpenCover = () => {
    if (openingCover) return;
    setOpeningCover(true);
    setTimeout(() => {
      onOpenInvitation();
    }, 650);
  };

  const akadParts = getDayParts(invitation.akadDate);
  const resepsiParts = getDayParts(invitation.resepsiDate || invitation.akadDate);

  const gallery =
    invitation.gallery.length > 0
      ? invitation.gallery
      : [
          {
            url: invitation.heroPhoto || invitation.coverPhoto,
            caption: `${invitation.groomName} & ${invitation.brideName}`,
          },
        ];

  // Fill up to 9 square tiles cleanly for Our Moment (3x3) and 6 tiles for Our Memories
  const momentTiles = Array.from({ length: 9 }, (_, i) => gallery[i % gallery.length]);
  const memoryTiles = Array.from({ length: 6 }, (_, i) => gallery[(i + 1) % gallery.length]);
  const showcasePhotos = gallery.slice(0, 4);

  const spotlightLeft = gallery[0]?.url || invitation.coverPhoto;
  const spotlightRight = gallery[1]?.url || invitation.heroPhoto || invitation.coverPhoto;

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#BDABA6] text-[#51260A]"
      style={{ fontFamily: BODY_SANS }}
    >
      {/* COVER GATE (Java Maroon 3D matching focalgallery.webinvit.id) */}
      {!opened && (
        <section className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#BDABA6]">
          <div
            className={`relative mx-auto flex min-h-screen w-full max-w-[500px] items-center justify-center overflow-hidden p-5 shadow-[0_24px_80px_rgba(40,12,18,0.32)] transition-all duration-700 ease-in-out sm:min-h-[780px] sm:p-7 ${
              openingCover ? "scale-125 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <div className="pointer-events-none absolute inset-0">
              <JavaSepiaBgPattern />
            </div>

            {/* 3D Javanese Ornaments around cover frame */}
            <JavaPendopoTopFrame className="absolute left-1/2 top-0 z-20 w-72 -translate-x-1/2 sm:w-80" />
            <JavaFloralCornerGarland className="animate-java-wave-left absolute -left-3 -top-2 z-20 h-32 w-32 sm:h-36 sm:w-36" />
            <JavaFloralCornerGarland
              flip
              className="animate-java-wave-right absolute -right-3 -top-2 z-20 h-32 w-32 sm:h-36 sm:w-36"
            />
            <JavaWayangCornerOrnament className="animate-java-wave-left absolute -bottom-3 -left-3 z-20 h-36 w-36 sm:h-40 sm:w-40" />
            <JavaWayangCornerOrnament
              flip
              className="animate-java-wave-right absolute -bottom-3 -right-3 z-20 h-36 w-36 sm:h-40 sm:w-40"
            />

            {/* Cream Arched Textured Cover Card */}
            <div className="relative z-10 w-full rounded-[2.25rem] border-2 border-[#550B18]/40 bg-[#FAF1E4]/95 px-6 pb-10 pt-14 text-center shadow-[0_18px_45px_rgba(85,11,24,0.2)] animate-slideUp">
              <p
                className="text-2xl font-normal text-[#51260A] sm:text-3xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                The Wedding Of
              </p>

              {/* Oval Portrait in Cover */}
              <div className="mx-auto my-5 h-[212px] w-[178px] overflow-hidden rounded-full border-[3px] border-[#550B18] bg-[#E8DCD6] p-1 shadow-lg">
                <img
                  src={invitation.coverPhoto}
                  alt={`${invitation.groomName} & ${invitation.brideName}`}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              <h1
                className="text-3xl font-bold tracking-tight text-[#550B18] sm:text-[32px]"
                style={{ fontFamily: DISPLAY_SERIF }}
              >
                {invitation.groomName} &amp; {invitation.brideName}
              </h1>

              <div className="mt-5 space-y-1">
                <p className="text-xs font-medium uppercase tracking-widest text-[#51260A]/75">
                  Yang Terhormat
                </p>
                <p
                  className="text-base font-bold text-[#51260A]"
                  style={{ fontFamily: DISPLAY_SERIF }}
                >
                  {displayGuest}
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenCover}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#550B18] px-8 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(85,11,24,0.35)] transition hover:scale-105 hover:bg-[#6E1222]"
              >
                <span>Open Invitation</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* OPENED MOBILE-FIRST CENTERED 500PX SCROLL INVITATION */}
      {opened && (
        <main className="mx-auto w-full max-w-[500px] overflow-x-clip bg-[#F7EEE5] shadow-[0_24px_80px_rgba(40,12,18,0.28)]">
          {/* SLIDE 1: HERO & QUOTE / SURAH */}
          <section className="inv-hero-section relative flex min-h-[760px] flex-col items-center justify-center overflow-hidden px-6 pb-14 pt-16 text-center">
            <div className="pointer-events-none absolute inset-0">
              <JavaSepiaBgPattern />
            </div>
            <JavaMegaMendungCorner className="animate-java-wave-left absolute -left-2 top-0 z-10 h-24 w-36" />
            <JavaFloralCornerGarland
              flip
              className="animate-java-wave-right absolute -right-3 -top-2 z-10 h-28 w-28"
            />
            <JavaWayangCornerOrnament className="animate-java-wave-left absolute -bottom-3 -left-3 z-10 h-28 w-28" />
            <JavaWayangCornerOrnament
              flip
              className="animate-java-wave-right absolute -bottom-3 -right-3 z-10 h-28 w-28"
            />

            <div className="inv-hero-content relative z-10 w-full">
              <p
                className="inv-hero-item text-2xl text-[#51260A]"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                The Wedding Of
              </p>

              {/* Arched Silhouette / Spotlight Hero Portrait */}
              <div className="inv-hero-item relative mx-auto mt-4 h-72 w-56 overflow-hidden rounded-t-full border-[3px] border-[#550B18] bg-[#2D080F] shadow-xl sm:h-80 sm:w-64">
                <img
                  src={invitation.heroPhoto || invitation.coverPhoto}
                  alt={`${invitation.groomName} & ${invitation.brideName}`}
                  className="inv-hero-bg h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3F0812]/65 via-transparent to-[#AB7222]/15" />
              </div>

              {/* Cream Quote Card below photo */}
              <div className="inv-hero-item relative -mt-6 rounded-3xl border border-[#550B18]/25 bg-[#FAF1E4]/95 px-6 pb-8 pt-10 shadow-md">
                <h1
                  className="text-4xl font-normal text-[#550B18]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  {invitation.groomName} &amp; {invitation.brideName}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#51260A]">
                  &ldquo;{invitation.quoteText}&rdquo;
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#550B18]">
                  {invitation.quoteSource}
                </p>
                {guestName?.trim() && (
                  <p className="mt-4 inline-block rounded-full bg-[#550B18]/10 px-4 py-1 text-xs font-semibold text-[#550B18]">
                    Kepada Yth. {displayGuest}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* SLIDE 2: MEMPELAI (CREAM PILL ARCH CONTAINER) */}
          <section className="inv-reveal-section relative overflow-hidden px-5 py-12 text-center">
            <div className="pointer-events-none absolute inset-0">
              <JavaSepiaBgPattern />
            </div>

            <div className="relative z-10 rounded-[7rem] border-2 border-[#550B18]/35 bg-[#FAF3EB]/95 px-6 py-14 shadow-lg sm:rounded-[11rem] sm:px-8">
              <p
                className="text-3xl text-[#550B18]"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                {invitation.groomName} &amp; {invitation.brideName}
              </p>
              <h2 className="mt-2 text-base font-bold text-[#51260A]">
                Assalamualaikum Wr. Wb.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#51260A]/85 sm:text-sm">
                Dengan memohon Rahmat &amp; Ridho Allah SWT, kami bermaksud
                mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan
                putra-putri kami:
              </p>

              {/* Bride first matching Iis & Syaiful layout */}
              <div className="inv-couple-card mt-10 flex flex-col items-center">
                <JavaOvalPortraitFrame
                  src={invitation.bridePhoto}
                  alt={invitation.brideFullName}
                  className="h-[250px] w-[190px]"
                />
                <h3
                  className="mt-6 text-3xl text-[#550B18]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  {invitation.brideName}
                </h3>
                <p className="mt-1 text-base font-bold text-[#51260A]">
                  {invitation.brideFullName}
                </p>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#51260A]/80 sm:text-sm">
                  {invitation.brideParents}
                </p>
                {invitation.brideInstagram && (
                  <a
                    href={`https://instagram.com/${invitation.brideInstagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Mempelai Wanita"
                    className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#550B18] text-white transition hover:bg-[#6E1222]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>

              <p
                className="my-7 text-4xl font-bold text-[#550B18]"
                style={{ fontFamily: DISPLAY_SERIF }}
              >
                &amp;
              </p>

              {/* Groom */}
              <div className="inv-couple-card flex flex-col items-center">
                <JavaOvalPortraitFrame
                  src={invitation.groomPhoto}
                  alt={invitation.groomFullName}
                  className="h-[250px] w-[190px]"
                />
                <h3
                  className="mt-6 text-3xl text-[#550B18]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  {invitation.groomName}
                </h3>
                <p className="mt-1 text-base font-bold text-[#51260A]">
                  {invitation.groomFullName}
                </p>
                <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#51260A]/80 sm:text-sm">
                  {invitation.groomParents}
                </p>
                {invitation.groomInstagram && (
                  <a
                    href={`https://instagram.com/${invitation.groomInstagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Mempelai Pria"
                    className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#550B18] text-white transition hover:bg-[#6E1222]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* SLIDE 3: DEEP MAROON COUNTDOWN & EVENTS (SAVE THE DATE + AKAD + RESEPSI) */}
          <section className="inv-reveal-section relative overflow-hidden bg-gradient-to-b from-[#4B0814] via-[#550B18] to-[#3B0610] pb-14 text-center text-white">
            {/* Upper full-bleed couple spotlight image with smooth maroon fade */}
            <div className="relative h-64 w-full overflow-hidden">
              <img
                src={invitation.heroPhoto || invitation.coverPhoto}
                alt="Save The Date"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#550B18]/20 via-transparent to-[#4B0814]" />
            </div>

            <div className="relative z-10 -mt-6 px-6">
              <h2
                className="text-4xl font-normal text-white"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Save The Date
              </h2>

              {/* 4 Countdown Boxes */}
              <div className="inv-stagger-group mt-5 grid grid-cols-4 gap-2.5">
                {[
                  { label: "Hari", val: countdown.d },
                  { label: "Jam", val: countdown.h },
                  { label: "Menit", val: countdown.m },
                  { label: "Detik", val: countdown.s },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="inv-stagger-item rounded-xl border border-white/45 bg-[#550B18]/90 px-2 py-3 shadow-md"
                  >
                    <p className="text-2xl font-bold leading-none text-white">
                      {String(box.val).padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-white/90">
                      {box.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Joglo Line-Art Divider */}
              <JavaJogloDivider className="mt-8 w-60 opacity-95" />

              {/* Event Arch Card 1: Akad Nikah */}
              <div className="mt-6 rounded-t-[8rem] rounded-b-3xl border-2 border-[#AB7222]/55 bg-[#FAF1E4] px-6 pb-8 pt-10 text-[#51260A] shadow-xl">
                <h3
                  className="text-3xl font-normal text-[#51260A]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  Akad Nikah
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#550B18]">
                  {akadParts.weekday}
                </p>
                <p className="mt-1 text-[46px] font-bold leading-none text-[#550B18]">
                  {akadParts.day}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#51260A]">
                  {akadParts.monthYear}
                </p>
                <p className="mt-3 inline-block rounded-full bg-[#550B18]/10 px-4 py-1 text-xs font-semibold text-[#550B18]">
                  {invitation.akadTime}
                </p>

                <div className="mt-4 flex flex-col items-center gap-1 text-xs text-[#51260A]/85">
                  <MapPin className="h-4 w-4 text-[#550B18]" />
                  <p className="text-sm font-bold text-[#51260A]">
                    {invitation.akadVenue}
                  </p>
                  <p className="max-w-xs leading-relaxed">
                    {invitation.akadAddress}
                  </p>
                </div>
              </div>

              {/* Event Arch Card 2: Resepsi */}
              <div className="mt-6 rounded-t-[8rem] rounded-b-3xl border-2 border-[#AB7222]/55 bg-[#FAF1E4] px-6 pb-8 pt-10 text-[#51260A] shadow-xl">
                <h3
                  className="text-3xl font-normal text-[#51260A]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  Resepsi
                </h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#550B18]">
                  {resepsiParts.weekday}
                </p>
                <p className="mt-1 text-[46px] font-bold leading-none text-[#550B18]">
                  {resepsiParts.day}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#51260A]">
                  {resepsiParts.monthYear}
                </p>
                <p className="mt-3 inline-block rounded-full bg-[#550B18]/10 px-4 py-1 text-xs font-semibold text-[#550B18]">
                  {invitation.resepsiTime}
                </p>

                <div className="mt-4 flex flex-col items-center gap-1 text-xs text-[#51260A]/85">
                  <MapPin className="h-4 w-4 text-[#550B18]" />
                  <p className="text-sm font-bold text-[#51260A]">
                    {invitation.resepsiVenue}
                  </p>
                  <p className="max-w-xs leading-relaxed">
                    {invitation.resepsiAddress}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SLIDE 4: MAPS SECTION */}
          <section className="inv-reveal-section relative overflow-hidden bg-[#EFE5DC] px-6 py-14 text-center">
            <h2
              className="text-[42px] italic font-normal text-[#550B18]"
              style={{ fontFamily: DISPLAY_SERIF }}
            >
              Maps
            </h2>

            {/* Stylized dark-toned venue card with maroon double border */}
            <div className="mt-5 overflow-hidden rounded-2xl border-[3px] border-[#550B18] bg-white p-1.5 shadow-lg">
              <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#1A2937] via-[#213649] to-[#121D27] px-4 text-white">
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(#7BA4C7 1px, transparent 1px), linear-gradient(45deg, transparent 48%, rgba(123,164,199,0.22) 49%, rgba(123,164,199,0.22) 51%, transparent 52%)",
                    backgroundSize: "24px 24px, 60px 60px",
                  }}
                />
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#550B18] shadow-lg ring-4 ring-white/25">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <p className="relative z-10 mt-3 text-sm font-bold text-white">
                  {invitation.resepsiVenue || "Lokasi Acara"}
                </p>
                <p className="relative z-10 mt-1 max-w-xs text-xs text-white/75">
                  {invitation.resepsiAddress}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-base font-bold text-[#51260A]">
                {invitation.resepsiVenue}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#51260A]/80 sm:text-sm">
                {invitation.resepsiAddress}
              </p>

              <a
                href={googleMapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#550B18] px-7 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#6E1222]"
              >
                <Navigation className="h-4 w-4" />
                <span>Petunjuk Ke Lokasi</span>
              </a>
            </div>
          </section>

          {/* SLIDE 5: GALLERIES (OUR MOMENT + OUR MEMORIES + GALERI FOTO) */}
          <section className="inv-reveal-section relative overflow-hidden bg-[#F7EEE5] px-5 py-14 text-center">
            {/* 5A: Our Moment (Gold Script + 3x3 Grid) */}
            <h2
              className="text-[35px] font-normal text-[#AB7222]"
              style={{ fontFamily: DISPLAY_SCRIPT }}
            >
              Our Moment
            </h2>
            <div className="inv-stagger-group mt-4 grid grid-cols-3 gap-1.5">
              {momentTiles.map((item, idx) => (
                <button
                  key={`moment-${idx}`}
                  type="button"
                  onClick={() => onOpenLightbox(item)}
                  className="inv-gallery-item group relative aspect-square overflow-hidden rounded-md border border-[#550B18]/25 bg-[#EBDCD5]"
                >
                  <img
                    src={item.url}
                    alt={item.caption || `Moment ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </button>
              ))}
            </div>

            {/* 5B: Our Memories (Bold Sans + Sepia Mosaic) */}
            <h2 className="mt-12 text-[32px] font-bold text-[#51260A]">
              Our Memories
            </h2>
            <div className="inv-stagger-group mt-4 grid grid-cols-3 gap-1.5">
              {memoryTiles.map((item, idx) => (
                <button
                  key={`memory-${idx}`}
                  type="button"
                  onClick={() => onOpenLightbox(item)}
                  className="inv-gallery-item group relative aspect-square overflow-hidden rounded-md border border-[#51260A]/25 bg-[#EBDCD5]"
                >
                  <img
                    src={item.url}
                    alt={item.caption || `Memory ${idx + 1}`}
                    className="h-full w-full object-cover sepia-[0.14] transition duration-500 group-hover:scale-110 group-hover:sepia-0"
                  />
                </button>
              ))}
            </div>

            {/* 5C: Galeri Foto (Maroon Script + Stacked Wide Cards) */}
            <h2
              className="mt-12 text-[29px] font-normal text-[#550B18]"
              style={{ fontFamily: DISPLAY_SCRIPT }}
            >
              Galeri Foto
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {showcasePhotos.map((item, idx) => (
                <button
                  key={`showcase-${idx}`}
                  type="button"
                  onClick={() => onOpenLightbox(item)}
                  className={`group relative overflow-hidden rounded-xl border-2 border-[#550B18]/30 bg-white shadow-sm ${
                    idx === 0 || idx === 3 ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.caption || `Galeri ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* SLIDE 6: RSVP & WISHES (TILTED PHOTOS + MODAL + LIVE COMMENTS) */}
          <section className="inv-reveal-section relative overflow-hidden bg-[#EFE5DC] px-6 py-14 text-center">
            <div className="mx-auto flex max-w-xs items-center justify-center py-2">
              <div className="relative h-56 w-40 -rotate-3 overflow-hidden rounded-2xl border-2 border-[#550B18] bg-[#2D080F] shadow-xl">
                <img
                  src={spotlightLeft}
                  alt="RSVP Portrait Left"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative -ml-6 mt-8 h-56 w-40 rotate-3 overflow-hidden rounded-2xl border-2 border-[#550B18] bg-[#2D080F] shadow-xl">
                <img
                  src={spotlightRight}
                  alt="RSVP Portrait Right"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#51260A]">
              Kirim ucapan untuk mempelai dan konfirmasi kehadiran
            </p>

            <button
              type="button"
              onClick={() => setRsvpModalOpen(true)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#550B18] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#6E1222]"
            >
              <MessageCircleHeart className="h-4 w-4" />
              <span>Kirim Ucapan RSVP</span>
            </button>

            {/* Preview recent wishes on page so guests see warm greetings right away */}
            {rsvp.rsvps.length > 0 && (
              <div className="mt-8 space-y-2.5 text-left">
                {rsvp.rsvps.slice(0, 3).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 rounded-xl border border-[#F3F3F3] bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#550B18] text-sm font-bold text-white">
                      {entry.guestName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#131313]">
                          {entry.guestName}
                        </span>
                        <span className="rounded-md border border-[#BEE5EB] bg-[#D1ECF1] px-2 py-0.5 text-[11px] font-semibold text-[#0C5460]">
                          {entry.attendance}
                        </span>
                      </div>
                      <p className="mt-1 break-words text-xs leading-relaxed text-[#51260A]">
                        {entry.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* SLIDE 7: WEDDING GIFT (METALLIC ATM CARD MOCKUPS) */}
          {invitation.giftAccounts.length > 0 && (
            <section className="inv-reveal-section relative overflow-hidden bg-[#F7EEE5] px-6 py-14 text-center">
              <div className="inline-flex items-center gap-2 text-[#550B18]">
                <Gift className="h-5 w-5" />
                <h2
                  className="text-[32px] font-normal text-[#550B18]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  Wedding Gift
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#51260A]/85 sm:text-sm">
                Terima kasih telah menambah semangat kegembiraan pernikahan kami
                dengan kehadiran dan hadiah indah Anda.
              </p>

              <div className="mt-6 space-y-4">
                {invitation.giftAccounts.map((acc, idx) => (
                  <div
                    key={`${acc.bank}-${acc.accountNumber}`}
                    className="relative overflow-hidden rounded-2xl border border-[#8E939D]/40 bg-gradient-to-br from-[#F4F5F7] via-[#DCDFE5] to-[#B7BCC6] p-5 text-left text-[#333333] shadow-lg"
                  >
                    {/* Top row: Gold EMV chip & Bank Name */}
                    <div className="flex items-center justify-between">
                      <div className="h-8 w-11 rounded-md border border-[#A6863A]/60 bg-gradient-to-br from-[#F4D984] via-[#DFB753] to-[#B98C2B] p-1">
                        <div className="grid h-full w-full grid-cols-3 gap-0.5 opacity-60">
                          <span className="border border-[#785712]" />
                          <span className="border border-[#785712]" />
                          <span className="border border-[#785712]" />
                        </div>
                      </div>
                      <span className="font-mono text-sm font-extrabold uppercase tracking-wider text-[#550B18]">
                        {acc.bank}
                      </span>
                    </div>

                    <p className="mt-5 font-mono text-lg font-bold tracking-wider text-[#222222] sm:text-xl">
                      {acc.accountNumber}
                    </p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#444444]">
                      a.n. {acc.accountName}
                    </p>

                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onCopyAccount(acc.accountNumber, idx)}
                        className="inline-flex items-center gap-1.5 rounded bg-[#550B18] px-3.5 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-[#6E1222]"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Rekening</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SLIDE 8: CLOSING & FOOTER (DARK SILHOUETTE + COUPLE) */}
          <footer className="inv-footer-section relative overflow-hidden bg-[#29050B] px-6 py-16 text-center text-white">
            <img
              src={invitation.heroPhoto || invitation.coverPhoto}
              alt="Penutup"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#29050B]/85 via-[#3B0610]/85 to-[#200308]" />

            <div className="inv-footer-item relative z-10 space-y-4">
              <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila
                Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada
                kedua mempelai.
              </p>
              <p className="pt-2 text-xs font-semibold uppercase tracking-widest text-[#E8CFCB]">
                Hormat Kami Yang Mengundang
              </p>
              <div className="mx-auto inline-block rounded-full border border-[#AB7222]/50 bg-[#FAF1E4] px-6 py-2 shadow-lg">
                <p
                  className="text-2xl font-medium text-[#550B18]"
                  style={{ fontFamily: DISPLAY_SERIF }}
                >
                  {invitation.groomName} &amp; {invitation.brideName}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-center gap-1.5 pt-4 text-[11px] text-white/70">
                <span>Made With</span>
                <Heart className="h-3.5 w-3.5 fill-[#E8CFCB] text-[#E8CFCB]" />
                <span>{invitation.groomName} &amp; {invitation.brideName}</span>
              </div>
            </div>
          </footer>
        </main>
      )}

      {/* FOCAL GALLERY STYLE RSVP MODAL (#rsvpModal) */}
      {rsvpModalOpen && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setRsvpModalOpen(false)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-[500px] overflow-y-auto rounded-2xl bg-white p-6 text-left text-[#131313] shadow-2xl animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRsvpModalOpen(false)}
              aria-label="Tutup RSVP"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#550B18]/10 text-[#550B18] transition hover:bg-[#550B18] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3
              className="text-2xl font-bold text-[#550B18]"
              style={{ fontFamily: DISPLAY_SERIF }}
            >
              RSVP &amp; Ucapan
            </h3>
            <p className="mt-1 text-xs text-[#51260A]/75">
              Konfirmasi kehadiran dan kirim doa terbaik untuk kedua mempelai.
            </p>

            <form onSubmit={rsvp.onSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#51260A]">
                  Nama
                </label>
                <input
                  type="text"
                  value={rsvp.rsvpName}
                  onChange={(e) => rsvp.onNameChange(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  className="w-full rounded-lg border border-[#51260A]/25 bg-white px-3.5 py-2.5 text-sm text-[#131313] outline-none focus:border-[#550B18] focus:ring-2 focus:ring-[#550B18]/15"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#51260A]">
                    Kehadiran
                  </label>
                  <select
                    value={rsvp.rsvpAttendance}
                    onChange={(e) =>
                      rsvp.onAttendanceChange(
                        e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
                      )
                    }
                    className="w-full rounded-lg border border-[#51260A]/25 bg-white px-3 py-2.5 text-sm text-[#131313] outline-none focus:border-[#550B18]"
                  >
                    <option value="Hadir">Hadir</option>
                    <option value="Tidak Hadir">Tidak Hadir</option>
                    <option value="Ragu-ragu">Ragu-ragu</option>
                  </select>
                </div>

                {rsvp.rsvpAttendance === "Hadir" && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#51260A]">
                      Jumlah Tamu
                    </label>
                    <select
                      value={rsvp.rsvpCount}
                      onChange={(e) => rsvp.onCountChange(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#51260A]/25 bg-white px-3 py-2.5 text-sm text-[#131313] outline-none focus:border-[#550B18]"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} Orang
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#51260A]">
                  Komentar atau Ucapan
                </label>
                <textarea
                  rows={3}
                  value={rsvp.rsvpMessage}
                  onChange={(e) => rsvp.onMessageChange(e.target.value)}
                  placeholder="Tuliskan ucapan & doa restu..."
                  className="w-full resize-none rounded-lg border border-[#51260A]/25 bg-white px-3.5 py-2.5 text-sm text-[#131313] outline-none focus:border-[#550B18] focus:ring-2 focus:ring-[#550B18]/15"
                />
              </div>

              {rsvp.rsvpNotice && (
                <p className="rounded-lg bg-[#D1ECF1] px-3.5 py-2 text-xs font-semibold text-[#0C5460]">
                  {rsvp.rsvpNotice}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#550B18] px-6 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[#6E1222]"
              >
                <Send className="h-4 w-4" />
                <span>Kirim</span>
              </button>
            </form>

            {/* Comments list inside modal */}
            <div className="mt-6 space-y-3 border-t border-[#51260A]/15 pt-5">
              {rsvp.rsvps.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-start gap-3 rounded-xl border border-[#F3F3F3] bg-[#FAFAFA] p-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#550B18] text-sm font-bold text-white">
                    {entry.guestName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[#131313]">
                        {entry.guestName}
                      </span>
                      <span className="rounded border border-[#BEE5EB] bg-[#D1ECF1] px-2 py-0.5 text-[11px] font-semibold text-[#0C5460]">
                        {entry.attendance}
                      </span>
                    </div>
                    <p className="mt-1 break-words text-xs leading-relaxed text-[#51260A]">
                      {entry.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
