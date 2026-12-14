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
  Video,
  Wallet,
} from "lucide-react";
import {
  BotanicalRoseLilyCluster,
  OvalCurtainPortrait,
  ToileDrapedCurtain,
  ToileForestBackdrop,
  ToileSwagValence,
  ToileVerticalCurtain,
} from "./ToileCurtainOrnaments";
import { formatIndoDate, type InvitationTemplateProps } from "./shared";

const DISPLAY_SCRIPT = '"MonteCarlo", "Great Vibes", cursive';
const BODY_SANS = '"Nunito Sans", "Plus Jakarta Sans", sans-serif';

const PASTEL_SWATCHES = [
  "#A9B8AC", "#767A6E", "#BD9A8E", "#A78A7A", "#8B6E5B",
  "#9BA68A", "#9E9B8E", "#B69D85", "#9B7B5E", "#A78C6F",
  "#7B8D92", "#9EAFA4", "#8D5F3D", "#C89B75", "#B58E76",
  "#BCC0B8", "#9D9C94", "#B5A799", "#C5AF9C", "#D5C5B4",
];

function getEventParts(dateStr: string) {
  const d = new Date(`${dateStr || "2027-06-20"}T00:00:00`);
  if (Number.isNaN(d.getTime())) {
    return { weekday: "Saturday", dayNum: "20", monthYear: "June 2027" };
  }
  return {
    weekday: d.toLocaleDateString("en-US", { weekday: "long" }),
    dayNum: String(d.getDate()).padStart(2, "0"),
    monthYear: `${d.toLocaleDateString("en-US", { month: "long" })} ${d.getFullYear()}`,
  };
}

export default function TemplateModernLettra({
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
  const [galleryOffset, setGalleryOffset] = useState(0);
  const [giftTab, setGiftTab] = useState<"angpao" | "accounts">("angpao");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpPhone, setRsvpPhone] = useState("");
  const [rsvpAddress, setRsvpAddress] = useState("");
  const [rsvpSentNotice, setRsvpSentNotice] = useState("");

  const handleOpenCover = () => {
    if (openingCover) return;
    setOpeningCover(true);
    setTimeout(() => {
      onOpenInvitation();
    }, 650);
  };

  const handleRsvpConfirm = (e: React.FormEvent) => {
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

  const galleryItems = invitation.gallery;
  const rotatedGallery =
    galleryItems.length > 0
      ? galleryItems.map(
          (_, idx) => galleryItems[(idx + galleryOffset) % galleryItems.length]
        )
      : [];

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#DAE3E9] text-[#1E1F1E]"
      style={{ fontFamily: BODY_SANS }}
    >
      {/* COVER GATE (.cover-section matching viding.co/theme/preview/159) */}
      {!opened && (
        <section
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#DAE3E9] p-4 transition-all duration-700 ${
            openingCover ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div
            className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
              openingCover ? "scale-105 opacity-0" : "opacity-90"
            }`}
          >
            <ToileForestBackdrop className="animate-toile-drift" />
          </div>

          {/* Left Curtain Group (curtain-2 vertical full height + curtain-1 top corner swag) */}
          <div
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 transition-all duration-700 ease-in-out ${
              openingCover ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            <div className="h-full animate-curtain-left">
              <ToileVerticalCurtain className="h-full w-24 sm:w-36 md:w-44" />
            </div>
            <div className="animate-valence-left absolute left-14 top-0 sm:left-24 md:left-28">
              <ToileSwagValence className="w-36 sm:w-52 md:w-64" />
            </div>
          </div>

          {/* Right Curtain Group (mirrored vertical full height + top-right corner swag) */}
          <div
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 transition-all duration-700 ease-in-out ${
              openingCover ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            <div className="h-full animate-curtain-right">
              <ToileVerticalCurtain flip className="h-full w-24 sm:w-36 md:w-44" />
            </div>
            <div className="animate-valence-right absolute right-14 top-0 sm:right-24 md:right-28">
              <ToileSwagValence flip className="w-36 sm:w-52 md:w-64" />
            </div>
          </div>

          {/* Subtle Foreground Swaying Floral Clusters (matching Viding lambai botanicals) */}
          <div
            className={`pointer-events-none absolute -bottom-3 -left-5 z-10 transition-all duration-700 ${
              openingCover ? "-translate-x-10 translate-y-6 opacity-0" : "opacity-90"
            }`}
          >
            <BotanicalRoseLilyCluster className="animate-lambai h-36 w-44 sm:h-48 sm:w-56" />
          </div>
          <div
            className={`pointer-events-none absolute -bottom-3 -right-5 z-10 transition-all duration-700 ${
              openingCover ? "translate-x-10 translate-y-6 opacity-0" : "opacity-90"
            }`}
          >
            <BotanicalRoseLilyCluster flip className="animate-lambai-counter h-36 w-44 sm:h-48 sm:w-56" />
          </div>

          <div
            className={`relative z-20 mx-auto max-w-md px-4 text-center transition-all duration-500 ${
              openingCover ? "-translate-y-4 scale-95 opacity-0" : "opacity-100"
            }`}
          >
            <p
              className="animate-cover-reveal text-sm text-[#1E1F1E] sm:text-base"
              style={{ animationDelay: "80ms" }}
            >
              We invite you to The Wedding of
            </p>
            <h1
              className="animate-cover-reveal mt-2 text-5xl font-normal leading-tight text-[#1E1F1E] sm:text-6xl"
              style={{ fontFamily: DISPLAY_SCRIPT, animationDelay: "220ms" }}
            >
              {invitation.groomName}{" "}
              <span className="mx-1 text-3xl sm:text-4xl">&amp;</span>{" "}
              {invitation.brideName}
            </h1>

            {guestName?.trim() && (
              <div
                className="animate-cover-reveal mx-auto mt-4 inline-block rounded-full bg-white/75 px-5 py-1.5 text-xs text-[#1E1F1E] shadow-sm backdrop-blur-sm"
                style={{ animationDelay: "340ms" }}
              >
                Kepada Yth. <strong className="text-[#548396]">{displayGuest}</strong>
              </div>
            )}

            <div
              className="animate-cover-reveal mt-7"
              style={{ animationDelay: "460ms" }}
            >
              <button
                type="button"
                onClick={handleOpenCover}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#548396] px-8 py-2.5 text-sm font-medium text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-[#436C7D]"
              >
                <span>Open the Invitation</span>
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* OPENED INVITATION CONTENT */}
      {opened && (
        <main className="relative">
          {/* SECTION 1: HERO (.header-section) */}
          <section className="inv-hero-section relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#DAE3E9] px-5 py-20 text-center">
            <div className="pointer-events-none absolute inset-0 opacity-90">
              <ToileForestBackdrop className="animate-toile-drift" />
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 animate-hero-curtain-left">
              <div className="h-full animate-curtain-left">
                <ToileVerticalCurtain className="h-full w-24 sm:w-36 md:w-44" />
              </div>
              <div className="animate-valence-left absolute left-14 top-0 sm:left-24 md:left-28">
                <ToileSwagValence className="w-36 sm:w-52 md:w-64" />
              </div>
            </div>

            <div className="pointer-events-none absolute inset-y-0 right-0 animate-hero-curtain-right">
              <div className="h-full animate-curtain-right">
                <ToileVerticalCurtain flip className="h-full w-24 sm:w-36 md:w-44" />
              </div>
              <div className="animate-valence-right absolute right-14 top-0 sm:right-24 md:right-28">
                <ToileSwagValence flip className="w-36 sm:w-52 md:w-64" />
              </div>
            </div>

            <BotanicalRoseLilyCluster className="animate-lambai absolute -bottom-2 -left-4 z-10 h-44 w-52 sm:h-56 sm:w-64" />
            <BotanicalRoseLilyCluster flip className="animate-lambai-counter absolute -bottom-2 -right-4 z-10 h-44 w-52 sm:h-56 sm:w-64" />

            <div className="inv-hero-content relative z-10 mx-auto max-w-md animate-hero-zoom-out">
              <h1
                className="inv-hero-item text-6xl font-normal leading-[1.08] text-[#1E1F1E] sm:text-7xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                {invitation.groomName}
                <span className="my-1 block text-4xl sm:text-5xl">&amp;</span>
                {invitation.brideName}
              </h1>
              <p className="inv-hero-item mt-4 text-base text-[#1E1F1E] sm:text-lg">
                Our Wedding Day
              </p>
              {guestName?.trim() && (
                <p className="inv-hero-item mt-3 inline-block rounded-full bg-white/75 px-4 py-1 text-xs font-medium text-[#548396]">
                  Tamu: {displayGuest}
                </p>
              )}
            </div>
          </section>

          {/* SECTION 2: FEATURED CREST + BRIDE & GROOM INTRO + PROFILES */}
          <section className="relative overflow-hidden bg-[#DAE3E9] px-4 pb-16 pt-12 text-center">
            <ToileDrapedCurtain className="absolute left-0 top-0 h-96 w-28 opacity-85 sm:w-48" />
            <ToileDrapedCurtain flip className="absolute right-0 top-0 h-96 w-28 opacity-85 sm:w-48" />

            {/* Circular Featured Photo overlapping white intro card */}
            <div className="inv-reveal-section relative z-10 mx-auto max-w-md">
              <div className="relative z-10 mx-auto h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-xl sm:h-72 sm:w-72">
                <img
                  src={invitation.heroPhoto || invitation.coverPhoto}
                  alt={`${invitation.groomName} & ${invitation.brideName}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="-mt-20 rounded-xl bg-white px-6 pb-10 pt-24 shadow-md sm:px-8">
                <h2
                  className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  Bride &amp; Groom
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                  Kami adalah sepasang manusia yang sedang berbahagia. Kami
                  mengundang Bapak/Ibu/Saudara sekalian untuk menghadiri hari
                  bahagia kami. Ini adalah kami
                </p>
              </div>
            </div>

            {/* Dual Oval Curtain Portrait Cards */}
            <div
              className={`relative z-10 mx-auto mt-14 max-w-4xl items-center gap-8 ${
                previewMode ? "grid grid-cols-1" : "grid md:grid-cols-[1fr_auto_1fr]"
              }`}
            >
              {/* Groom */}
              <div className="inv-couple-card flex flex-col items-center">
                <OvalCurtainPortrait
                  src={invitation.groomPhoto}
                  alt={invitation.groomFullName}
                  className="h-80 w-64 sm:h-96 sm:w-72"
                />
                <h3
                  className="mt-6 text-4xl font-normal text-[#1E1F1E]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  {invitation.groomFullName}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#1E1F1E]/80 sm:text-sm">
                  {invitation.groomParents}
                </p>
                {invitation.groomInstagram && (
                  <a
                    href={`https://instagram.com/${invitation.groomInstagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Mempelai Pria"
                    className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#548396] text-white shadow transition hover:bg-[#436C7D]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>

              <div
                className="text-4xl text-[#1E1F1E]"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                &amp;
              </div>

              {/* Bride */}
              <div className="inv-couple-card flex flex-col items-center">
                <OvalCurtainPortrait
                  src={invitation.bridePhoto}
                  alt={invitation.brideFullName}
                  className="h-80 w-64 sm:h-96 sm:w-72"
                />
                <h3
                  className="mt-6 text-4xl font-normal text-[#1E1F1E]"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  {invitation.brideFullName}
                </h3>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#1E1F1E]/80 sm:text-sm">
                  {invitation.brideParents}
                </p>
                {invitation.brideInstagram && (
                  <a
                    href={`https://instagram.com/${invitation.brideInstagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Mempelai Wanita"
                    className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#548396] text-white shadow transition hover:bg-[#436C7D]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 3: OVAL DRAPED COUNTDOWN */}
          <section className="inv-reveal-section bg-[#DAE3E9] px-4 py-12 text-center">
            <div className="relative mx-auto flex max-w-[330px] flex-col items-center justify-center overflow-hidden rounded-full border-4 border-white/85 bg-[#E3ECF1] px-6 py-16 shadow-xl sm:max-w-[380px]">
              <div className="pointer-events-none absolute inset-0 opacity-85">
                <ToileForestBackdrop />
              </div>
              <ToileDrapedCurtain className="absolute -left-2 top-0 h-60 w-28" />
              <ToileDrapedCurtain flip className="absolute -right-2 top-0 h-60 w-28" />
              <BotanicalRoseLilyCluster className="absolute -bottom-3 -left-4 z-10 h-32 w-36" />
              <BotanicalRoseLilyCluster flip className="absolute -bottom-3 -right-4 z-10 h-32 w-36" />

              <div className="inv-stagger-group relative z-10 space-y-4">
                {[
                  { label: "Days", value: countdown.d },
                  { label: "Hours", value: countdown.h },
                  { label: "Mins", value: countdown.m },
                  { label: "Secs", value: countdown.s },
                ].map((item) => (
                  <div key={item.label} className="inv-stagger-item">
                    <p
                      className="text-4xl font-normal italic leading-none text-[#1E1F1E] sm:text-5xl"
                      style={{ fontFamily: DISPLAY_SCRIPT }}
                    >
                      {String(item.value).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1E1F1E]/80">
                      {item.label}
                    </p>
                  </div>
                ))}

                <div className="pt-3">
                  <a
                    href="#toile-venue"
                    className="inline-flex items-center gap-2 rounded-full bg-[#548396] px-6 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[#436C7D]"
                  >
                    <CalendarHeart className="h-3.5 w-3.5" />
                    <span>Save the Date</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: OUR STORY CARD + WIDE PHOTO BANNER */}
          {(invitation.loveStory.length > 0 || invitation.quoteText) && (
            <section className="inv-reveal-section bg-[#DAE3E9] px-4 py-12 text-center">
              <div className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-lg">
                <div className="relative px-6 py-12 sm:px-14">
                  <BotanicalRoseLilyCluster className="absolute -bottom-3 -left-4 h-28 w-36 opacity-85" />
                  <BotanicalRoseLilyCluster flip className="absolute -bottom-3 -right-4 h-28 w-36 opacity-85" />

                  <div className="relative z-10">
                    <h2
                      className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                      style={{ fontFamily: DISPLAY_SCRIPT }}
                    >
                      Our Story
                    </h2>

                    {invitation.loveStory.length > 0 && (
                      <div className="mt-5 space-y-3 text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                        {invitation.loveStory.map((item, idx) => (
                          <p key={`${item.title}-${idx}`}>
                            <strong className="font-semibold text-[#548396]">
                              {item.date} — {item.title}:
                            </strong>{" "}
                            {item.story}
                          </p>
                        ))}
                      </div>
                    )}

                    {invitation.quoteText && (
                      <blockquote className="mt-5 border-t border-[#DAE3E9] pt-4 text-xs italic leading-relaxed text-[#1E1F1E]/80 sm:text-sm">
                        &ldquo;{invitation.quoteText}&rdquo;
                        {invitation.quoteSource && (
                          <span className="mt-1.5 block not-italic font-semibold text-[#548396]">
                            — {invitation.quoteSource}
                          </span>
                        )}
                      </blockquote>
                    )}
                  </div>
                </div>

                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={invitation.heroPhoto || invitation.coverPhoto}
                    alt="Story Banner"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>
          )}

          {/* SECTION 5: GALLERY STRIP CAROUSEL */}
          {galleryItems.length > 0 && (
            <section className="inv-reveal-section bg-[#DAE3E9] py-10">
              <div className="relative mx-auto max-w-7xl px-2 sm:px-4">
                <div
                  className={`inv-gallery-grid grid gap-1 sm:gap-2 ${
                    previewMode ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
                  }`}
                >
                  {rotatedGallery.slice(0, previewMode ? 4 : 4).map((photo, idx) => (
                    <button
                      key={`${photo.url}-${idx}`}
                      type="button"
                      onClick={() => onOpenLightbox(photo)}
                      className="inv-gallery-item group relative aspect-[3/4] overflow-hidden bg-[#C7D5DE]"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Foto ${idx + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>

                {galleryItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Foto sebelumnya"
                      onClick={() =>
                        setGalleryOffset(
                          (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
                        )
                      }
                      className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded bg-[#548396]/75 text-white shadow backdrop-blur transition hover:bg-[#548396]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() =>
                        setGalleryOffset((prev) => (prev + 1) % galleryItems.length)
                      }
                      className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded bg-[#548396]/75 text-white shadow backdrop-blur transition hover:bg-[#548396]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </section>
          )}

          {/* SECTION 6: LOKASI HEADER + EVENT CARDS + 20-COLOR DRESS CODE */}
          <section id="toile-venue" className="bg-white pb-16 pt-14 text-center">
            <div className="inv-reveal-section mx-auto max-w-2xl px-5">
              <h2
                className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Lokasi
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                Dengan penuh rasa hormat kami mengharapkan kehadiran Bapak/Ibu/Saudara
                sekalian pada Acara Pernikahan kami yang akan kami laksanakan pada :
              </p>
              <p className="mt-3 text-sm font-bold text-[#1E1F1E] sm:text-base">
                {formatIndoDate(invitation.akadDate)}
              </p>
            </div>

            <div
              className={`inv-stagger-group mx-auto mt-10 max-w-4xl gap-6 px-4 ${
                previewMode ? "grid grid-cols-1" : "grid md:grid-cols-2"
              }`}
            >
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
                const parts = getEventParts(ev.date);
                return (
                  <div
                    key={ev.title}
                    className="inv-stagger-item relative overflow-hidden rounded-xl bg-[#DAE3E9] px-5 pb-6 pt-8 text-left shadow-md"
                  >
                    <ToileDrapedCurtain flip className="absolute right-0 top-0 h-72 w-28 opacity-90" />
                    <BotanicalRoseLilyCluster flip className="absolute right-0 top-36 h-24 w-28 opacity-85" />

                    <div className="relative z-10 pr-12">
                      <h3
                        className="text-4xl font-normal text-[#1E1F1E]"
                        style={{ fontFamily: DISPLAY_SCRIPT }}
                      >
                        {ev.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium text-[#1E1F1E]/80">
                        {parts.weekday}
                      </p>
                      <p
                        className="mt-1 text-5xl font-normal leading-none text-[#1E1F1E]"
                        style={{ fontFamily: DISPLAY_SCRIPT }}
                      >
                        {parts.dayNum}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#1E1F1E]">
                        {parts.monthYear}
                      </p>
                      <p className="mt-0.5 text-xs text-[#1E1F1E]/85">{ev.time}</p>

                      {/* 20-swatch Pastel Dress Code */}
                      <div className="mt-6">
                        <p className="text-xs font-bold italic text-[#1E1F1E]">
                          Dress Code :
                        </p>
                        <p className="mt-0.5 text-xs text-[#1E1F1E]/80">
                          We kindly ask that you wear these colors to our special day
                        </p>
                        <div className="my-3 grid max-w-[180px] grid-cols-5 gap-2">
                          {PASTEL_SWATCHES.map((hex) => (
                            <span
                              key={hex}
                              className="h-6 w-6 rounded-full border border-white/80 shadow-sm"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-[#1E1F1E]/85">
                          Any kind of <strong>pastel</strong>
                        </p>
                      </div>
                    </div>

                    {/* Crisp White Inner Location Card */}
                    <div className="relative z-10 mt-6 rounded-xl bg-white px-5 py-6 text-center shadow-sm">
                      <MapPin className="mx-auto h-5 w-5 text-[#548396]" />
                      <h4 className="mt-2 text-base font-bold text-[#1E1F1E]">
                        {ev.venue}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#1E1F1E]/80">
                        {ev.address}
                      </p>
                      <a
                        href={googleMapsHref}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center justify-center rounded-full bg-[#548396] px-7 py-2 text-xs font-semibold text-white shadow transition hover:bg-[#436C7D]"
                      >
                        Location
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SECTION 7: RSVP FRAMED CARD */}
          <section className="inv-reveal-section bg-[#DAE3E9] px-4 py-14 text-center">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-xl bg-white px-6 py-12 shadow-lg sm:px-10">
              <ToileDrapedCurtain className="absolute left-0 top-0 h-full w-24 opacity-90" />
              <ToileDrapedCurtain flip className="absolute right-0 top-0 h-full w-24 opacity-90" />
              <BotanicalRoseLilyCluster className="absolute -bottom-2 -left-4 h-32 w-36" />
              <BotanicalRoseLilyCluster flip className="absolute -bottom-2 -right-4 h-32 w-36" />

              <div className="relative z-10">
                <h2
                  className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  RSVP
                </h2>

                <form onSubmit={handleRsvpConfirm} className="mt-6 space-y-3 text-left">
                  <input
                    id="toile-rsvp-name"
                    name="rsvpName"
                    aria-label="Name"
                    type="text"
                    value={rsvp.rsvpName}
                    onChange={(e) => rsvp.onNameChange(e.target.value)}
                    placeholder="Name"
                    className="h-11 w-full rounded-lg bg-white/80 px-4 text-sm text-[#1E1F1E] shadow-md outline-none ring-1 ring-[#DAE3E9] focus:ring-[#548396]"
                  />
                  <input
                    id="toile-rsvp-email"
                    name="rsvpEmail"
                    aria-label="Email"
                    type="email"
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                    placeholder="Email"
                    className="h-11 w-full rounded-lg bg-white/80 px-4 text-sm text-[#1E1F1E] shadow-md outline-none ring-1 ring-[#DAE3E9] focus:ring-[#548396]"
                  />
                  <input
                    id="toile-rsvp-phone"
                    name="rsvpPhone"
                    aria-label="Phone Number"
                    type="tel"
                    value={rsvpPhone}
                    onChange={(e) => setRsvpPhone(e.target.value)}
                    placeholder="Phone Number"
                    className="h-11 w-full rounded-lg bg-white/80 px-4 text-sm text-[#1E1F1E] shadow-md outline-none ring-1 ring-[#DAE3E9] focus:ring-[#548396]"
                  />
                  <div className="relative">
                    <select
                      id="toile-rsvp-attendance"
                      name="rsvpAttendance"
                      aria-label="Confirmation of Attendance"
                      value={rsvp.rsvpAttendance}
                      onChange={(e) =>
                        rsvp.onAttendanceChange(
                          e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
                        )
                      }
                      className="h-11 w-full appearance-none rounded-lg bg-white/80 px-4 pr-10 text-sm text-[#1E1F1E] shadow-md outline-none ring-1 ring-[#DAE3E9] focus:ring-[#548396]"
                    >
                      <option value="Hadir">Attend</option>
                      <option value="Ragu-ragu">Maybe</option>
                      <option value="Tidak Hadir">Not Attend</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#548396]" />
                  </div>
                  {rsvp.rsvpAttendance === "Hadir" && (
                    <div className="relative">
                      <select
                        id="toile-rsvp-count"
                        name="rsvpCount"
                        aria-label="Number of Guest"
                        value={rsvp.rsvpCount}
                        onChange={(e) => rsvp.onCountChange(Number(e.target.value))}
                        className="h-11 w-full appearance-none rounded-lg bg-white/80 px-4 pr-10 text-sm text-[#1E1F1E] shadow-md outline-none ring-1 ring-[#DAE3E9] focus:ring-[#548396]"
                      >
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n} Guest(s)
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#548396]" />
                    </div>
                  )}

                  {rsvpSentNotice && (
                    <p className="rounded-lg bg-[#DAE3E9] px-4 py-2 text-xs font-semibold text-[#548396]">
                      {rsvpSentNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#548396] py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#436C7D]"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* SECTION 8: WEDDING WISHES + WHITE WISHES FEED */}
          <section className="inv-reveal-section bg-[#DAE3E9] px-4 pt-12 text-center">
            <div className="mx-auto max-w-md">
              <h2
                className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Wedding Wishes
              </h2>

              <form onSubmit={rsvp.onSubmit} className="mt-6 space-y-3 text-left">
                <input
                  id="toile-wishes-name"
                  name="wishesName"
                  aria-label="Name"
                  type="text"
                  value={rsvp.rsvpName}
                  onChange={(e) => rsvp.onNameChange(e.target.value)}
                  placeholder="Name"
                  className="h-11 w-full rounded-lg bg-white/80 px-4 text-sm text-[#1E1F1E] shadow-md outline-none focus:ring-2 focus:ring-[#548396]"
                />
                <input
                  id="toile-wishes-address"
                  name="wishesAddress"
                  aria-label="Address"
                  type="text"
                  value={rsvpAddress}
                  onChange={(e) => setRsvpAddress(e.target.value)}
                  placeholder="Address"
                  className="h-11 w-full rounded-lg bg-white/80 px-4 text-sm text-[#1E1F1E] shadow-md outline-none focus:ring-2 focus:ring-[#548396]"
                />
                <textarea
                  id="toile-wishes-message"
                  name="wishesMessage"
                  aria-label="Write your wishes"
                  rows={4}
                  maxLength={300}
                  value={rsvp.rsvpMessage}
                  onChange={(e) => rsvp.onMessageChange(e.target.value)}
                  placeholder="Write your wishes"
                  className="w-full resize-none rounded-lg bg-white/80 px-4 py-3 text-sm text-[#1E1F1E] shadow-md outline-none focus:ring-2 focus:ring-[#548396]"
                />
                <p className="text-left text-xs text-[#1E1F1E]/80">
                  Characters left: {Math.max(0, 300 - rsvp.rsvpMessage.length)}
                </p>

                {rsvp.rsvpNotice && (
                  <p className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#548396] shadow-sm">
                    {rsvp.rsvpNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#548396] py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#436C7D]"
                >
                  Send
                </button>
              </form>
            </div>

            {/* White Wishes Feed Strip */}
            <div className="-mx-4 mt-10 bg-white px-4 py-10">
              <div className="mx-auto max-w-md space-y-3 text-left">
                {rsvp.rsvps.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 rounded-lg bg-white p-4 shadow-md ring-1 ring-[#DAE3E9]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DAE3E9] text-xs font-bold text-[#1E1F1E]">
                      {entry.guestName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-[#1E1F1E]">
                          {entry.guestName}
                        </p>
                        <span className="text-[11px] font-semibold text-[#548396]">
                          {entry.attendance}
                        </span>
                      </div>
                      <p className="mt-1 break-words text-xs text-[#1E1F1E]/80">
                        {entry.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 9: E-ANGPAO WITH PARTED CURTAINS */}
          {invitation.giftAccounts.length > 0 && (
            <section className="inv-reveal-section relative overflow-hidden bg-[#DAE3E9] px-5 py-16 text-center">
              <ToileDrapedCurtain className="absolute left-0 top-0 h-72 w-24 opacity-85 sm:w-40" />
              <ToileDrapedCurtain flip className="absolute right-0 top-0 h-72 w-24 opacity-85 sm:w-40" />

              <div className="relative z-10 mx-auto max-w-lg">
                <h2
                  className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                  style={{ fontFamily: DISPLAY_SCRIPT }}
                >
                  E-Angpao
                </h2>

                <div className="mx-auto mt-5 inline-flex rounded-full bg-[#C7D4DD] p-1 shadow-inner">
                  <button
                    type="button"
                    onClick={() => setGiftTab("angpao")}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                      giftTab === "angpao"
                        ? "bg-[#548396] text-white shadow"
                        : "text-[#1E1F1E] hover:bg-white/40"
                    }`}
                  >
                    <Wallet className="h-3.5 w-3.5" />
                    <span>E-Angpao</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGiftTab("accounts")}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition ${
                      giftTab === "accounts"
                        ? "bg-[#548396] text-white shadow"
                        : "text-[#1E1F1E] hover:bg-white/40"
                    }`}
                  >
                    <Gift className="h-3.5 w-3.5" />
                    <span>Rekening Hadiah</span>
                  </button>
                </div>

                {giftTab === "angpao" ? (
                  <div className="mt-6 space-y-5">
                    <p className="text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                      Bapak/Ibu/Saudara sekalian dapat memberikan hadiah digital
                      kepada kami melalui rekening di bawah. Bagi yang telah
                      memberikan tanda kasih, kami mengucapkan terima kasih.
                    </p>
                    <button
                      type="button"
                      onClick={() => setGiftTab("accounts")}
                      className="w-full max-w-xs rounded-full bg-[#548396] py-2.5 text-sm font-semibold text-white shadow transition hover:bg-[#436C7D]"
                    >
                      Send Gift
                    </button>
                  </div>
                ) : (
                  <div className="mt-6 space-y-3 text-left">
                    {invitation.giftAccounts.map((acc, idx) => (
                      <div
                        key={`${acc.bank}-${idx}`}
                        className="rounded-xl bg-white p-5 shadow-md"
                      >
                        <p className="text-xs font-bold uppercase tracking-wider text-[#548396]">
                          {acc.bank}
                        </p>
                        <p className="mt-1 break-all text-xl font-bold text-[#1E1F1E]">
                          {acc.accountNumber}
                        </p>
                        <p className="text-xs text-[#1E1F1E]/75">
                          a.n. {acc.accountName}
                        </p>
                        <button
                          type="button"
                          onClick={() => onCopyAccount(acc.accountNumber, idx)}
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#548396] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#436C7D]"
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

          {/* SECTION 10: APOLOGY CARD + LIVE STREAMING CARD */}
          <section className="inv-reveal-section relative overflow-hidden bg-[#DAE3E9] px-4 py-12 text-center">
            <div className="pointer-events-none absolute inset-0 opacity-75">
              <ToileForestBackdrop />
            </div>

            <div className="relative z-10 mx-auto max-w-md rounded-xl bg-white px-6 py-10 shadow-md">
              <h2
                className="text-4xl font-normal text-[#1E1F1E]"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Apology
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                Tanpa mengurangi rasa hormat, dikarenakan keterbatasan tempat dan
                waktu, kami memohon maaf apabila belum dapat mengundang seluruh
                kerabat secara langsung. Terima kasih atas doa dan pengertian Anda.
              </p>
            </div>

            {/* Live Streaming Rundown Box */}
            <div className="relative z-10 mx-auto mt-14 max-w-md">
              <h2
                className="text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Live Streaming
              </h2>

              <div className="relative mt-5 overflow-hidden rounded-xl bg-white px-6 py-10 shadow-lg">
                <ToileDrapedCurtain className="absolute left-0 top-0 h-full w-20 opacity-85" />
                <ToileDrapedCurtain flip className="absolute right-0 top-0 h-full w-20 opacity-85" />
                <BotanicalRoseLilyCluster className="absolute -bottom-2 -left-4 h-28 w-32" />
                <BotanicalRoseLilyCluster flip className="absolute -bottom-2 -right-4 h-28 w-32" />

                <div className="relative z-10 space-y-3">
                  <p
                    className="text-3xl font-normal text-[#1E1F1E]"
                    style={{ fontFamily: DISPLAY_SCRIPT }}
                  >
                    Susunan Acara Live Wedding
                  </p>
                  <p className="text-xs font-semibold text-[#548396]">
                    {invitation.akadTime || "08.00 - Acara Pernikahan"}
                  </p>
                  <p
                    className="pt-1 text-2xl font-normal text-[#1E1F1E]"
                    style={{ fontFamily: DISPLAY_SCRIPT }}
                  >
                    Live Wedding
                  </p>
                  <p className="text-xs leading-relaxed text-[#1E1F1E]/80">
                    Silahkan menonton melalui siaran langsung mempelai untuk
                    menyaksikan serangkaian acara pernikahan secara Live.
                  </p>
                  <a
                    href={googleMapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#548396] px-6 py-2 text-xs font-semibold text-white shadow transition hover:bg-[#436C7D]"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Join Live Event</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 11: THANK YOU + FOOTER BAR */}
          <section className="inv-footer-section relative overflow-hidden bg-[#DAE3E9] px-5 pb-20 pt-14 text-center">
            <div className="pointer-events-none absolute inset-0 opacity-85">
              <ToileForestBackdrop className="animate-toile-drift" />
            </div>
            <ToileVerticalCurtain className="animate-curtain-left absolute inset-y-0 left-0 w-20 opacity-90 sm:w-36" />
            <ToileVerticalCurtain flip className="animate-curtain-right absolute inset-y-0 right-0 w-20 opacity-90 sm:w-36" />
            <BotanicalRoseLilyCluster className="animate-lambai absolute -bottom-2 -left-4 h-40 w-48" />
            <BotanicalRoseLilyCluster flip className="animate-lambai-counter absolute -bottom-2 -right-4 h-40 w-48" />

            <div className="relative z-10 mx-auto max-w-md">
              <div className="mx-auto h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-xl sm:h-72 sm:w-72">
                <img
                  src={invitation.heroPhoto || invitation.coverPhoto}
                  alt="Thank You"
                  className="h-full w-full object-cover"
                />
              </div>

              <h2
                className="inv-footer-item mt-8 text-4xl font-normal text-[#1E1F1E] sm:text-5xl"
                style={{ fontFamily: DISPLAY_SCRIPT }}
              >
                Thank You
              </h2>
              <p className="inv-footer-item mt-3 text-xs leading-relaxed text-[#1E1F1E]/85 sm:text-sm">
                Kami mengucapkan terima kasih kepada Bapak/Ibu/Saudara yang telah
                menghadiri seluruh rangkaian acara pernikahan kami. Semoga doa
                restu Anda menjadi berkah bagi langkah kami bersama.
              </p>
            </div>
          </section>

          <footer
            className={`relative z-20 bg-[#548396] px-4 pb-16 pt-4 text-center text-xs text-white sm:pb-4 ${
              previewMode ? "pb-16" : ""
            }`}
          >
            Copyright © 2026 {invitation.groomName} &amp; {invitation.brideName}. This
            invitation saves paper and reduces our carbon footprint.
          </footer>
        </main>
      )}
    </div>
  );
}
