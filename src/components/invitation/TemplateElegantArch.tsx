"use client";

import { useState } from "react";
import {
  CalendarHeart,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gift,
  Instagram,
  Mail,
  MapPin,
  Wallet,
} from "lucide-react";
import {
  BotanicalBranchCorner,
  CanopyTentIllustration,
  MountainSilhouette,
  PineAndPalmCorner,
  SCALLOP_CREST_PATH,
  ScallopedCrestPortrait,
  ValleyWatercolorBackdrop,
} from "./ValleySageOrnaments";
import { formatIndoDate, type InvitationTemplateProps } from "./shared";

const DISPLAY_SERIF = '"Cormorant Garamond", Georgia, serif';
const BODY_SANS = '"Nunito Sans", "Plus Jakarta Sans", sans-serif';

const PASTEL_SWATCHES = [
  "#9CB29E", "#B5CBB9", "#CFE0D5", "#E5F6F3", "#C7D6C5",
  "#D9C7B8", "#E6D5C7", "#EFE2D6", "#DFC6BA", "#C9A99B",
  "#D4B3B8", "#E5C9CE", "#F2D7DC", "#B8A6A9", "#A8B8B5",
  "#CBD4C2", "#E2DFD0", "#D1C4B4", "#B8C4B8", "#E4ECE6",
];

function getCalendarParts(dateStr: string) {
  const d = new Date(`${dateStr || "2027-06-20"}T00:00:00`);
  if (Number.isNaN(d.getTime())) {
    return { weekday: "Saturday,", dayNum: "20", monthYear: "June 2027" };
  }
  const weekday = `${d.toLocaleDateString("en-US", { weekday: "long" })},`;
  const dayNum = String(d.getDate()).padStart(2, "0");
  const monthYear = `${d.toLocaleDateString("en-US", { month: "long" })} ${d.getFullYear()}`;
  return { weekday, dayNum, monthYear };
}

export default function TemplateElegantArch({
  invitation,
  guestName,
  displayGuest,
  opened,
  previewMode = false,
  onOpenInvitation,
  countdown,
  googleMapsHref,
  copiedIdx,
  onCopyAccount,
  onOpenLightbox,
  rsvp,
}: InvitationTemplateProps) {
  const [openingCover, setOpeningCover] = useState(false);
  const [gallerySlide, setGallerySlide] = useState(0);
  const [giftTab, setGiftTab] = useState<"angpao" | "accounts">("angpao");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpPhone, setRsvpPhone] = useState("");
  const [rsvpAddress, setRsvpAddress] = useState("");
  const [rsvpSentNotice, setRsvpSentNotice] = useState("");

  // 2-row horizontal peeking gallery slides (2 stacked photos per slide column, max 2 columns visible)
  const galleryPairs: { url: string; caption: string }[][] = [];
  for (let i = 0; i < invitation.gallery.length; i += 2) {
    galleryPairs.push(invitation.gallery.slice(i, i + 2));
  }

  const handleEnvelopeOpen = () => {
    if (openingCover) return;
    setOpeningCover(true);
    setTimeout(() => {
      onOpenInvitation();
    }, 550);
  };

  const handleRsvpSubmitOnly = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvp.rsvpName.trim()) {
      setRsvpSentNotice("Mohon isi nama Anda terlebih dahulu.");
      return;
    }
    setRsvpSentNotice(
      `Konfirmasi untuk ${rsvp.rsvpName} (${rsvp.rsvpAttendance}) tercatat.`
    );
    setTimeout(() => setRsvpSentNotice(""), 4000);
  };

  const scrollColumn = (
    <div
      className="relative min-h-screen w-full overflow-x-clip bg-[#E5F6F3] text-[#1E1F1E]"
      style={{ fontFamily: BODY_SANS }}
    >
      {/* SECTION 1: HERO (.header-section) */}
      <section className="inv-hero-section relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#E5F6F3] via-[#ECF7F4] to-[#E5F6F3] px-5 pb-10 pt-10 text-center">
        <BotanicalBranchCorner className="absolute -left-2 -top-2 h-32 w-32" />
        <BotanicalBranchCorner flip className="absolute -right-2 -top-2 h-32 w-32" />

        <div className="inv-hero-content relative z-10 my-auto flex flex-col items-center">
          {/* Scalloped Moroccan Crest Frame */}
          <div className="relative flex w-72 flex-col items-center justify-center px-6 py-12 sm:w-80 sm:py-14">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-md"
            >
              <path
                d={SCALLOP_CREST_PATH}
                fill="#E5F6F3"
                fillOpacity="0.88"
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />
            </svg>
            <MountainSilhouette className="pointer-events-none absolute bottom-3 left-2 right-2 h-24 opacity-45" />

            <div className="relative z-10 flex flex-col items-center">
              <h1
                className="inv-hero-item text-[42px] font-medium leading-[1.15] text-[#1E1F1E] sm:text-[46px]"
                style={{ fontFamily: DISPLAY_SERIF }}
              >
                {invitation.groomName}
                <span className="my-1 block text-[22px] sm:text-[26px]">&amp;</span>
                {invitation.brideName}
              </h1>

              <p className="inv-hero-item mt-4 text-[17px] font-normal text-[#1E1F1E]">
                Our Wedding Day
              </p>

              {guestName?.trim() && (
                <p className="inv-hero-item mt-3 rounded-full bg-white/75 px-3.5 py-1 text-xs text-[#4B5B40]">
                  Tamu: <strong>{guestName}</strong>
                </p>
              )}

              {/* Triple downward chevrons */}
              <div className="inv-hero-item mt-5 flex flex-col items-center -space-y-2 text-[#4B5B40]">
                <ChevronRight className="h-4 w-4 rotate-90 animate-bounce" />
                <ChevronRight className="h-4 w-4 rotate-90 opacity-75" />
                <ChevronRight className="h-4 w-4 rotate-90 opacity-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Valley Backdrop + Foreground Pines & Florals */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
          <ValleyWatercolorBackdrop className="h-48 sm:h-56" />
        </div>
        <PineAndPalmCorner className="absolute -bottom-2 -left-2 z-10 h-36 w-36" />
        <PineAndPalmCorner flip className="absolute -bottom-2 -right-2 z-10 h-36 w-36" />
      </section>

      {/* SECTION 2: COUNTDOWN & FEATURED CREST (.couple-section top) */}
      <section className="inv-reveal-section relative overflow-hidden bg-[#9CB29E] px-5 pb-14 pt-12 text-center text-white">
        <MountainSilhouette dark className="absolute bottom-0 left-0 right-0 h-44 opacity-70" />

        <div className="relative z-10 mx-auto max-w-sm">
          <div className="relative">
            <BotanicalBranchCorner className="absolute -left-5 -top-4 z-10 h-24 w-24" />
            <BotanicalBranchCorner flip className="absolute -right-5 -top-4 z-10 h-24 w-24" />
            <ScallopedCrestPortrait
              src={invitation.coverPhoto}
              alt={`${invitation.groomName} & ${invitation.brideName}`}
              uid="featured"
              className="h-72 w-60"
            />
          </div>

          {/* Borderless 4-Column Countdown */}
          <div className="inv-stagger-group mt-8 grid grid-cols-4 gap-2 text-white">
            {[
              { label: "Days", val: countdown.d },
              { label: "Hours", val: countdown.h },
              { label: "Mins", val: countdown.m },
              { label: "Secs", val: countdown.s },
            ].map((item) => (
              <div key={item.label} className="inv-stagger-item">
                <p
                  className="text-3xl font-medium leading-none sm:text-4xl"
                  style={{ fontFamily: DISPLAY_SERIF }}
                >
                  {String(item.val).padStart(2, "0")}
                </p>
                <p className="mt-1.5 text-sm font-semibold">{item.label}</p>
              </div>
            ))}
          </div>

          <a
            href="#viding-venue"
            className="mt-7 inline-flex items-center gap-2 rounded-[50px] bg-[#4B5B40] px-8 py-2.5 text-base font-medium text-white shadow transition hover:bg-[#3B4932]"
          >
            <CalendarHeart className="h-4 w-4" />
            <span>Save the Date</span>
          </a>
        </div>
      </section>

      {/* SECTION 3: BRIDE & GROOM (.couple-section) */}
      <section className="relative overflow-hidden bg-[#9CB29E] px-5 py-14 text-center text-white">
        <div className="inv-reveal-section relative z-10 mx-auto max-w-md">
          <h2
            className="text-[32px] font-medium sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            Bride &amp; Groom
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">
            Kami adalah sepasang manusia yang sedang berbahagia, memohon doa
            restu untuk menyatukan cinta kami dalam ikatan pernikahan suci.
          </p>
        </div>

        {/* Groom */}
        <div className="inv-couple-card relative z-10 mx-auto mt-10 max-w-sm">
          <div className="relative">
            <MountainSilhouette dark className="absolute bottom-2 left-0 right-0 h-28" />
            <ScallopedCrestPortrait
              src={invitation.groomPhoto}
              alt={invitation.groomFullName}
              uid="groom"
              className="relative z-10 h-72 w-60"
            />
          </div>
          <h3
            className="mt-5 text-[28px] font-medium text-white"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            {invitation.groomFullName}
          </h3>
          <p className="mt-2 text-sm text-white/90">{invitation.groomParents}</p>
          {invitation.groomInstagram && (
            <a
              href={`https://instagram.com/${invitation.groomInstagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Mempelai Pria"
              className="mx-auto mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#4B5B40] text-white transition hover:bg-[#3B4932]"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>

        <p
          className="my-8 text-4xl font-medium text-white"
          style={{ fontFamily: DISPLAY_SERIF }}
        >
          &amp;
        </p>

        {/* Bride */}
        <div className="inv-couple-card relative z-10 mx-auto max-w-sm">
          <div className="relative">
            <MountainSilhouette dark className="absolute bottom-2 left-0 right-0 h-28" />
            <ScallopedCrestPortrait
              src={invitation.bridePhoto}
              alt={invitation.brideFullName}
              uid="bride"
              className="relative z-10 h-72 w-60"
            />
          </div>
          <h3
            className="mt-5 text-[28px] font-medium text-white"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            {invitation.brideFullName}
          </h3>
          <p className="mt-2 text-sm text-white/90">{invitation.brideParents}</p>
          {invitation.brideInstagram && (
            <a
              href={`https://instagram.com/${invitation.brideInstagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Mempelai Wanita"
              className="mx-auto mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#4B5B40] text-white transition hover:bg-[#3B4932]"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>
      </section>

      {/* SECTION 4: LOVE STORY (.story-section — Pill Oval Photo) */}
      {(invitation.loveStory.length > 0 || invitation.quoteText) && (
        <section className="inv-reveal-section relative overflow-hidden bg-[#E5F6F3] px-6 py-14 text-center text-[#1E1F1E]">
          <MountainSilhouette className="absolute bottom-0 left-0 right-0 h-44 opacity-80" />

          <div className="relative z-10 mx-auto max-w-sm">
            <div className="relative mx-auto w-64">
              <BotanicalBranchCorner className="absolute -left-6 top-0 z-10 h-24 w-24" />
              <BotanicalBranchCorner flip className="absolute -right-6 top-0 z-10 h-24 w-24" />
              <div className="aspect-[4/5] overflow-hidden rounded-[300px] border-4 border-white shadow-lg">
                <img
                  src={invitation.heroPhoto || invitation.coverPhoto}
                  alt="Our Story"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {invitation.loveStory.length > 0 && (
              <>
                <h2
                  className="mt-8 text-[32px] font-medium sm:text-[38px]"
                  style={{ fontFamily: DISPLAY_SERIF }}
                >
                  Our Story
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#1E1F1E]/85 sm:text-base">
                  {invitation.loveStory.map((item, idx) => (
                    <p key={`${item.title}-${idx}`}>
                      <strong className="font-semibold text-[#4B5B40]">
                        {item.date} — {item.title}:
                      </strong>{" "}
                      {item.story}
                    </p>
                  ))}
                </div>
              </>
            )}

            {invitation.quoteText && (
              <div className="mt-6 border-t border-[#9CB29E]/50 pt-5">
                <blockquote className="text-sm italic leading-relaxed text-[#1E1F1E]/85">
                  &ldquo;{invitation.quoteText}&rdquo;
                </blockquote>
                {invitation.quoteSource && (
                  <p className="mt-2 text-xs font-semibold text-[#4B5B40]">
                    — {invitation.quoteSource}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 5: GALLERY (2-Row Horizontal Carousel) */}
      {invitation.gallery.length > 0 && (
        <section className="inv-reveal-section bg-[#E5F6F3] px-5 py-12 text-center">
          <div className="relative mx-auto max-w-md overflow-hidden">
            <div className="inv-gallery-grid grid grid-cols-2 gap-3">
              {(galleryPairs[gallerySlide] || invitation.gallery.slice(0, 2)).map(
                (photo, idx) => (
                  <button
                    key={`${photo.url}-${idx}`}
                    type="button"
                    onClick={() => onOpenLightbox(photo)}
                    className="inv-gallery-item group aspect-[4/5] overflow-hidden rounded-[20px] shadow-sm"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || `Foto ${idx + 1}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </button>
                )
              )}
            </div>

            {galleryPairs.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Sebelumnya"
                  onClick={() =>
                    setGallerySlide((s) => (s - 1 + galleryPairs.length) % galleryPairs.length)
                  }
                  className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4B5B40] shadow backdrop-blur"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Berikutnya"
                  onClick={() => setGallerySlide((s) => (s + 1) % galleryPairs.length)}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#4B5B40] shadow backdrop-blur"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          {galleryPairs.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              {galleryPairs.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setGallerySlide(idx)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    gallerySlide === idx ? "bg-[#4B5B40]" : "bg-[#9CB29E]"
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION 6: EVENTS, DRESS CODE & VENUE (.venue-section) */}
      <section
        id="viding-venue"
        className="relative overflow-hidden bg-[#9CB29E] px-5 py-14 text-center text-white"
      >
        <PineAndPalmCorner className="absolute -left-4 -top-4 h-28 w-28 opacity-75" />
        <PineAndPalmCorner flip className="absolute -right-4 -top-4 h-28 w-28 opacity-75" />

        <div className="inv-reveal-section relative z-10 mx-auto max-w-md">
          <h2
            className="text-[32px] font-medium sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            Lokasi
          </h2>
          <p className="mt-2 text-sm text-white/95">
            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda
            untuk hadir pada acara pernikahan kami:
          </p>
          <h5
            className="mt-3 text-xl font-bold text-white"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            {formatIndoDate(invitation.akadDate)}
          </h5>
        </div>

        <div className="inv-stagger-group relative z-10 mx-auto mt-10 max-w-md space-y-8">
          {[
            {
              title: "Acara Pernikahan",
              date: invitation.akadDate,
              time: invitation.akadTime,
              venue: invitation.akadVenue,
              address: invitation.akadAddress,
            },
            {
              title: "Resepsi",
              date: invitation.resepsiDate,
              time: invitation.resepsiTime,
              venue: invitation.resepsiVenue,
              address: invitation.resepsiAddress,
            },
          ].map((ev) => {
            const parts = getCalendarParts(ev.date);
            return (
              <div
                key={ev.title}
                className="inv-stagger-item overflow-hidden rounded-[20px] bg-[#E5F6F3] text-[#1E1F1E] shadow-lg"
              >
                {/* Top Half: Scenic Crest Banner with Tent */}
                <div className="relative overflow-hidden px-4 pb-8 pt-10">
                  <ValleyWatercolorBackdrop className="absolute inset-x-0 bottom-0 h-36 opacity-85" />
                  <CanopyTentIllustration className="absolute bottom-2 right-0 h-28 w-44 opacity-85" />
                  <PineAndPalmCorner className="absolute -bottom-2 -left-4 h-28 w-28" />

                  <div className="relative z-10 mx-auto max-w-[240px] px-4 py-6">
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <path
                        d={SCALLOP_CREST_PATH}
                        fill="#FFFFFF"
                        fillOpacity="0.82"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="relative z-10">
                      <h4
                        className="pb-2 text-[28px] font-medium leading-tight text-[#1E1F1E] sm:text-[32px]"
                        style={{ fontFamily: DISPLAY_SERIF }}
                      >
                        {ev.title}
                      </h4>
                      <p className="text-xs font-medium text-[#4B5B40]">
                        {parts.weekday}
                      </p>
                      <h5
                        className="my-1 text-[42px] font-medium leading-none underline decoration-1 underline-offset-4"
                        style={{ fontFamily: DISPLAY_SERIF }}
                      >
                        {parts.dayNum}
                      </h5>
                      <p className="mt-1 text-xs font-semibold text-[#1E1F1E]">
                        {parts.monthYear}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#4B5B40]">
                        {ev.time}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Half: Pastel 5x4 Dress Code Swatches & Venue */}
                <div className="relative px-6 pb-8 pt-6">
                  <MountainSilhouette className="absolute bottom-0 left-0 right-0 h-32 opacity-60" />
                  <div className="relative z-10">
                    <p className="text-xs italic text-[#4B5B40]">Dress Code :</p>
                    <p className="mt-1 text-xs text-[#1E1F1E]/85">
                      We kindly ask that you wear these colors to our special day
                    </p>
                    <div className="mx-auto my-3 grid max-w-[190px] grid-cols-5 gap-2">
                      {PASTEL_SWATCHES.map((hex) => (
                        <span
                          key={hex}
                          className="mx-auto h-6 w-6 rounded-full border border-white shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[#1E1F1E]/80">
                      Any kind of <strong className="font-bold">pastel</strong>
                    </p>

                    <div className="my-5 h-px bg-[#9CB29E]/40" />

                    <MapPin className="mx-auto mb-1.5 h-5 w-5 text-[#4B5B40]" />
                    <h4
                      className="text-2xl font-medium text-[#1E1F1E]"
                      style={{ fontFamily: DISPLAY_SERIF }}
                    >
                      {ev.venue}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#1E1F1E]/80">
                      {ev.address}
                    </p>

                    <a
                      href={googleMapsHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center justify-center rounded-[50px] bg-[#4B5B40] px-8 py-2.5 text-sm font-medium text-white shadow transition hover:bg-[#3B4932]"
                    >
                      Location
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: RSVP (.rsvp-section) */}
      <section className="inv-reveal-section relative overflow-hidden bg-[#E5F6F3] px-5 py-14 text-center">
        <MountainSilhouette className="absolute bottom-10 left-0 right-0 h-44 opacity-70" />
        <PineAndPalmCorner className="absolute bottom-0 left-0 h-32 w-28 opacity-80" />
        <PineAndPalmCorner flip className="absolute bottom-0 right-0 h-32 w-28 opacity-80" />

        <div className="relative z-10 mx-auto max-w-md">
          <h2
            className="text-[32px] font-medium sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            RSVP
          </h2>

          <form onSubmit={handleRsvpSubmitOnly} className="mt-6 space-y-3 text-left">
            <input
              id="viding-rsvp-name"
              name="rsvpName"
              aria-label="Name"
              type="text"
              value={rsvp.rsvpName}
              onChange={(e) => rsvp.onNameChange(e.target.value)}
              placeholder="Name"
              className="h-[46.8px] w-full rounded-[8px] border border-[#ced4da] bg-white/80 px-4 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
            />
            <input
              id="viding-rsvp-email"
              name="rsvpEmail"
              aria-label="Email"
              type="email"
              value={rsvpEmail}
              onChange={(e) => setRsvpEmail(e.target.value)}
              placeholder="Email (opsional)"
              className="h-[46.8px] w-full rounded-[8px] border border-[#ced4da] bg-white/80 px-4 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
            />
            <input
              id="viding-rsvp-phone"
              name="rsvpPhone"
              aria-label="Phone Number"
              type="tel"
              value={rsvpPhone}
              onChange={(e) => setRsvpPhone(e.target.value)}
              placeholder="Phone Number"
              className="h-[46.8px] w-full rounded-[8px] border border-[#ced4da] bg-white/80 px-4 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
            />
            <div className="relative">
              <select
                id="viding-rsvp-attendance"
                name="rsvpAttendance"
                aria-label="Attendance"
                value={rsvp.rsvpAttendance}
                onChange={(e) =>
                  rsvp.onAttendanceChange(
                    e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
                  )
                }
                className="h-[46.8px] w-full appearance-none rounded-[8px] border border-[#ced4da] bg-white/80 px-4 pr-10 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
              >
                <option value="Hadir">Attend</option>
                <option value="Ragu-ragu">Maybe</option>
                <option value="Tidak Hadir">Not Attend</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5B40]" />
            </div>
            {rsvp.rsvpAttendance === "Hadir" && (
              <div className="relative">
                <select
                  id="viding-rsvp-count"
                  name="rsvpCount"
                  aria-label="Number of Guests"
                  value={rsvp.rsvpCount}
                  onChange={(e) => rsvp.onCountChange(Number(e.target.value))}
                  className="h-[46.8px] w-full appearance-none rounded-[8px] border border-[#ced4da] bg-white/80 px-4 pr-10 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
                >
                  {[1, 2, 3, 4].map((num) => (
                    <option key={num} value={num}>
                      {num} Guest(s)
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5B40]" />
              </div>
            )}

            {rsvpSentNotice && (
              <p className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#4B5B40]">
                {rsvpSentNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[50px] bg-[#4B5B40] py-3 text-base font-medium text-white shadow transition hover:bg-[#3B4932]"
            >
              Send
            </button>
          </form>
        </div>
      </section>

      {/* SECTION 8: WEDDING WISHES & WISHES PREVIEW BAND (.wishes-section) */}
      <section className="inv-reveal-section bg-[#E5F6F3] pt-12 text-center">
        <div className="mx-auto max-w-md px-5">
          <h2
            className="text-[32px] font-medium sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            Wedding Wishes
          </h2>

          <form onSubmit={rsvp.onSubmit} className="mt-6 space-y-3 text-left">
            <div>
              <label
                htmlFor="viding-wishes-name"
                className="mb-1 block text-xs font-semibold text-[#4B5B40]"
              >
                Name
              </label>
              <input
                id="viding-wishes-name"
                name="wishesName"
                type="text"
                value={rsvp.rsvpName}
                onChange={(e) => rsvp.onNameChange(e.target.value)}
                placeholder="Your name"
                className="h-[46.8px] w-full rounded-[8px] border border-[#ced4da] bg-white/80 px-4 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
              />
            </div>

            <div>
              <label
                htmlFor="viding-wishes-address"
                className="mb-1 block text-xs font-semibold text-[#4B5B40]"
              >
                Address
              </label>
              <input
                id="viding-wishes-address"
                name="wishesAddress"
                type="text"
                value={rsvpAddress}
                onChange={(e) => setRsvpAddress(e.target.value)}
                placeholder="City / Address (optional)"
                className="h-[46.8px] w-full rounded-[8px] border border-[#ced4da] bg-white/80 px-4 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
              />
            </div>

            <div>
              <label
                htmlFor="viding-wishes-message"
                className="mb-1 block text-xs font-semibold text-[#4B5B40]"
              >
                Write your wishes
              </label>
              <textarea
                id="viding-wishes-message"
                name="wishesMessage"
                rows={3}
                maxLength={300}
                value={rsvp.rsvpMessage}
                onChange={(e) => rsvp.onMessageChange(e.target.value)}
                placeholder="Tulis doa dan ucapan terbaik..."
                className="w-full resize-none rounded-[8px] border border-[#ced4da] bg-white/80 px-4 py-3 text-sm text-[#1E1F1E] outline-none focus:border-[#4B5B40]"
              />
              <p className="mt-1 text-right text-[11px] text-[#4B5B40]">
                Characters left: {Math.max(0, 300 - rsvp.rsvpMessage.length)}
              </p>
            </div>

            {rsvp.rsvpNotice && (
              <p className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#4B5B40]">
                {rsvp.rsvpNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[50px] bg-[#4B5B40] py-3 text-base font-medium text-white shadow transition hover:bg-[#3B4932]"
            >
              Send
            </button>
          </form>
        </div>

        {/* Wishes Preview Strip over Watercolor Valley */}
        <div className="relative mt-10 overflow-hidden px-5 py-10">
          <ValleyWatercolorBackdrop className="absolute inset-0 h-full opacity-90" />
          <div className="relative z-10 mx-auto max-w-md space-y-3 text-left">
            {rsvp.rsvps.map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-3.5 rounded-2xl bg-white/85 p-4 shadow-sm backdrop-blur"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4B5B40] text-sm font-bold text-white">
                  {entry.guestName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#1E1F1E]">{entry.guestName}</p>
                    <span className="text-[11px] font-semibold text-[#4B5B40]">
                      {entry.attendance}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-sm text-[#1E1F1E]/85">
                    {entry.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: E-ANGPAO / DIGITAL GIFT (.egift-section) */}
      {invitation.giftAccounts.length > 0 && (
        <section className="inv-reveal-section bg-[#E5F6F3] px-5 py-12 text-center">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-[20px] bg-[#9CB29E] px-6 py-10 text-white shadow-md">
            <h2
              className="text-[32px] font-medium text-white sm:text-[38px]"
              style={{ fontFamily: DISPLAY_SERIF }}
            >
              E-Angpao
            </h2>

            {/* Segmented Tab Pill Switcher */}
            <div className="mx-auto mt-5 inline-flex rounded-[50px] bg-white/20 p-1">
              <button
                type="button"
                onClick={() => setGiftTab("angpao")}
                className={`inline-flex h-11 min-w-[130px] items-center justify-center gap-2 rounded-[50px] px-4 text-xs font-semibold transition-all duration-200 ${
                  giftTab === "angpao"
                    ? "bg-[#4B5B40] text-white shadow"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Wallet className="h-3.5 w-3.5" />
                <span>E-Angpao</span>
              </button>
              <button
                type="button"
                onClick={() => setGiftTab("accounts")}
                className={`inline-flex h-11 min-w-[130px] items-center justify-center gap-2 rounded-[50px] px-4 text-xs font-semibold transition-all duration-200 ${
                  giftTab === "accounts"
                    ? "bg-[#4B5B40] text-white shadow"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Gift className="h-3.5 w-3.5" />
                <span>Rekening Hadiah</span>
              </button>
            </div>

            {giftTab === "angpao" ? (
              <div className="mt-6 space-y-4">
                <p className="text-sm leading-relaxed text-white/95">
                  Doa restu Anda merupakan hadiah terbaik. Namun apabila ingin
                  mengirimkan tanda kasih secara digital, dapat melalui rekening
                  berikut.
                </p>
                <button
                  type="button"
                  onClick={() => setGiftTab("accounts")}
                  className="inline-flex items-center justify-center rounded-[50px] bg-[#4B5B40] px-8 py-2.5 text-sm font-medium text-white shadow transition hover:bg-[#3B4932]"
                >
                  Send Gift
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-3 text-left text-[#1E1F1E]">
                {invitation.giftAccounts.map((acc, idx) => (
                  <div
                    key={`${acc.bank}-${idx}`}
                    className="rounded-2xl bg-[#E5F6F3] p-4 shadow-sm"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#4B5B40]">
                      {acc.bank}
                    </p>
                    <p className="mt-1 break-all text-xl font-bold text-[#1E1F1E]">
                      {acc.accountNumber}
                    </p>
                    <p className="text-xs text-[#4B5B40]">a.n. {acc.accountName}</p>
                    <button
                      type="button"
                      onClick={() => onCopyAccount(acc.accountNumber, idx)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-[50px] bg-[#4B5B40] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#3B4932]"
                    >
                      {copiedIdx === idx ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 10: APOLOGY (.apology-section) */}
      <section className="inv-reveal-section relative overflow-hidden bg-[#E5F6F3] px-6 py-12 text-center">
        <MountainSilhouette className="absolute bottom-0 left-0 right-0 h-32 opacity-60" />
        <div className="relative z-10 mx-auto max-w-md">
          <h2
            className="text-[32px] font-medium sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            Apology
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1E1F1E]/85">
            Tanpa mengurangi rasa hormat, dikarenakan keterbatasan tempat dan
            waktu, kami memohon maaf apabila tidak dapat mengundang seluruh
            kerabat secara langsung. Terima kasih atas doa dan pengertian Anda.
          </p>
        </div>
      </section>

      {/* SECTION 11: THANK YOU (.thank-section) */}
      <section className="inv-footer-section relative overflow-hidden bg-[#E5F6F3] px-6 pb-20 pt-10 text-center">
        <div className="relative z-10 mx-auto max-w-sm">
          <ScallopedCrestPortrait
            src={invitation.heroPhoto || invitation.coverPhoto}
            alt="Thank You"
            uid="thankyou"
            className="h-64 w-52"
          />
          <h2
            className="inv-footer-item mt-6 text-[32px] font-medium text-[#1E1F1E] sm:text-[38px]"
            style={{ fontFamily: DISPLAY_SERIF }}
          >
            Thank You
          </h2>
          <p className="inv-footer-item mt-2 text-sm leading-relaxed text-[#1E1F1E]/85">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
          <ValleyWatercolorBackdrop className="h-44" />
        </div>
        <PineAndPalmCorner className="absolute -bottom-2 -left-2 z-10 h-32 w-32" />
        <PineAndPalmCorner flip className="absolute -bottom-2 -right-2 z-10 h-32 w-32" />
      </section>

      {/* FOOTER INSIDE MOBILE / PREVIEW */}
      <footer
        className={`relative z-20 bg-[#4B5B40] px-4 pb-16 pt-4 text-center text-xs text-white sm:pb-6 ${
          previewMode ? "lg:pb-6" : "lg:hidden"
        }`}
      >
        Copyright © 2026 {invitation.groomName} &amp; {invitation.brideName}. This
        invitation saves paper and reduces our carbon footprint.
      </footer>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#E5F6F3] text-[#1E1F1E]" style={{ fontFamily: BODY_SANS }}>
      {/* COVER GATE (.cover-section) */}
      {!opened && (
        <section
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#E5F6F3] p-4 transition-all duration-700 ${
            openingCover ? "-translate-y-8 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <ValleyWatercolorBackdrop className="absolute inset-x-0 bottom-0 h-80 opacity-90" />
          <BotanicalBranchCorner className="absolute left-0 top-0 h-40 w-40 sm:h-52 sm:w-52" />
          <BotanicalBranchCorner flip className="absolute right-0 top-0 h-40 w-40 sm:h-52 sm:w-52" />
          <PineAndPalmCorner className="absolute bottom-0 left-0 h-44 w-44 sm:h-56 sm:w-56" />
          <PineAndPalmCorner flip className="absolute bottom-0 right-0 h-44 w-44 sm:h-56 sm:w-56" />

          <div className="relative z-10 mt-16 w-full max-w-md overflow-hidden rounded-[20px] border border-white/60 bg-[#E5F6F3]/85 px-6 py-10 text-center shadow-2xl backdrop-blur-md animate-slideUp sm:px-10">
            <MountainSilhouette className="absolute inset-x-0 bottom-0 h-40 opacity-40" />
            <div className="relative z-10">
              <p className="text-sm text-[#1E1F1E] sm:text-base">
                We invite you to The Wedding of
              </p>
              <h1
                className="mt-2 text-[40px] font-medium leading-[1.2] text-[#1E1F1E] sm:text-[46px]"
                style={{ fontFamily: DISPLAY_SERIF }}
              >
                {invitation.groomName}{" "}
                <span className="text-[22px] sm:text-[26px]">&amp;</span>{" "}
                {invitation.brideName}
              </h1>

              {guestName?.trim() && (
                <p className="mt-3 text-xs text-[#4B5B40]">
                  Kepada Yth. <strong>{displayGuest}</strong>
                </p>
              )}

              <button
                type="button"
                onClick={handleEnvelopeOpen}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-[50px] bg-[#4B5B40] px-8 py-2.5 text-base font-medium text-white shadow-lg transition hover:bg-[#3B4932]"
              >
                <Mail className="h-4 w-4" />
                <span>Open the Invitation</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* OPENED: DESKTOP 61% / 39% SPLIT-SCREEN + FULL FOOTER */}
      {opened && (
        <div className="relative">
          {!previewMode && (
            <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-[61%]">
              <img
                src={invitation.heroPhoto || invitation.coverPhoto}
                alt={`${invitation.groomName} & ${invitation.brideName}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <BotanicalBranchCorner className="absolute left-0 top-0 h-44 w-44 opacity-70" />
              <BotanicalBranchCorner flip className="absolute right-0 top-0 h-44 w-44 opacity-70" />
              <PineAndPalmCorner className="absolute bottom-2 left-0 h-44 w-44 opacity-80" />
              <PineAndPalmCorner flip className="absolute bottom-2 right-0 h-44 w-44 opacity-80" />

              <div className="relative z-10 flex h-full items-center justify-center px-8 text-center">
                <h2
                  className="text-5xl font-medium text-white drop-shadow-lg xl:text-6xl"
                  style={{ fontFamily: DISPLAY_SERIF }}
                >
                  {invitation.groomName}{" "}
                  <span className="text-3xl">&amp;</span> {invitation.brideName}
                </h2>
              </div>
            </aside>
          )}

          <div
            className={
              previewMode
                ? "w-full"
                : "w-full lg:ml-auto lg:w-[39%]"
            }
          >
            {scrollColumn}
          </div>

          {!previewMode && (
            <footer className="relative z-20 hidden bg-[#4B5B40] py-4 text-center text-xs text-white lg:block">
              Copyright © 2026 {invitation.groomName} &amp; {invitation.brideName}.
              This invitation saves paper and reduces our carbon footprint.
            </footer>
          )}
        </div>
      )}
    </div>
  );
}
