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

export default function TemplateClassicRoyal({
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
    <div className="min-h-screen bg-[#1B1714] text-[#F5EFE6]">
      {/* Cover Gate: Refined Espresso & Antique Champagne Gold */}
      {!opened && (
        <section className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#15120F] p-4">
          <img
            src={invitation.coverPhoto}
            alt="Cover"
            className="fixed inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="fixed inset-0 bg-gradient-to-b from-[#15120F]/90 via-[#1B1714]/75 to-[#15120F]/95" />

          <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#D5B883]/35 bg-[#231E1A]/95 p-7 text-center shadow-2xl backdrop-blur-md animate-slideUp sm:p-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D5B883]">
              The Wedding Invitation
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
              {invitation.groomName} &amp; {invitation.brideName}
            </h1>

            <div className="mx-auto my-6 h-44 w-36 overflow-hidden rounded-t-full rounded-b-2xl border border-[#D5B883]/45 shadow-lg">
              <img
                src={invitation.coverPhoto}
                alt={`${invitation.groomName} & ${invitation.brideName}`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-[#D5B883]/20 bg-[#1B1714]/70 px-4 py-3.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B8A99A]">
                Kepada Yang Terhormat
              </p>
              <p className="mt-1 font-editorial text-xl font-semibold text-[#D5B883]">
                {displayGuest}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenInvitation}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#D5B883] px-6 py-3.5 text-sm font-semibold text-[#1B1714] shadow-lg transition hover:bg-[#E1C999]"
            >
              Buka Undangan
            </button>
          </div>
        </section>
      )}

      {/* Main Content */}
      {opened && (
        <div>
          {/* Clean Heritage Hero */}
          <section className="inv-hero-section relative flex min-h-[84svh] items-center justify-center overflow-hidden px-4 py-16">
            <img
              src={invitation.heroPhoto || invitation.coverPhoto}
              alt={invitation.title}
              className="inv-hero-bg absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#15120F]/85 via-[#1B1714]/65 to-[#1B1714]" />

            <div className="inv-hero-content relative z-10 w-full max-w-2xl rounded-3xl border border-[#D5B883]/30 bg-[#1F1A16]/75 px-6 py-12 text-center backdrop-blur-md sm:px-12 sm:py-16">
              <p className="inv-hero-item text-xs font-medium uppercase tracking-[0.3em] text-[#D5B883]">
                The Wedding Celebration
              </p>
              <h1 className="inv-hero-item mt-4 font-editorial text-4xl font-semibold text-[#F5EFE6] sm:text-6xl">
                {invitation.groomName} &amp; {invitation.brideName}
              </h1>
              <div className="inv-hero-item mx-auto my-5 h-px w-20 bg-[#D5B883]/50" />
              <p className="inv-hero-item text-sm uppercase tracking-[0.2em] text-[#D8CBB8]">
                {formatIndoDate(invitation.akadDate)}
              </p>
              {guestName?.trim() && (
                <p className="inv-hero-item mt-6 inline-block rounded-full border border-[#D5B883]/30 bg-[#1B1714]/70 px-5 py-2 text-xs text-[#D5B883]">
                  Tamu Undangan: <strong>{guestName}</strong>
                </p>
              )}
            </div>
          </section>

          {/* Quote */}
          {invitation.quoteText && (
            <section className="inv-reveal-section bg-[#231E1A] px-4 py-16 sm:py-20">
              <div className="mx-auto max-w-3xl text-center">
                <blockquote className="font-editorial text-lg italic leading-relaxed text-[#F5EFE6] sm:text-2xl">
                  &ldquo;{invitation.quoteText}&rdquo;
                </blockquote>
                {invitation.quoteSource && (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#D5B883]">
                    {invitation.quoteSource}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Symmetrical Couple Columns */}
          <section className="px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="inv-reveal-section text-center">
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D5B883]">
                  Mempelai
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-5xl">
                  Pasangan Berbahagia
                </h2>
              </div>

              <div className="mt-12 grid gap-8 md:grid-cols-2">
                {[
                  {
                    title: "Mempelai Pria",
                    full: invitation.groomFullName,
                    parents: invitation.groomParents,
                    ig: invitation.groomInstagram,
                    photo: invitation.groomPhoto,
                  },
                  {
                    title: "Mempelai Wanita",
                    full: invitation.brideFullName,
                    parents: invitation.brideParents,
                    ig: invitation.brideInstagram,
                    photo: invitation.bridePhoto,
                  },
                ].map((person) => (
                  <Tilt3DCard
                    key={person.title}
                    className="inv-couple-card flex flex-col items-center rounded-3xl border border-[#D5B883]/25 bg-[#231E1A] p-8 text-center"
                  >
                    <div className="h-52 w-44 overflow-hidden rounded-t-full rounded-b-2xl border border-[#D5B883]/45">
                      <img
                        src={person.photo}
                        alt={person.full}
                        className="inv-couple-photo h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#D5B883]">
                      {person.title}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F5EFE6]">
                      {person.full}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B8A99A]">
                      {person.parents}
                    </p>
                    {person.ig && (
                      <a
                        href={`https://instagram.com/${person.ig.replace("@", "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#D5B883]/30 px-4 py-1.5 text-xs text-[#D5B883] hover:bg-white/5"
                      >
                        <Instagram className="h-3.5 w-3.5" />
                        <span>{person.ig}</span>
                      </a>
                    )}
                  </Tilt3DCard>
                ))}
              </div>
            </div>
          </section>

          {/* Countdown & Schedule */}
          <section className="bg-[#231E1A] px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-5xl">
              <div className="inv-reveal-section text-center">
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D5B883]">
                  Rangkaian Acara
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-5xl">
                  Jadwal &amp; Lokasi
                </h2>
              </div>

              <div className="inv-stagger-group mx-auto mt-10 grid max-w-xl grid-cols-4 gap-3">
                {[
                  { label: "Hari", val: countdown.d },
                  { label: "Jam", val: countdown.h },
                  { label: "Menit", val: countdown.m },
                  { label: "Detik", val: countdown.s },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="inv-stagger-item rounded-2xl border border-[#D5B883]/25 bg-[#1B1714] p-4 text-center"
                  >
                    <p className="font-editorial text-3xl font-semibold text-[#D5B883]">
                      {String(item.val).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#B8A99A]">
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
                    className="inv-stagger-item rounded-3xl border border-[#D5B883]/25 bg-[#1B1714] p-7"
                  >
                    <h3 className="font-editorial text-2xl font-semibold text-[#D5B883]">
                      {ev.title}
                    </h3>
                    <div className="mt-5 space-y-3 text-sm text-[#DED5C8]">
                      <p className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-[#D5B883]" />
                        {formatIndoDate(ev.date)}
                      </p>
                      <p className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-[#D5B883]" />
                        {ev.time}
                      </p>
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B883]" />
                        <div>
                          <p className="font-medium text-[#F5EFE6]">{ev.venue}</p>
                          <p className="mt-0.5 text-[#B8A99A]">{ev.address}</p>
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#D5B883] px-7 py-3.5 text-sm font-semibold text-[#1B1714] transition hover:bg-[#E1C999]"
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
            <section className="px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-4xl">
                <div className="inv-reveal-section text-center">
                  <h2 className="font-editorial text-3xl font-semibold sm:text-5xl">
                    Kisah Cinta Kami
                  </h2>
                </div>
                <div className="mt-10 space-y-5">
                  {invitation.loveStory.map((item, i) => (
                    <div
                      key={`${item.title}-${i}`}
                      className="inv-story-card rounded-3xl border border-[#D5B883]/20 bg-[#231E1A] p-6"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5B883]">
                        {item.date}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#F5EFE6]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8A99A]">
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
            <section className="bg-[#231E1A] px-4 py-16 sm:py-24">
              <div className="mx-auto max-w-5xl">
                <div className="inv-reveal-section text-center">
                  <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D5B883]">
                    Galeri Foto
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-5xl">
                    Potret Kebahagiaan
                  </h2>
                </div>

                <div className="inv-gallery-grid mt-10 grid gap-5 sm:grid-cols-2">
                  {invitation.gallery.map((photo, idx) => (
                    <button
                      key={`${photo.url}-${idx}`}
                      type="button"
                      onClick={() => onOpenLightbox(photo)}
                      className="inv-gallery-item group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D5B883]/25"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || `Foto ${idx + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      {photo.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 p-3 text-left text-xs text-[#F5EFE6]">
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
                  <Gift className="mx-auto mb-3 h-5 w-5 text-[#D5B883]" />
                  <h2 className="font-editorial text-3xl font-semibold sm:text-5xl">
                    Tanda Kasih
                  </h2>
                </div>
                <div className="inv-stagger-group mt-10 grid gap-5 sm:grid-cols-2">
                  {invitation.giftAccounts.map((acc, idx) => (
                    <div
                      key={`${acc.bank}-${idx}`}
                      className="inv-stagger-item rounded-3xl border border-[#D5B883]/25 bg-[#231E1A] p-6 text-left"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5B883]">
                        {acc.bank}
                      </p>
                      <p className="mt-2 break-all text-2xl font-bold text-[#F5EFE6]">
                        {acc.accountNumber}
                      </p>
                      <p className="mt-1 text-sm text-[#B8A99A]">a.n. {acc.accountName}</p>
                      <button
                        type="button"
                        onClick={() => onCopyAccount(acc.accountNumber, idx)}
                        className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D5B883]/30 px-4 py-2 text-xs text-[#D5B883] hover:bg-white/5"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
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
          <section className="inv-reveal-section bg-[#231E1A] px-4 py-16 sm:py-24">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8 text-center">
                <h2 className="font-editorial text-3xl font-semibold sm:text-5xl">
                  Ucapan &amp; RSVP
                </h2>
              </div>

              <RsvpGuestbookBlock
                rsvp={rsvp}
                styles={{
                  wrapperClass:
                    "space-y-4 rounded-3xl border border-[#D5B883]/25 bg-[#1B1714] p-6 sm:p-8",
                  inputClass:
                    "w-full rounded-xl border border-[#D5B883]/20 bg-[#231E1A] px-4 py-3 text-sm text-[#F5EFE6] outline-none focus:border-[#D5B883]",
                  buttonClass:
                    "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D5B883] py-3.5 text-sm font-semibold text-[#1B1714] transition hover:bg-[#E1C999]",
                  cardClass:
                    "inv-stagger-item flex gap-3.5 rounded-2xl border border-[#D5B883]/20 bg-[#1B1714] p-5",
                  avatarClass:
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D5B883] text-sm font-bold text-[#1B1714]",
                  mutedClass: "text-[#B8A99A]",
                }}
              />
            </div>
          </section>

          <footer className="inv-footer-section bg-[#15120F] px-4 py-14 text-center">
            <h3 className="inv-footer-item font-script text-4xl text-[#D5B883]">
              Terima Kasih
            </h3>
            <p className="inv-footer-item mt-2 font-editorial text-lg text-[#F5EFE6]">
              {invitation.groomName} &amp; {invitation.brideName}
            </p>
          </footer>
        </div>
      )}
    </div>
  );
}
