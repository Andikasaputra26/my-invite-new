"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Plus,
} from "lucide-react";
import {
  FloralStoneUrnSvg,
  FlutedColumnSvg,
  MaroonPinIcon,
  MaroonTripleChevron,
  RoseCornerCluster,
  SheerTulleSwagDivider,
  WatercolorChapelSvg,
  WatercolorSeasidePavilionSvg,
} from "./ChateauOrnaments";
import { formatIndoDate, type InvitationTemplateProps } from "./shared";

const INRIA_SERIF = '"Inria Serif", Georgia, serif';
const CORMORANT = '"Cormorant Garamond", Georgia, serif';

const DRESS_CODE_SLIDES = [
  {
    label: "Espresso Brown",
    palette: ["#4B3621", "#6F4E37", "#EFEAE2"],
    note: "Gaun panjang linen / sutra bernuansa cokelat hangat dan setelan jas espresso.",
  },
  {
    label: "Baby Pastel Blue",
    palette: ["#B5D3E7", "#8AB4CE", "#F6F5F0"],
    note: "Siluet taman bernuansa biru pastel lembut yang airy dan romantis.",
  },
  {
    label: "Pistachio & Moss Green",
    palette: ["#8DA47E", "#4A5D4E", "#DFDFDD"],
    note: "Nuansa hijau pistachio atau moss green yang menyatu dengan taman.",
  },
];

function formatOrdinalEnglishDate(dateStr: string): string {
  if (!dateStr) return "SATURDAY 3rd OCTOBER 2026";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr.toUpperCase();
  const weekday = d.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  const day = d.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
      ? "nd"
      : day % 10 === 3 && day !== 13
      ? "rd"
      : "th";
  const month = d.toLocaleDateString("en-US", { month: "long" }).toUpperCase();
  const year = d.getFullYear();
  return `${weekday} ${day}${suffix} ${month} ${year}`;
}

export default function TemplateChateauGarden({
  invitation,
  guestName,
  displayGuest,
  opened,
  previewMode = false,
  onOpenInvitation,
  countdown,
  googleMapsHref,
  onOpenLightbox,
  rsvp,
}: InvitationTemplateProps) {
  const [openingSeal, setOpeningSeal] = useState(false);
  const [galleryPage, setGalleryPage] = useState(0);
  const [dressSlide, setDressSlide] = useState(0);
  const [phoneInput, setPhoneInput] = useState("");
  const [rsvpConfirmNotice, setRsvpConfirmNotice] = useState("");

  const monogram = `${invitation.groomName.charAt(0).toUpperCase()}${invitation.brideName
    .charAt(0)
    .toUpperCase()}`;

  const gallerySlides: { url: string; caption: string }[][] = [];
  for (let i = 0; i < invitation.gallery.length; i += 4) {
    gallerySlides.push(invitation.gallery.slice(i, i + 4));
  }
  const activeGallery =
    gallerySlides[galleryPage] || gallerySlides[0] || [];

  const handleWaxSealOpen = () => {
    if (openingSeal) return;
    setOpeningSeal(true);
    setTimeout(() => {
      onOpenInvitation();
    }, 520);
  };

  const handleRsvpConfirmOnly = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvp.rsvpName.trim()) {
      setRsvpConfirmNotice("Please enter your name.");
      return;
    }
    setRsvpConfirmNotice(
      `Thank you ${rsvp.rsvpName}, confirmation (${rsvp.rsvpAttendance}${
        rsvp.rsvpAttendance === "Hadir" ? ` · ${rsvp.rsvpCount} guest(s)` : ""
      }) recorded.`
    );
    setTimeout(() => setRsvpConfirmNotice(""), 4000);
  };

  const scrollColumnContent = (
    <div
      className="relative min-h-screen w-full overflow-x-clip bg-[#F6F5F0] text-[#3C5548]"
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(60, 85, 72, 0.035) 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(60, 85, 72, 0.03) 1px, transparent 1px)`,
        backgroundSize: "44px 44px",
      }}
    >
      {/* 2. HERO SECTION */}
      <section className="inv-hero-section relative flex min-h-[92svh] flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#EAF1F8] via-[#F4F3EE] to-[#F6F5F0] px-5 pb-8 pt-10 text-center">
        {/* Top Rose Arch Corners */}
        <div className="pointer-events-none absolute left-0 top-0">
          <RoseCornerCluster />
        </div>
        <div className="pointer-events-none absolute right-0 top-0">
          <RoseCornerCluster flip />
        </div>
        {/* Fluted Architectural Columns */}
        <div className="pointer-events-none absolute bottom-10 left-0 top-24">
          <FlutedColumnSvg />
        </div>
        <div className="pointer-events-none absolute bottom-10 right-0 top-24">
          <FlutedColumnSvg />
        </div>

        <div className="inv-hero-content relative z-10 mt-6 flex flex-1 flex-col items-center justify-center px-6">
          <p className="inv-hero-item font-script text-4xl text-[#3C5548]/90">
            {monogram}
          </p>

          <p
            className="inv-hero-item mt-4 text-sm font-normal tracking-wide text-[#3C5548]"
            style={{ fontFamily: INRIA_SERIF }}
          >
            We are getting married !
          </p>

          <h1 className="inv-hero-item mt-3 font-script text-5xl leading-tight text-[#3C5548] sm:text-6xl">
            {invitation.groomName} &amp; {invitation.brideName}
          </h1>

          <div
            className="inv-hero-item mt-5 space-y-1 text-[#3C5548]"
            style={{ fontFamily: INRIA_SERIF }}
          >
            <p className="text-xs italic opacity-80">Meet Us in</p>
            <p className="text-xs font-bold uppercase tracking-[0.28em]">
              {invitation.resepsiVenue || invitation.akadVenue || "INDONESIA"}
            </p>
          </div>

          {guestName?.trim() && (
            <p
              className="inv-hero-item mt-5 rounded-full border border-[#3C5548]/25 bg-white/75 px-4 py-1.5 text-xs text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              Kepada Yth. <strong>{guestName}</strong>
            </p>
          )}
        </div>

        {/* Fairytale Chapel & Keep Scrolling */}
        <div className="relative z-10 mt-4 flex w-full items-end justify-between px-2">
          <FloralStoneUrnSvg />
          <div className="flex flex-col items-center">
            <WatercolorChapelSvg />
            <p
              className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              KEEP SCROLLING
            </p>
            <MaroonTripleChevron />
          </div>
          <FloralStoneUrnSvg />
        </div>
      </section>

      {/* 3. COUNTDOWN SECTION */}
      <section className="inv-reveal-section relative px-6 py-14 text-center">
        <div className="pointer-events-none absolute left-0 top-2 opacity-75">
          <RoseCornerCluster />
        </div>
        <div className="pointer-events-none absolute right-0 top-2 opacity-75">
          <RoseCornerCluster flip />
        </div>

        {/* Baroque arch accent */}
        <div className="mx-auto mb-3 h-px w-28 bg-[#3C5548]/25" />
        <h2 className="font-script text-5xl text-[#3C5548]">Countdown</h2>
        <p
          className="mt-1 text-[19px] font-light italic text-[#3C5548]/85"
          style={{ fontFamily: INRIA_SERIF }}
        >
          Counting down the days...
        </p>

        {/* Borderless 4-Column Floating Timer */}
        <div className="inv-stagger-group mx-auto mt-8 grid max-w-sm grid-cols-4 gap-2">
          {[
            { label: "Days", val: countdown.d },
            { label: "Hours", val: countdown.h },
            { label: "Minutes", val: countdown.m },
            { label: "Seconds", val: countdown.s },
          ].map((item) => (
            <div key={item.label} className="inv-stagger-item py-2 text-center">
              <p
                className="text-[28px] italic leading-none text-[#3C5548]"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {String(item.val).padStart(2, "0")}
              </p>
              <p
                className="mt-1.5 text-[18px] text-[#3C5548]"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <MaroonTripleChevron />
        </div>
      </section>

      {/* 4. QUOTE SECTION */}
      {invitation.quoteText && (
        <section className="inv-reveal-section relative overflow-hidden px-7 py-12 text-center">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-white/70 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-6 bg-gradient-to-l from-white/70 to-transparent" />

          <blockquote
            className="mx-auto max-w-md text-[20px] leading-relaxed text-[#3C5548]"
            style={{ fontFamily: CORMORANT }}
          >
            &ldquo;{invitation.quoteText}&rdquo;
          </blockquote>
          {invitation.quoteSource && (
            <p className="mt-4 font-script text-3xl text-[#3C5548]">
              {invitation.quoteSource}
            </p>
          )}
        </section>
      )}

      {/* 5. OUR STORY SECTION */}
      <section className="inv-reveal-section px-6 py-14 text-center">
        <h2 className="font-script text-5xl text-[#3C5548]">Our Story</h2>

        {/* Crocheted White Lace Doily Square Portrait Frame */}
        <div className="mx-auto my-7 w-64 rounded-2xl border-4 border-dashed border-white bg-white/80 p-3 shadow-md ring-1 ring-[#3C5548]/20">
          <div className="aspect-square overflow-hidden rounded-xl border border-[#3C5548]/25">
            <img
              src={invitation.coverPhoto}
              alt="Our Story"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div
          className="mx-auto max-w-md space-y-4 text-[19px] leading-relaxed text-[#3C5548]"
          style={{ fontFamily: CORMORANT }}
        >
          {invitation.loveStory.length > 0 ? (
            invitation.loveStory.map((item, idx) => (
              <p key={`${item.title}-${idx}`}>
                <strong className="font-semibold">{item.date} — {item.title}:</strong>{" "}
                {item.story}
              </p>
            ))
          ) : (
            <p>
              Kisah indah yang mempertemukan dua hati dalam janji suci pernikahan.
            </p>
          )}
        </div>
      </section>

      {/* 6. PHOTO GALLERY (2x2 Carousel) */}
      {invitation.gallery.length > 0 && (
        <section className="inv-reveal-section px-5 py-12 text-center">
          <div className="relative mx-auto max-w-md">
            <div className="inv-gallery-grid grid grid-cols-2 gap-2">
              {activeGallery.map((photo, idx) => (
                <button
                  key={`${photo.url}-${idx}`}
                  type="button"
                  onClick={() => onOpenLightbox(photo)}
                  className="inv-gallery-item group relative aspect-square overflow-hidden rounded-sm border border-[#3C5548]/15"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || `Gallery ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#3C5548] opacity-0 shadow transition group-hover:opacity-100">
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>

            {gallerySlides.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Slide sebelumnya"
                  onClick={() =>
                    setGalleryPage((p) => (p - 1 + gallerySlides.length) % gallerySlides.length)
                  }
                  className="absolute -left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-[#3C5548] text-white shadow"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Slide berikutnya"
                  onClick={() =>
                    setGalleryPage((p) => (p + 1) % gallerySlides.length)
                  }
                  className="absolute -right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-[#3C5548] text-white shadow"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          {gallerySlides.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              {gallerySlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Halaman ${idx + 1}`}
                  onClick={() => setGalleryPage(idx)}
                  className={`h-2 w-2 rounded-full transition ${
                    galleryPage === idx ? "bg-[#3C5548]" : "bg-[#3C5548]/30"
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 7. COUPLE SECTION (The Groom + Sheer Tulle Divider + The Bride) */}
      <section className="px-6 py-12 text-center">
        {[
          {
            role: "The Groom",
            short: invitation.groomName,
            full: invitation.groomFullName,
            parents: invitation.groomParents,
            ig: invitation.groomInstagram,
            photo: invitation.groomPhoto,
            dividerAfter: true,
          },
          {
            role: "The Bride",
            short: invitation.brideName,
            full: invitation.brideFullName,
            parents: invitation.brideParents,
            ig: invitation.brideInstagram,
            photo: invitation.bridePhoto,
            dividerAfter: false,
          },
        ].map((person) => (
          <div key={person.role}>
            <div className="inv-couple-card mx-auto max-w-sm py-4">
              <h2 className="font-script text-5xl text-[#3C5548]">{person.role}</h2>

              {/* Ornate White Floral Lace Border + 1px #3C5548 Hairline */}
              <div className="mx-auto mt-5 w-60 rounded-xl border-4 border-double border-white bg-white/85 p-2.5 shadow-md ring-1 ring-[#3C5548]/30">
                <div className="aspect-[4/5] overflow-hidden border border-[#3C5548]">
                  <img
                    src={person.photo}
                    alt={person.full}
                    className="inv-couple-photo h-full w-full object-cover"
                  />
                </div>
              </div>

              <h3 className="mt-5 font-script text-4xl text-[#3C5548]">
                {person.full}
              </h3>
              <p
                className="mt-2 text-base tracking-[0.48px] text-[#3C5548]/90"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {person.parents}
              </p>

              {person.ig && (
                <a
                  href={`https://instagram.com/${person.ig.replace("@", "")}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Instagram ${person.ig}`}
                  className="mx-auto mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#3C5548] text-white shadow transition hover:bg-[#2F4439]"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
            </div>

            {person.dividerAfter && <SheerTulleSwagDivider />}
          </div>
        ))}
      </section>

      {/* 8. EVENTS SECTION (Stone-Grey Cards + Overlapping Watercolor Illustrations) */}
      <section className="px-5 py-12 text-center">
        <div className="inv-stagger-group mx-auto max-w-md space-y-14 pt-6">
          {[
            {
              key: "akad",
              title: "Holy Matrimony",
              subtitle: "Akad Nikah & Pemberkatan",
              date: invitation.akadDate,
              time: invitation.akadTime,
              venue: invitation.akadVenue,
              address: invitation.akadAddress,
              illustration: <WatercolorChapelSvg />,
            },
            {
              key: "resepsi",
              title: "Dinner Reception",
              subtitle: "Resepsi Pernikahan",
              date: invitation.resepsiDate,
              time: invitation.resepsiTime,
              venue: invitation.resepsiVenue,
              address: invitation.resepsiAddress,
              illustration: <WatercolorSeasidePavilionSvg />,
            },
          ].map((ev) => (
            <div
              key={ev.key}
              className="inv-stagger-item relative rounded-xl border border-[#3C5548]/25 bg-[#DFDFDD]/85 px-6 pb-8 pt-16 shadow-sm"
            >
              {/* Overlapping Watercolor Venue Illustration */}
              <div className="absolute -top-12 left-1/2 w-52 -translate-x-1/2">
                {ev.illustration}
              </div>

              <h3 className="font-script text-5xl text-[#3C5548]">{ev.title}</h3>
              <p
                className="mt-1 text-xs italic text-[#3C5548]/80"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {ev.subtitle}
              </p>

              <p
                className="mt-5 text-sm uppercase tracking-[3.5px] text-[#3C5548]"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {formatOrdinalEnglishDate(ev.date)}
              </p>
              <p
                className="mt-1.5 text-[22px] italic text-[#3C5548]"
                style={{ fontFamily: CORMORANT }}
              >
                {ev.time}
              </p>

              <MaroonPinIcon />

              <p
                className="text-[19px] font-bold text-[#3C5548]"
                style={{ fontFamily: CORMORANT }}
              >
                {ev.venue}
              </p>
              <p
                className="mt-1 text-sm text-[#3C5548]/85"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {ev.address}
              </p>

              <a
                href={googleMapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center rounded-[50px] bg-[#3C5548] px-6 py-3 text-sm font-medium text-white shadow transition hover:bg-[#2F4439]"
              >
                See Location
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DRESS CODE SECTION */}
      <section className="inv-reveal-section px-5 py-12 text-center">
        <h2 className="font-script text-5xl text-[#3C5548]">Dress Code</h2>

        <div className="mx-auto mt-10 max-w-md space-y-10">
          {/* Holy Matrimony Dress Code Card */}
          <div className="relative rounded-xl border border-[#3C5548]/25 bg-[#DFDFDD]/85 px-6 pb-7 pt-8 shadow-sm">
            <div className="pointer-events-none absolute -left-3 -top-9 scale-75">
              <FloralStoneUrnSvg />
            </div>

            <h3 className="font-script text-4xl text-[#3C5548]">Holy Matrimony</h3>
            <p
              className="mt-1 text-xs uppercase italic tracking-[2.5px] text-[#3C5548]/80"
              style={{ fontFamily: INRIA_SERIF }}
            >
              {formatIndoDate(invitation.akadDate)}
            </p>
            <p
              className="mt-4 text-[18px] font-bold text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              Garden soirée formal attire
            </p>

            {/* 3-Slide Outfit Palette Carousel */}
            <div className="relative mt-5 rounded-xl bg-white/75 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3C5548]">
                {DRESS_CODE_SLIDES[dressSlide].label}
              </p>
              <div className="my-3 flex justify-center gap-3">
                {DRESS_CODE_SLIDES[dressSlide].palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-9 w-9 rounded-full border border-[#3C5548]/25 shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <p
                className="text-sm text-[#3C5548]/85"
                style={{ fontFamily: INRIA_SERIF }}
              >
                {DRESS_CODE_SLIDES[dressSlide].note}
              </p>

              <button
                type="button"
                aria-label="Dress code sebelumnya"
                onClick={() =>
                  setDressSlide(
                    (s) => (s - 1 + DRESS_CODE_SLIDES.length) % DRESS_CODE_SLIDES.length
                  )
                }
                className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#3C5548] shadow"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Dress code berikutnya"
                onClick={() =>
                  setDressSlide((s) => (s + 1) % DRESS_CODE_SLIDES.length)
                }
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#3C5548] shadow"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex justify-center gap-1.5">
              {DRESS_CODE_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Palette ${idx + 1}`}
                  onClick={() => setDressSlide(idx)}
                  className={`h-2 w-2 rounded-full ${
                    dressSlide === idx ? "bg-[#3C5548]" : "bg-[#3C5548]/30"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Reception Dress Code Card */}
          <div className="relative rounded-xl border border-[#3C5548]/25 bg-[#DFDFDD]/85 px-6 pb-7 pt-8 shadow-sm">
            <div className="pointer-events-none absolute -right-3 -top-9 scale-75">
              <FloralStoneUrnSvg />
            </div>

            <h3 className="font-script text-4xl text-[#3C5548]">Reception</h3>
            <p
              className="mt-1 text-xs uppercase italic tracking-[2.5px] text-[#3C5548]/80"
              style={{ fontFamily: INRIA_SERIF }}
            >
              {formatIndoDate(invitation.resepsiDate)}
            </p>
            <p
              className="mt-4 text-base font-bold text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              Formal Evening Wear in Black Tie
            </p>
            <p
              className="mt-1 text-sm text-[#3C5548]/85"
              style={{ fontFamily: INRIA_SERIF }}
            >
              Ladies: Long gowns in black · Gentlemen: Black suit or tuxedo
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <span className="h-7 w-7 rounded-full bg-[#1C1D20] ring-2 ring-white" />
              <span className="h-7 w-7 rounded-full bg-[#36383D] ring-2 ring-white" />
              <span className="h-7 w-7 rounded-full bg-[#F6F5F0] ring-1 ring-[#3C5548]/30" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. RSVP SECTION */}
      <section className="inv-reveal-section px-5 py-12 text-center">
        <h2 className="font-script text-5xl text-[#3C5548]">Rsvp</h2>
        <p
          className="mx-auto mt-2 max-w-xs text-[11px] uppercase italic tracking-[2px] text-[#3C5548]/85"
          style={{ fontFamily: INRIA_SERIF }}
        >
          The favour of a reply is kindly requested
        </p>

        <form
          onSubmit={handleRsvpConfirmOnly}
          className="mx-auto mt-6 max-w-md space-y-3.5 rounded-xl border border-[#3C5548]/25 bg-[#DFDFDD]/85 p-6 text-left shadow-sm"
          style={{ fontFamily: INRIA_SERIF }}
        >
          <input
            type="text"
            value={rsvp.rsvpName}
            onChange={(e) => rsvp.onNameChange(e.target.value)}
            placeholder="Name"
            className="h-[46px] w-full rounded-xl border border-[#3C5548]/80 bg-white px-4 text-base text-[#3C5548] placeholder:text-[#3C5548]/60 focus:outline-none"
          />

          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4 flex h-[46px] items-center justify-center rounded-xl border border-[#3C5548]/80 bg-white px-2 text-sm font-medium text-[#3C5548]">
              🇮🇩 +62
            </div>
            <input
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Phone Number"
              className="col-span-8 h-[46px] rounded-xl border border-[#3C5548]/80 bg-white px-4 text-base text-[#3C5548] placeholder:text-[#3C5548]/60 focus:outline-none"
            />
          </div>

          <select
            value={rsvp.rsvpAttendance}
            onChange={(e) =>
              rsvp.onAttendanceChange(
                e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
              )
            }
            className="h-[46px] w-full rounded-xl border border-[#3C5548]/80 bg-white px-4 text-base text-[#3C5548] focus:outline-none"
          >
            <option value="Hadir">Attend Confirmation — Yes, Attending</option>
            <option value="Ragu-ragu">Attend Confirmation — Maybe</option>
            <option value="Tidak Hadir">Attend Confirmation — Unable to Attend</option>
          </select>

          {rsvp.rsvpAttendance === "Hadir" && (
            <select
              value={rsvp.rsvpCount}
              onChange={(e) => rsvp.onCountChange(Number(e.target.value))}
              className="h-[46px] w-full rounded-xl border border-[#3C5548]/80 bg-white px-4 text-base text-[#3C5548] focus:outline-none"
            >
              {[1, 2, 3, 4].map((num) => (
                <option key={num} value={num}>
                  Number of Guests: {num}
                </option>
              ))}
            </select>
          )}

          {rsvpConfirmNotice && (
            <p className="rounded-xl bg-white px-3.5 py-2 text-xs font-medium text-[#3C5548]">
              {rsvpConfirmNotice}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-[50px] bg-[#3C5548] py-3 text-base font-medium text-white shadow transition hover:bg-[#2F4439]"
          >
            Send
          </button>
        </form>
      </section>

      {/* 11. WISHES SECTION */}
      <section className="inv-reveal-section relative px-5 py-12 text-center">
        <h2 className="font-script text-5xl text-[#3C5548]">Wishes</h2>

        <div
          className="relative mx-auto mt-6 max-w-md rounded-xl border border-[#3C5548]/25 bg-[#DFDFDD]/85 p-6 text-left shadow-sm"
          style={{ fontFamily: INRIA_SERIF }}
        >
          <form onSubmit={rsvp.onSubmit} className="space-y-3.5">
            <input
              type="text"
              value={rsvp.rsvpName}
              onChange={(e) => rsvp.onNameChange(e.target.value)}
              placeholder="Name"
              className="h-[46px] w-full rounded-xl border border-[#3C5548]/80 bg-white px-4 text-base text-[#3C5548] placeholder:text-[#3C5548]/60 focus:outline-none"
            />
            <textarea
              value={rsvp.rsvpMessage}
              onChange={(e) => rsvp.onMessageChange(e.target.value)}
              rows={4}
              placeholder="Messages"
              className="min-h-[100px] w-full resize-none rounded-xl border border-[#3C5548]/80 bg-white px-4 py-3 text-base text-[#3C5548] placeholder:text-[#3C5548]/60 focus:outline-none"
            />

            {rsvp.rsvpNotice && (
              <p className="rounded-xl bg-white px-3.5 py-2 text-xs font-medium text-[#3C5548]">
                {rsvp.rsvpNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[50px] bg-[#3C5548] py-3 text-base font-medium text-white shadow transition hover:bg-[#2F4439]"
            >
              Send Greeting
            </button>
          </form>

          {/* Submitted Wishes List inside stone-grey card */}
          {rsvp.rsvps.length > 0 && (
            <div className="mt-6 max-h-72 space-y-3 overflow-y-auto pr-1">
              {rsvp.rsvps.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-[#3C5548]/15 bg-white/90 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[#3C5548]">{entry.guestName}</p>
                    <span className="rounded-full bg-[#3C5548]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#3C5548]">
                      {entry.attendance}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#3C5548]/85">
                    {entry.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 12. CLOSING & FOOTER */}
      <section className="inv-footer-section relative overflow-hidden px-8 py-16 text-center">
        <div className="pointer-events-none absolute bottom-0 left-0 top-4">
          <FlutedColumnSvg />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 top-4">
          <FlutedColumnSvg />
        </div>

        <div className="relative z-10 mx-auto max-w-xs">
          <p className="inv-footer-item font-script text-4xl text-[#3C5548]">
            {monogram}
          </p>
          <h3 className="inv-footer-item mt-2 font-script text-5xl text-[#3C5548]">
            {invitation.groomName} &amp; {invitation.brideName}
          </h3>
          <p
            className="inv-footer-item mt-3 text-xs uppercase italic tracking-[3px] text-[#3C5548]/80"
            style={{ fontFamily: INRIA_SERIF }}
          >
            {formatIndoDate(invitation.akadDate)}
          </p>
          <p
            className="inv-footer-item mt-4 text-lg font-bold text-[#3C5548]"
            style={{ fontFamily: INRIA_SERIF }}
          >
            We can&apos;t wait to see you on our special day
          </p>
        </div>

        <div className="relative z-10 mt-6 flex justify-between px-1">
          <FloralStoneUrnSvg />
          <FloralStoneUrnSvg />
        </div>
      </section>

      <footer className="bg-white p-4 text-center text-xs text-[#3C5548]">
        Undangan Digital · {invitation.groomName} &amp; {invitation.brideName}
      </footer>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#3C5548]">
      {/* 1. CLOSED ENVELOPE + GOLD WAX SEAL COVER GATE */}
      {!opened && (
        <section className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#B8B5AD] p-4">
          {/* Diagonal Envelope Triangle Flaps */}
          <div
            className={`pointer-events-none fixed inset-0 transition-transform duration-500 ${
              openingSeal ? "-translate-y-10 opacity-0" : "opacity-100"
            }`}
          >
            {/* Top Envelope Flap */}
            <div
              className="absolute inset-x-0 top-0 h-[55%] bg-[#B3B0A7] shadow-2xl"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
            {/* Bottom Envelope Flap */}
            <div
              className="absolute inset-x-0 bottom-0 h-[55%] bg-[#ABA89E]"
              style={{
                clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
              }}
            />
            {/* Left Side Flap */}
            <div
              className="absolute inset-y-0 left-0 w-[52%] bg-[#A3A097]/75"
              style={{
                clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              }}
            />
            {/* Right Side Flap */}
            <div
              className="absolute inset-y-0 right-0 w-[52%] bg-[#9E9B92]/75"
              style={{
                clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
              }}
            />
          </div>

          {/* Subtle Recipient Name above seal */}
          <div
            className={`pointer-events-none absolute top-[18%] z-10 text-center transition-opacity duration-300 ${
              openingSeal ? "opacity-0" : "opacity-100"
            }`}
          >
            <p
              className="text-[11px] uppercase tracking-[0.28em] text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              The Wedding Of
            </p>
            <h1 className="mt-1 font-script text-4xl text-[#3C5548] sm:text-5xl">
              {invitation.groomName} &amp; {invitation.brideName}
            </h1>
          </div>

          {/* Center Metallic Gold Botanical Wax Seal Open Button */}
          <button
            type="button"
            onClick={handleWaxSealOpen}
            aria-label="Open Invitation"
            className={`relative z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full shadow-2xl transition-all duration-500 hover:scale-105 ${
              openingSeal ? "scale-125 opacity-0" : "scale-100 opacity-100"
            }`}
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #DFCA8B 0%, #C8B273 45%, #9B813D 100%)",
              boxShadow:
                "0 12px 28px rgba(45, 38, 22, 0.38), inset 0 2px 5px rgba(255,255,255,0.45), inset 0 -4px 8px rgba(80,62,20,0.45)",
            }}
          >
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#F5E6B8]/60">
              <span className="font-script text-2xl text-[#4E3E16]">{monogram}</span>
              <span
                className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#4E3E16]"
                style={{ fontFamily: INRIA_SERIF }}
              >
                Open
              </span>
            </div>
          </button>

          {/* Bottom Recipient Badge */}
          <div
            className={`pointer-events-none absolute bottom-[12%] z-10 rounded-full border border-[#3C5548]/20 bg-[#F6F5F0]/85 px-6 py-2 text-center shadow-sm backdrop-blur transition-opacity duration-300 ${
              openingSeal ? "opacity-0" : "opacity-100"
            }`}
          >
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#3C5548]/75">
              Kepada Yth.
            </p>
            <p
              className="text-sm font-bold text-[#3C5548]"
              style={{ fontFamily: INRIA_SERIF }}
            >
              {displayGuest}
            </p>
          </div>
        </section>
      )}

      {/* OPENED INVITATION: Desktop Split-Screen vs Mobile/Preview Single Column */}
      {opened && (
        <div
          className={
            previewMode
              ? "w-full"
              : "lg:grid lg:grid-cols-12"
          }
        >
          {!previewMode && (
            <aside className="relative hidden lg:sticky lg:top-0 lg:col-span-7 lg:block lg:h-screen xl:col-span-8">
              <img
                src={invitation.heroPhoto || invitation.coverPhoto}
                alt={`${invitation.groomName} & ${invitation.brideName}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <h2 className="font-script text-5xl drop-shadow-md">
                  {invitation.groomName} &amp; {invitation.brideName}
                </h2>
                <p
                  className="mt-1 text-xs uppercase tracking-[0.28em] text-white/90"
                  style={{ fontFamily: INRIA_SERIF }}
                >
                  {formatIndoDate(invitation.akadDate)}
                </p>
              </div>
            </aside>
          )}

          <div
            className={
              previewMode
                ? "w-full"
                : "mx-auto w-full max-w-[460px] shadow-2xl lg:col-span-5 lg:max-w-none xl:col-span-4"
            }
          >
            {scrollColumnContent}
          </div>
        </div>
      )}
    </div>
  );
}
