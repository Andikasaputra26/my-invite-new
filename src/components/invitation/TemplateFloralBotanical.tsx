"use client";

import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Gift,
  Instagram,
  MapPin,
} from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import {
  formatIndoDate,
  RsvpGuestbookBlock,
  type InvitationTemplateProps,
} from "./shared";

function SageSprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 28" className={className} fill="none">
      <path
        d="M8 14C26 14 54 14 72 14"
        stroke="#627C6D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M22 14C19 7 12 6 10 9C12 13 17 14 22 14Z" fill="#88A594" />
      <path d="M37 14C35 21 28 22 26 19C28 15 32 14 37 14Z" fill="#D5A6AC" />
      <path d="M48 14C50 7 57 6 59 9C57 13 52 14 48 14Z" fill="#88A594" />
      <path d="M62 14C64 21 70 21 72 18C70 15 66 14 62 14Z" fill="#D5A6AC" />
    </svg>
  );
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
  return (
    <div className="min-h-screen bg-[#F7F9F6] text-[#2C3630]">
      {/* Cover Gate */}
      {!opened && (
        <section className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#ECF1EB] p-4">
          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#DCE3DB] bg-white p-7 text-center shadow-xl animate-slideUp sm:p-10">
            <SageSprig className="mx-auto h-6 w-20 opacity-85" />
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#627C6D]">
              Undangan Pernikahan
            </p>
            <h1 className="mt-2 font-script text-5xl text-[#2C3630]">
              {invitation.groomName} &amp; {invitation.brideName}
            </h1>

            <div className="mx-auto my-5 h-44 w-44 overflow-hidden rounded-full border-4 border-[#EFF3EE] shadow-md">
              <img
                src={invitation.coverPhoto}
                alt={`${invitation.groomName} & ${invitation.brideName}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-2xl bg-[#F7F9F6] px-4 py-3.5">
              <p className="text-[11px] uppercase tracking-widest text-[#637067]">
                Kepada Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-1 text-lg font-semibold text-[#2C3630]">{displayGuest}</p>
            </div>

            <button
              type="button"
              onClick={onOpenInvitation}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#627C6D] px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-[#536B5D]"
            >
              Buka Undangan
            </button>
          </div>
        </section>
      )}

      {/* Main Content */}
      {opened && (
        <div>
          {/* Clean Botanical Hero */}
          <section className="inv-hero-section relative px-4 py-10 sm:px-6 sm:py-16">
            <div className="relative mx-auto flex min-h-[76svh] max-w-5xl items-center justify-center overflow-hidden rounded-3xl border border-[#DCE3DB] shadow-lg">
              <img
                src={invitation.heroPhoto || invitation.coverPhoto}
                alt={invitation.title}
                className="inv-hero-bg absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E2621]/85 via-[#2C3630]/40 to-[#1E2621]/70" />

              <div className="inv-hero-content relative z-10 mx-auto max-w-xl rounded-3xl border border-white/25 bg-white/15 px-6 py-10 text-center text-white backdrop-blur-md sm:px-12">
                <p className="inv-hero-item text-xs font-medium uppercase tracking-[0.28em] text-[#EAEFE9]">
                  The Wedding Of
                </p>
                <h1 className="inv-hero-item mt-3 font-script text-5xl leading-tight sm:text-7xl">
                  {invitation.groomName} &amp; {invitation.brideName}
                </h1>
                <p className="inv-hero-item mt-4 inline-block rounded-full bg-white/20 px-5 py-1.5 text-xs font-medium uppercase tracking-widest text-white">
                  {formatIndoDate(invitation.akadDate)}
                </p>
                {guestName?.trim() && (
                  <p className="inv-hero-item mt-4 text-xs text-white/90">
                    Kepada Yth: <strong>{guestName}</strong>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Quote */}
          {invitation.quoteText && (
            <section className="inv-reveal-section px-4 py-12 sm:py-16">
              <div className="mx-auto max-w-3xl rounded-3xl border border-[#DCE3DB] bg-white p-8 text-center shadow-sm sm:p-10">
                <SageSprig className="mx-auto mb-4 h-6 w-20" />
                <blockquote className="font-editorial text-lg italic leading-relaxed text-[#38443D] sm:text-2xl">
                  &ldquo;{invitation.quoteText}&rdquo;
                </blockquote>
                {invitation.quoteSource && (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#627C6D]">
                    {invitation.quoteSource}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Couple: Soft Alternating Rows */}
          <section className="bg-[#EFF3EE] px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-4xl space-y-8">
              <div className="inv-reveal-section text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#627C6D]">
                  Mempelai
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold text-[#2C3630] sm:text-5xl">
                  Pasangan Berbahagia
                </h2>
              </div>

              {[
                {
                  reverse: false,
                  badge: "Mempelai Pria",
                  short: invitation.groomName,
                  full: invitation.groomFullName,
                  parents: invitation.groomParents,
                  ig: invitation.groomInstagram,
                  photo: invitation.groomPhoto,
                },
                {
                  reverse: true,
                  badge: "Mempelai Wanita",
                  short: invitation.brideName,
                  full: invitation.brideFullName,
                  parents: invitation.brideParents,
                  ig: invitation.brideInstagram,
                  photo: invitation.bridePhoto,
                },
              ].map((person) => (
                <Tilt3DCard
                  key={person.badge}
                  className={`inv-couple-card flex flex-col items-center gap-7 rounded-3xl border border-[#DCE3DB] bg-white p-6 shadow-sm sm:p-8 md:flex-row ${
                    person.reverse ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="h-56 w-48 shrink-0 overflow-hidden rounded-3xl border-4 border-[#EFF3EE] shadow-sm">
                    <img
                      src={person.photo}
                      alt={person.full}
                      className="inv-couple-photo h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className={`flex-1 text-center ${
                      person.reverse ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#EAF0EA] px-3.5 py-1 text-xs font-semibold text-[#627C6D]">
                      {person.badge}
                    </span>
                    <p className="mt-2.5 font-script text-4xl text-[#2C3630]">
                      {person.short}
                    </p>
                    <h3 className="font-editorial text-2xl font-bold text-[#2C3630]">
                      {person.full}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#637067]">
                      {person.parents}
                    </p>
                    {person.ig && (
                      <a
                        href={`https://instagram.com/${person.ig.replace("@", "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#DCE3DB] px-4 py-1.5 text-xs font-semibold text-[#627C6D] hover:bg-[#EFF3EE]"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        <span>{person.ig}</span>
                      </a>
                    )}
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </section>

          {/* Schedule */}
          <section className="px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-4xl">
              <div className="inv-reveal-section text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#627C6D]">
                  Rangkaian Acara
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-5xl">
                  Waktu &amp; Tempat
                </h2>
              </div>

              <div className="inv-stagger-group mx-auto mt-8 grid max-w-lg grid-cols-4 gap-2.5">
                {[
                  { label: "Hari", val: countdown.d },
                  { label: "Jam", val: countdown.h },
                  { label: "Menit", val: countdown.m },
                  { label: "Detik", val: countdown.s },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="inv-stagger-item rounded-2xl border border-[#DCE3DB] bg-white py-3 text-center shadow-sm"
                  >
                    <p className="text-2xl font-bold text-[#627C6D]">
                      {String(item.val).padStart(2, "0")}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#637067]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="inv-stagger-group mt-10 grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "Akad Nikah",
                    date: invitation.akadDate,
                    time: invitation.akadTime,
                    venue: invitation.akadVenue,
                    address: invitation.akadAddress,
                  },
                  {
                    title: "Resepsi Pernikahan",
                    date: invitation.resepsiDate,
                    time: invitation.resepsiTime,
                    venue: invitation.resepsiVenue,
                    address: invitation.resepsiAddress,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="inv-stagger-item rounded-3xl border border-[#DCE3DB] bg-white p-7 shadow-sm"
                  >
                    <h3 className="font-editorial text-2xl font-bold text-[#627C6D]">
                      {ev.title}
                    </h3>
                    <div className="mt-4 space-y-2.5 text-sm text-[#4A554E]">
                      <p className="flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 text-[#627C6D]" />
                        {formatIndoDate(ev.date)}
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 text-[#627C6D]" />
                        {ev.time}
                      </p>
                      <div className="flex items-start gap-2.5 pt-1">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#627C6D]" />
                        <div>
                          <p className="font-semibold text-[#2C3630]">{ev.venue}</p>
                          <p className="text-xs text-[#637067]">{ev.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="inv-reveal-section mt-8 text-center">
                <a
                  href={googleMapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#627C6D] px-7 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-[#536B5D]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>

          {/* Love Story */}
          {invitation.loveStory.length > 0 && (
            <section className="bg-[#EFF3EE] px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-4xl">
                <div className="inv-reveal-section text-center">
                  <h2 className="font-editorial text-3xl font-bold sm:text-5xl">
                    Kisah Cinta Kami
                  </h2>
                </div>
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                  {invitation.loveStory.map((item, i) => (
                    <div
                      key={`${item.title}-${i}`}
                      className="inv-story-card rounded-3xl border border-[#DCE3DB] bg-white p-6 shadow-sm"
                    >
                      <span className="inline-block rounded-full bg-[#EAF0EA] px-3 py-1 text-xs font-semibold text-[#627C6D]">
                        {item.date}
                      </span>
                      <h3 className="mt-3 font-editorial text-xl font-bold text-[#2C3630]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#637067]">
                        {item.story}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Clean Soft-Framed Gallery */}
          {invitation.gallery.length > 0 && (
            <section className="px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-6xl">
                <div className="inv-reveal-section text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#627C6D]">
                    Galeri Foto
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl font-bold sm:text-5xl">
                    Potret Kebahagiaan
                  </h2>
                </div>

                <div className="inv-gallery-grid mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {invitation.gallery.map((photo, idx) => (
                    <button
                      key={`${photo.url}-${idx}`}
                      type="button"
                      onClick={() => onOpenLightbox(photo)}
                      className="inv-gallery-item group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#DCE3DB] bg-white p-1.5 shadow-sm"
                    >
                      <div className="h-full w-full overflow-hidden rounded-xl">
                        <img
                          src={photo.url}
                          alt={photo.caption || `Foto ${idx + 1}`}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Amplop Digital */}
          {invitation.giftAccounts.length > 0 && (
            <section className="bg-[#EFF3EE] px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-4xl text-center">
                <div className="inv-reveal-section">
                  <Gift className="mx-auto mb-2 h-5 w-5 text-[#627C6D]" />
                  <h2 className="font-editorial text-3xl font-bold sm:text-5xl">
                    Amplop Digital
                  </h2>
                </div>
                <div className="inv-stagger-group mt-8 grid gap-5 sm:grid-cols-2">
                  {invitation.giftAccounts.map((acc, idx) => (
                    <div
                      key={`${acc.bank}-${idx}`}
                      className="inv-stagger-item rounded-3xl border border-[#DCE3DB] bg-white p-6 text-left shadow-sm"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-[#627C6D]">
                        {acc.bank}
                      </p>
                      <p className="mt-2 break-all text-2xl font-bold text-[#2C3630]">
                        {acc.accountNumber}
                      </p>
                      <p className="mt-1 text-sm text-[#637067]">a.n. {acc.accountName}</p>
                      <button
                        type="button"
                        onClick={() => onCopyAccount(acc.accountNumber, idx)}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EFF3EE] px-4 py-2 text-xs font-semibold text-[#627C6D] hover:bg-[#E2EAE1]"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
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
              </div>
            </section>
          )}

          {/* RSVP */}
          <section className="inv-reveal-section px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <h2 className="font-editorial text-3xl font-bold sm:text-5xl">
                  Ucapan &amp; RSVP
                </h2>
              </div>
              <RsvpGuestbookBlock
                rsvp={rsvp}
                styles={{
                  wrapperClass:
                    "space-y-4 rounded-3xl border border-[#DCE3DB] bg-white p-6 shadow-sm sm:p-8",
                  inputClass:
                    "w-full rounded-xl border border-[#DCE3DB] bg-[#F7F9F6] px-4 py-3 text-sm text-[#2C3630] outline-none focus:border-[#627C6D]",
                  buttonClass:
                    "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#627C6D] py-3.5 text-sm font-semibold text-white transition hover:bg-[#536B5D]",
                  cardClass:
                    "inv-stagger-item flex gap-3.5 rounded-2xl border border-[#DCE3DB] bg-white p-5 shadow-sm",
                  avatarClass:
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#627C6D] text-sm font-bold text-white",
                  mutedClass: "text-[#637067]",
                }}
              />
            </div>
          </section>

          <footer className="inv-footer-section bg-[#2C3630] px-4 py-14 text-center text-[#EFF3EE]">
            <h3 className="inv-footer-item font-script text-4xl text-white">
              Terima Kasih
            </h3>
            <p className="inv-footer-item mt-2 font-editorial text-lg">
              {invitation.groomName} &amp; {invitation.brideName}
            </p>
          </footer>
        </div>
      )}
    </div>
  );
}
