import type { InvitationConfig, PackageTier, TemplateItem, ThemeKey } from "./types";

export interface PackagePlan {
  id: PackageTier;
  name: PackageTier;
  tagline: string;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  features: string[];
}

export const PACKAGES: PackagePlan[] = [
  {
    id: "Basic",
    name: "Basic",
    tagline: "Untuk perayaan hangat, ringkas, dan tetap berkelas",
    price: 150000,
    features: [
      "Akses penuh editor kustomisasi undangan",
      "Tautan undangan mandiri (/u/...) + parameter ?to=Tamu",
      "Detail Akad & Resepsi + hitung mundur acara",
      "Galeri foto kenangan & navigasi Google Maps",
      "Formulir ucapan & konfirmasi kehadiran (RSVP)",
    ],
  },
  {
    id: "Standard",
    name: "Standard",
    tagline: "Pilihan favorit pasangan dengan cerita cinta & musik",
    price: 250000,
    originalPrice: 312500,
    popular: true,
    features: [
      "Semua fitur paket Basic",
      "Timeline kisah cinta (Love Story)",
      "Musik latar pilihan + kontrol autoplay",
      "Pengelola daftar tamu & generator link WhatsApp",
      "Simpan draf & edit data kapan saja",
    ],
  },
  {
    id: "Premium",
    name: "Premium",
    tagline: "Paket lengkap dengan amplop digital & tema eksklusif",
    price: 350000,
    originalPrice: 437500,
    features: [
      "Semua fitur paket Standard",
      "Amplop digital (rekening bank & e-wallet)",
      "Kutipan ayat / doa & galeri foto lebih leluasa",
      "4 pilihan tema premium siap ganti instan",
      "Dukungan konsultasi prioritas WhatsApp",
    ],
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: "tpl-elegant-ivory",
    slug: "elegant-ivory",
    name: "Ivory Champagne",
    themeKey: "elegant",
    category: "Luxury Minimalist",
    description:
      "Nuansa ivory champagne dengan aksen rose gold yang lembut, tipografi editorial kaligrafi, dan kartu profil elegan.",
    previewImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    price: 250000,
    packageTier: "Standard",
    badge: "Terlaris",
    features: [
      "Hero editorial & cover nama tamu",
      "Hitung mundur real-time",
      "Story timeline & galeri masonry",
      "Amplop digital & musik latar",
    ],
  },
  {
    id: "tpl-modern-noir",
    slug: "modern-noir",
    name: "Obsidian Noir",
    themeKey: "modern",
    category: "Modern Editorial",
    description:
      "Estetika monokrom kontemporer dengan kontras tajam, tipografi bersih, dan layout grid berkarakter majalah.",
    previewImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    price: 350000,
    packageTier: "Premium",
    badge: "Eksklusif",
    features: [
      "Tampilan dark editorial berkelas",
      "Animasi transisi halus",
      "Peta lokasi interaktif",
      "Amplop digital multi rekening",
    ],
  },
  {
    id: "tpl-floral-blush",
    slug: "floral-blush",
    name: "Botanical Blush",
    themeKey: "floral",
    category: "Romantic Floral",
    description:
      "Sentuhan kelopak bunga pastel romantis yang hangat dan manis, ideal untuk konsep garden party atau akad intim.",
    previewImage:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    price: 150000,
    packageTier: "Basic",
    badge: "Favorit",
    features: [
      "Palet blush & sage botanical",
      "Kartu mempelai responsif",
      "Daftar acara Akad & Resepsi",
      "Ucapan & doa tamu langsung",
    ],
  },
  {
    id: "tpl-classic-gold",
    slug: "classic-gold",
    name: "Royal Heritage Gold",
    themeKey: "classic",
    category: "Classic Timeless",
    description:
      "Gaya klasik berbingkai emas hangat dengan nuansa sakral yang tak lekang oleh waktu untuk momen agung Anda.",
    previewImage:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
    price: 350000,
    packageTier: "Premium",
    badge: "Premium",
    features: [
      "Ornamen bingkai emas klasik",
      "Kutipan ayat & kisah cinta",
      "Musik latar & galeri foto",
      "Gift cashless sekali salin",
    ],
  },
];

export const PAYMENT_METHODS = [
  {
    id: "qris",
    label: "QRIS Instan (GoPay / OVO / DANA / ShopeePay)",
    detail: "Aktivasi langsung otomatis ke akun Undangan Saya",
  },
  {
    id: "bca",
    label: "Transfer Bank BCA",
    detail: "1234-5678-90 a.n. Undangan Digital Studio",
  },
  {
    id: "mandiri",
    label: "Transfer Bank Mandiri",
    detail: "0987-6543-21 a.n. Undangan Digital Studio",
  },
];

export const MUSIC_TRACKS = [
  {
    id: "romantic-piano",
    label: "Romantic Piano Serenade",
    src: "/audio/romantic-piano.wav",
    mood: "Lembut & Elegan",
  },
  {
    id: "acoustic-breeze",
    label: "Acoustic Morning Breeze",
    src: "/audio/acoustic-breeze.wav",
    mood: "Hangat & Intim",
  },
  {
    id: "classical-strings",
    label: "Classical Strings Prelude",
    src: "/audio/classical-strings.wav",
    mood: "Megah & Klasik",
  },
  {
    id: "garden-harp",
    label: "Garden Harp Reverie",
    src: "/audio/garden-harp.wav",
    mood: "Romantis & Floral",
  },
];

export const THEME_STYLES: Record<
  ThemeKey,
  {
    label: string;
    pageBg: string;
    surfaceBg: string;
    cardBg: string;
    textPrimary: string;
    textMuted: string;
    accentText: string;
    accentBg: string;
    accentButton: string;
    borderClass: string;
    badgeClass: string;
    heroOverlay: string;
  }
> = {
  elegant: {
    label: "Ivory Champagne",
    pageBg: "bg-[#faf7f2] text-[#2c2520]",
    surfaceBg: "bg-[#f3ece2]",
    cardBg: "bg-white/95 border-[#e6dccf]",
    textPrimary: "text-[#2c2520]",
    textMuted: "text-[#6b5e54]",
    accentText: "text-[#9c6b4e]",
    accentBg: "bg-[#9c6b4e]",
    accentButton:
      "bg-gradient-to-r from-[#9c6b4e] to-[#b8866b] text-white hover:opacity-95",
    borderClass: "border-[#e6dccf]",
    badgeClass: "bg-[#f4e8dd] text-[#845338] border-[#e2cbb7]",
    heroOverlay: "from-[#1e1713]/75 via-[#2c211b]/45 to-[#1e1713]/80",
  },
  modern: {
    label: "Obsidian Noir",
    pageBg: "bg-[#0d0e12] text-zinc-100",
    surfaceBg: "bg-[#15171e]",
    cardBg: "bg-[#1a1d26]/95 border-zinc-800",
    textPrimary: "text-zinc-100",
    textMuted: "text-zinc-400",
    accentText: "text-amber-300",
    accentBg: "bg-amber-400",
    accentButton:
      "bg-gradient-to-r from-amber-300 to-yellow-500 text-zinc-950 hover:opacity-95",
    borderClass: "border-zinc-800",
    badgeClass: "bg-zinc-800 text-amber-300 border-zinc-700",
    heroOverlay: "from-black/85 via-zinc-950/60 to-black/85",
  },
  floral: {
    label: "Botanical Blush",
    pageBg: "bg-[#fff8f9] text-[#3a252c]",
    surfaceBg: "bg-[#fdf0f3]",
    cardBg: "bg-white/95 border-rose-200/80",
    textPrimary: "text-[#3a252c]",
    textMuted: "text-[#7a5762]",
    accentText: "text-rose-600",
    accentBg: "bg-rose-500",
    accentButton:
      "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-95",
    borderClass: "border-rose-200",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    heroOverlay: "from-[#2d161f]/75 via-[#43202c]/40 to-[#2d161f]/80",
  },
  classic: {
    label: "Royal Heritage Gold",
    pageBg: "bg-[#15120d] text-[#f5ecd9]",
    surfaceBg: "bg-[#1f1a12]",
    cardBg: "bg-[#262016]/95 border-[#5a4728]",
    textPrimary: "text-[#f5ecd9]",
    textMuted: "text-[#c7b799]",
    accentText: "text-[#e4be6d]",
    accentBg: "bg-[#d4a84f]",
    accentButton:
      "bg-gradient-to-r from-[#c89b3c] to-[#e4be6d] text-[#1c1509] hover:opacity-95",
    borderClass: "border-[#5a4728]",
    badgeClass: "bg-[#312819] text-[#e4be6d] border-[#6b542f]",
    heroOverlay: "from-[#120d06]/85 via-[#21180b]/55 to-[#120d06]/85",
  },
};

export function createDefaultInvitationConfig(
  template: TemplateItem,
  ownerId: string,
  overrides?: Partial<InvitationConfig>
): InvitationConfig {
  const now = new Date().toISOString();
  return {
    id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ownerId,
    templateId: template.id,
    templateSlug: template.slug,
    templateName: template.name,
    themeKey: template.themeKey,
    packageTier: template.packageTier,
    title: "Pernikahan Rizky & Anisa",
    groomName: "Rizky",
    groomFullName: "Rizky Santoso, S.T.",
    groomParents: "Putra pertama dari Bpk. H. Ahmad Santoso & Ibu Hj. Siti Nurhaliza",
    groomInstagram: "@rizkysantoso",
    groomPhoto:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
    brideName: "Anisa",
    brideFullName: "Anisa Putri Wardani, S.Pd.",
    brideParents: "Putri pertama dari Bpk. Dr. H. Bambang Wijaya & Ibu Hj. Dewi Kusuma",
    brideInstagram: "@anisaputriw",
    bridePhoto:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
    coverPhoto:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
    heroPhoto:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
    quoteText:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    quoteSource: "QS. Ar-Rum : 21",
    akadDate: "2027-06-20",
    akadTime: "08:00 - 10:00 WIB",
    akadVenue: "Masjid Agung Al-Azhar",
    akadAddress: "Jl. Sisingamangaraja No. 1, Kebayoran Baru, Jakarta Selatan",
    resepsiDate: "2027-06-20",
    resepsiTime: "11:00 - 15:00 WIB",
    resepsiVenue: "Grand Ballroom Kempinski",
    resepsiAddress: "Jl. M.H. Thamrin No. 1, Menteng, Jakarta Pusat",
    mapsUrl: "https://maps.google.com/?q=Bundaran+HI+Jakarta",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        caption: "Momen Lamaran",
      },
      {
        url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
        caption: "Prewedding Outdoor",
      },
      {
        url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
        caption: "Senja Bersama",
      },
      {
        url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
        caption: "Janji Setia",
      },
    ],
    loveStory: [
      {
        date: "Juni 2022",
        title: "Pertemuan Pertama",
        story:
          "Berawal dari sebuah acara komunitas desain di Jakarta, percakapan singkat tentang kopi dan arsitektur membuka awal kisah kami.",
      },
      {
        date: "Desember 2024",
        title: "Komitmen Serius",
        story:
          "Setelah melewati berbagai cerita dan perjalanan bersama, kami sepakat untuk melangkah menuju jenjang yang lebih sakral.",
      },
      {
        date: "Januari 2026",
        title: "Lamaran Keluarga",
        story:
          "Dengan restu kedua orang tua, dua keluarga bersatu dalam hangatnya acara khitbah untuk menyatukan langkah kami.",
      },
    ],
    giftAccounts: [
      {
        bank: "Bank BCA",
        accountNumber: "8720192837",
        accountName: "Rizky Santoso",
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "132009182736",
        accountName: "Anisa Putri Wardani",
      },
    ],
    musicTrack: "romantic-piano",
    musicAutoplay: true,
    guests: [
      {
        id: "guest-1",
        name: "Budi Santoso & Keluarga",
        group: "Keluarga",
        whatsapp: "6281234567890",
      },
      {
        id: "guest-2",
        name: "Nadia Putri",
        group: "Sahabat",
        whatsapp: "6281298765432",
      },
    ],
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
