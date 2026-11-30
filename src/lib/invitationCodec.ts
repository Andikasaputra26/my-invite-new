import { TEMPLATES } from "./constants";
import type { InvitationConfig, SharedInvitationPayload } from "./types";

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof window !== "undefined"
      ? window.btoa(binary)
      : Buffer.from(bytes).toString("base64");
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  if (typeof window !== "undefined") {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(base64, "base64"));
}

export function encodeInvitationPayload(inv: InvitationConfig): string {
  const payload: SharedInvitationPayload = {
    v: 1,
    tk: inv.themeKey,
    tn: inv.templateName,
    tl: inv.title,
    gn: inv.groomName,
    gf: inv.groomFullName,
    gp: inv.groomParents,
    gi: inv.groomInstagram,
    gph: inv.groomPhoto,
    bn: inv.brideName,
    bf: inv.brideFullName,
    bp: inv.brideParents,
    bi: inv.brideInstagram,
    bph: inv.bridePhoto,
    cp: inv.coverPhoto,
    hp: inv.heroPhoto,
    qt: inv.quoteText,
    qs: inv.quoteSource,
    ad: inv.akadDate,
    at: inv.akadTime,
    av: inv.akadVenue,
    aa: inv.akadAddress,
    rd: inv.resepsiDate,
    rt: inv.resepsiTime,
    rv: inv.resepsiVenue,
    ra: inv.resepsiAddress,
    mu: inv.mapsUrl,
    gl: inv.gallery,
    ls: inv.loveStory,
    ga: inv.giftAccounts,
    mt: inv.musicTrack,
    ma: inv.musicAutoplay,
  };

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return toBase64Url(bytes);
}

export function decodeInvitationPayload(encoded: string): InvitationConfig | null {
  try {
    const clean = decodeURIComponent(encoded).trim();
    if (!clean) return null;
    const bytes = fromBase64Url(clean);
    const json = new TextDecoder().decode(bytes);
    const p = JSON.parse(json) as Partial<SharedInvitationPayload>;

    if (!p || typeof p !== "object" || !p.gn || !p.bn) {
      return null;
    }

    const matchedTemplate =
      TEMPLATES.find((t) => t.themeKey === p.tk) || TEMPLATES[0];

    return {
      id: `shared-${clean.slice(0, 12)}`,
      ownerId: "shared",
      templateId: matchedTemplate.id,
      templateSlug: matchedTemplate.slug,
      templateName: p.tn || matchedTemplate.name,
      themeKey: p.tk || matchedTemplate.themeKey,
      packageTier: matchedTemplate.packageTier,
      title: p.tl || `Pernikahan ${p.gn} & ${p.bn}`,
      groomName: p.gn,
      groomFullName: p.gf || p.gn,
      groomParents: p.gp || "",
      groomInstagram: p.gi || "",
      groomPhoto: p.gph || matchedTemplate.previewImage,
      brideName: p.bn,
      brideFullName: p.bf || p.bn,
      brideParents: p.bp || "",
      brideInstagram: p.bi || "",
      bridePhoto: p.bph || matchedTemplate.previewImage,
      coverPhoto: p.cp || matchedTemplate.previewImage,
      heroPhoto: p.hp || p.cp || matchedTemplate.previewImage,
      quoteText: p.qt || "",
      quoteSource: p.qs || "",
      akadDate: p.ad || "2027-06-20",
      akadTime: p.at || "08:00 - 10:00 WIB",
      akadVenue: p.av || "",
      akadAddress: p.aa || "",
      resepsiDate: p.rd || p.ad || "2027-06-20",
      resepsiTime: p.rt || "11:00 - 15:00 WIB",
      resepsiVenue: p.rv || p.av || "",
      resepsiAddress: p.ra || p.aa || "",
      mapsUrl: p.mu || "",
      gallery: Array.isArray(p.gl) ? p.gl : [],
      loveStory: Array.isArray(p.ls) ? p.ls : [],
      giftAccounts: Array.isArray(p.ga) ? p.ga : [],
      musicTrack: p.mt || "romantic-piano",
      musicAutoplay: p.ma !== false,
      guests: [],
      createdAt: "",
      updatedAt: "",
    };
  } catch {
    return null;
  }
}

export function buildPublicInvitationPath(
  inv: InvitationConfig,
  guestName?: string
): string {
  const token = encodeInvitationPayload(inv);
  const base = `/u/${token}`;
  if (guestName && guestName.trim()) {
    return `${base}?to=${encodeURIComponent(guestName.trim())}`;
  }
  return base;
}
