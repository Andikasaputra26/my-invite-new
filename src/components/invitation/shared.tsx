"use client";

import React from "react";
import { Send } from "lucide-react";
import type { InvitationConfig, RsvpEntry } from "@/lib/types";

export interface CountdownState {
  d: number;
  h: number;
  m: number;
  s: number;
  passed: boolean;
}

export interface RsvpBlockTheme {
  wrapperClass: string;
  inputClass: string;
  buttonClass: string;
  cardClass: string;
  avatarClass: string;
  mutedClass: string;
}

export interface RsvpProps {
  rsvps: RsvpEntry[];
  rsvpName: string;
  onNameChange: (val: string) => void;
  rsvpAttendance: "Hadir" | "Tidak Hadir" | "Ragu-ragu";
  onAttendanceChange: (val: "Hadir" | "Tidak Hadir" | "Ragu-ragu") => void;
  rsvpCount: number;
  onCountChange: (val: number) => void;
  rsvpMessage: string;
  onMessageChange: (val: string) => void;
  rsvpNotice: string;
  onSubmit: (e: React.FormEvent) => void;
}

export interface InvitationTemplateProps {
  invitation: InvitationConfig;
  guestName?: string;
  displayGuest: string;
  opened: boolean;
  previewMode?: boolean;
  onOpenInvitation: () => void;
  countdown: CountdownState;
  googleMapsHref: string;
  copiedIdx: number | null;
  onCopyAccount: (text: string, idx: number) => void;
  onOpenLightbox: (photo: { url: string; caption: string }) => void;
  rsvp: RsvpProps;
}

export function formatIndoDate(dateStr: string): string {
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

export function RsvpGuestbookBlock({
  rsvp,
  styles,
}: {
  rsvp: RsvpProps;
  styles: RsvpBlockTheme;
}) {
  return (
    <>
      <form onSubmit={rsvp.onSubmit} className={styles.wrapperClass}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
              Nama Tamu
            </label>
            <input
              type="text"
              value={rsvp.rsvpName}
              onChange={(e) => rsvp.onNameChange(e.target.value)}
              placeholder="Nama lengkap Anda"
              className={styles.inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
              Konfirmasi Kehadiran
            </label>
            <select
              value={rsvp.rsvpAttendance}
              onChange={(e) =>
                rsvp.onAttendanceChange(
                  e.target.value as "Hadir" | "Tidak Hadir" | "Ragu-ragu"
                )
              }
              className={styles.inputClass}
            >
              <option value="Hadir">InsyaAllah Hadir</option>
              <option value="Ragu-ragu">Masih Ragu-ragu</option>
              <option value="Tidak Hadir">Berhalangan Hadir</option>
            </select>
          </div>
        </div>

        {rsvp.rsvpAttendance === "Hadir" && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider opacity-80">
              Jumlah Tamu
            </label>
            <select
              value={rsvp.rsvpCount}
              onChange={(e) => rsvp.onCountChange(Number(e.target.value))}
              className={styles.inputClass}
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
            value={rsvp.rsvpMessage}
            onChange={(e) => rsvp.onMessageChange(e.target.value)}
            rows={3}
            placeholder="Tuliskan doa terbaik untuk kedua mempelai..."
            className={`${styles.inputClass} resize-none`}
          />
        </div>

        {rsvp.rsvpNotice && (
          <p className="rounded-xl bg-emerald-500/15 px-4 py-2.5 text-xs font-medium text-emerald-400">
            {rsvp.rsvpNotice}
          </p>
        )}

        <button type="submit" className={styles.buttonClass}>
          <Send className="h-4 w-4" />
          <span>Kirim Ucapan</span>
        </button>
      </form>

      <div className="inv-stagger-group mt-8 space-y-4">
        {rsvp.rsvps.map((entry) => (
          <div key={entry.id} className={styles.cardClass}>
            <div className={styles.avatarClass}>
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
              <p className={`mt-1.5 break-words text-sm leading-relaxed ${styles.mutedClass}`}>
                {entry.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
