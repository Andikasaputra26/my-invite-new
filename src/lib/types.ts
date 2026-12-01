export type ThemeKey = "elegant" | "modern" | "floral" | "classic";

export type PackageTier = "Basic" | "Standard" | "Premium";

export interface LocalUser {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  password: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
}

export interface TemplateItem {
  id: string;
  slug: string;
  name: string;
  themeKey: ThemeKey;
  category: string;
  description: string;
  previewImage: string;
  price: number;
  packageTier: PackageTier;
  features: string[];
  badge?: string;
}

export interface GalleryItem {
  url: string;
  caption: string;
}

export interface LoveStoryItem {
  date: string;
  title: string;
  story: string;
}

export interface GiftAccount {
  bank: string;
  accountNumber: string;
  accountName: string;
}

export interface GuestItem {
  id: string;
  name: string;
  group: string;
  whatsapp: string;
}

export interface RsvpEntry {
  id: string;
  guestName: string;
  attendance: "Hadir" | "Tidak Hadir" | "Ragu-ragu";
  guestsCount: number;
  message: string;
  createdAt: string;
}

export interface InvitationConfig {
  id: string;
  ownerId: string;
  templateId: string;
  templateSlug: string;
  templateName: string;
  themeKey: ThemeKey;
  packageTier: PackageTier;
  title: string;
  groomName: string;
  groomFullName: string;
  groomParents: string;
  groomInstagram: string;
  groomPhoto: string;
  brideName: string;
  brideFullName: string;
  brideParents: string;
  brideInstagram: string;
  bridePhoto: string;
  coverPhoto: string;
  heroPhoto: string;
  quoteText: string;
  quoteSource: string;
  akadDate: string;
  akadTime: string;
  akadVenue: string;
  akadAddress: string;
  resepsiDate: string;
  resepsiTime: string;
  resepsiVenue: string;
  resepsiAddress: string;
  mapsUrl: string;
  gallery: GalleryItem[];
  loveStory: LoveStoryItem[];
  giftAccounts: GiftAccount[];
  musicTrack: string;
  musicAutoplay: boolean;
  guests: GuestItem[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Compact payload encoded inside `/u/[data]` so shared links stay clean,
 * self-contained, and work across any browser without a database.
 */
export interface SharedInvitationPayload {
  v: 1;
  tk: ThemeKey;
  tn: string;
  tl: string;
  gn: string;
  gf: string;
  gp: string;
  gi: string;
  gph: string;
  bn: string;
  bf: string;
  bp: string;
  bi: string;
  bph: string;
  cp: string;
  hp: string;
  qt: string;
  qs: string;
  ad: string;
  at: string;
  av: string;
  aa: string;
  rd: string;
  rt: string;
  rv: string;
  ra: string;
  mu: string;
  gl: GalleryItem[];
  ls: LoveStoryItem[];
  ga: GiftAccount[];
  mt: string;
  ma: boolean;
}

export type OrderStatus = "PENDING" | "SUCCESS" | "EXPIRED";

export interface OrderRecord {
  orderId: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  groomName: string;
  brideName: string;
  templateId: string;
  templateSlug: string;
  templateName: string;
  packageTier: PackageTier;
  amount: number;
  amountUniq: number;
  totalAmount: number;
  paymentMethod: "klikqris";
  status: OrderStatus;
  qrisUrl?: string;
  qrisImage?: string;
  qrisString?: string;
  merchantName?: string;
  expiredAt?: string;
  paidAt?: string | null;
  gatewayMode?: "live" | "fallback";
  gatewayMessage?: string;
  createdAt: string;
  updatedAt: string;
}
