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
    price: 39000,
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
    price: 75000,
    originalPrice: 100000,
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
    price: 149000,
    originalPrice: 200000,
    features: [
      "Semua fitur paket Standard",
      "Amplop digital (rekening bank & e-wallet)",
      "Kutipan ayat / doa & galeri foto lebih leluasa",
      "5 pilihan tema premium siap ganti instan",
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
    category: "Botanical Valley",
    description:
      "Nuansa sage & mint lembut bergaya cat air lembah, bingkai scalloped crest, potret split-screen 61/39, serta palet dress code pastel.",
    previewImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    packageTier: "Standard",
    badge: "Terlaris",
    features: [
      "Cover pemandangan lembah & gerbang tombol pill",
      "Potret split-screen sticky (desktop) & scalloped frame",
      "Galeri karusel 2-baris, jadwal + 20 warna dress code",
      "RSVP, Wedding Wishes card, & E-Angpao tab",
    ],
  },
  {
    id: "tpl-modern-noir",
    slug: "modern-noir",
    name: "Obsidian Noir",
    themeKey: "modern",
    category: "Toile Classic Blue",
    description:
      "Nuansa slate ice blue bergaya toile-de-jouy dengan tirai klasik, kaligrafi MonteCarlo, galeri strip, dress code pastel, RSVP, E-Angpao, & Live Streaming.",
    previewImage:
      "https://media.viding.co/dmlkaW5nIGNvIGltYWdlIHByb3h5IGJ5IGZseS5pbw/rs:auto:720:0:1/g:no/aHR0cHM6Ly9wZXRyYS52aWRpbmcuY28vdGVtcGxhdGVzL1RoZW1lXzE1OV9QcmV2aWV3LmpwZWc.webp",
    packageTier: "Premium",
    badge: "Eksklusif",
    features: [
      "Cover latar hutan toile & tirai klasik",
      "Bingkai oval tirai dengan buket mawar & lili",
      "Countdown oval, galeri strip, & 20 warna dress code",
      "RSVP, Wedding Wishes, E-Angpao, & Live Streaming",
    ],
  },
  {
    id: "tpl-floral-blush",
    slug: "floral-blush",
    name: "Botanical Blush",
    themeKey: "floral",
    category: "Java Maroon 3D",
    description:
      "Nuansa royal maroon & taupe sepia bergaya adat Jawa 3D lengkap dengan gunungan wayang, mega mendung, arch Akad & Resepsi, 3 variasi galeri, RSVP modal, & amplop kartu ATM.",
    previewImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    packageTier: "Basic",
    badge: "Favorit",
    features: [
      "Cover gerbang gunungan wayang & bunga berayun 3D",
      "Bingkai arch krem & seksi hitung mundur royal maroon",
      "3 variasi galeri (Our Moment, Our Memories, Galeri Foto)",
      "Modal ucapan RSVP & kartu amplop digital metalik",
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
    packageTier: "Premium",
    badge: "Premium",
    features: [
      "Ornamen bingkai emas klasik",
      "Kutipan ayat & kisah cinta",
      "Musik latar & galeri foto",
      "Gift cashless sekali salin",
    ],
  },
  {
    id: "tpl-regency-chateau",
    slug: "regency-chateau",
    name: "Regency Chateau",
    themeKey: "garden",
    category: "European Garden",
    description:
      "Nuansa ivory chateau bergaya Regency dengan amplop wax seal emas, renda botani, arsitektur klasik, serta tata letak split-screen romantis.",
    previewImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    packageTier: "Premium",
    badge: "Terbaru",
    features: [
      "Cover amplop lipat & segel lilin emas",
      "Split-screen potret sticky (desktop)",
      "Ilustrasi gereja/taman, dress code, & galeri 2×2",
      "Kartu RSVP & Wishes bergaya batu alabaster",
    ],
  },
];

export const PAYMENT_METHODS = [
  {
    id: "klikqris",
    label: "KlikQRIS — Scan Barcode QRIS Dinamis",
    detail:
      "Mendukung GoPay, OVO, DANA, ShopeePay, LinkAja, BCA Mobile, Mandiri Livin', BRI, & seluruh e-wallet / m-banking Indonesia.",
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
    pageBg: "bg-[#E5F6F3] text-[#1E1F1E]",
    surfaceBg: "bg-[#9CB29E]",
    cardBg: "bg-[#E5F6F3] border-[#9CB29E]/40",
    textPrimary: "text-[#1E1F1E]",
    textMuted: "text-[#4B5B40]",
    accentText: "text-[#4B5B40]",
    accentBg: "bg-[#4B5B40]",
    accentButton:
      "bg-[#4B5B40] text-white hover:bg-[#3B4932]",
    borderClass: "border-[#9CB29E]",
    badgeClass: "bg-[#E5F6F3] text-[#4B5B40] border-[#9CB29E]",
    heroOverlay: "from-[#1E261E]/75 via-[#4B5B40]/35 to-[#1E261E]/80",
  },
  modern: {
    label: "Obsidian Noir",
    pageBg: "bg-[#DAE3E9] text-[#1E1F1E]",
    surfaceBg: "bg-white",
    cardBg: "bg-white border-[#548396]/25",
    textPrimary: "text-[#1E1F1E]",
    textMuted: "text-[#548396]",
    accentText: "text-[#548396]",
    accentBg: "bg-[#548396]",
    accentButton:
      "bg-[#548396] text-white hover:bg-[#436C7D]",
    borderClass: "border-[#548396]/30",
    badgeClass: "bg-[#DAE3E9] text-[#548396] border-[#548396]/30",
    heroOverlay: "from-[#1E2B33]/75 via-[#548396]/35 to-[#1E2B33]/80",
  },
  floral: {
    label: "Botanical Blush",
    pageBg: "bg-[#BDABA6] text-[#51260A]",
    surfaceBg: "bg-[#FAF1E4]",
    cardBg: "bg-white border-[#550B18]/25",
    textPrimary: "text-[#51260A]",
    textMuted: "text-[#51260A]/75",
    accentText: "text-[#550B18]",
    accentBg: "bg-[#550B18]",
    accentButton:
      "bg-[#550B18] text-white hover:bg-[#6E1222]",
    borderClass: "border-[#550B18]/30",
    badgeClass: "bg-[#FAF1E4] text-[#550B18] border-[#550B18]/30",
    heroOverlay: "from-[#3B0610]/75 via-[#550B18]/40 to-[#29050B]/80",
  },
  classic: {
    label: "Royal Heritage Gold",
    pageBg: "bg-[#1B1714] text-[#F5EFE6]",
    surfaceBg: "bg-[#231E1A]",
    cardBg: "bg-[#26201B] border-[#D5B883]/20",
    textPrimary: "text-[#F5EFE6]",
    textMuted: "text-[#B8A99A]",
    accentText: "text-[#D5B883]",
    accentBg: "bg-[#D5B883]",
    accentButton:
      "bg-[#D5B883] text-[#1B1714] hover:bg-[#E1C999]",
    borderClass: "border-[#D5B883]/25",
    badgeClass: "bg-[#2D261F] text-[#D5B883] border-[#D5B883]/30",
    heroOverlay: "from-[#14110E]/85 via-[#1B1714]/55 to-[#14110E]/90",
  },
  garden: {
    label: "Regency Chateau",
    pageBg: "bg-[#F6F5F0] text-[#3C5548]",
    surfaceBg: "bg-[#DFDFDD]/85",
    cardBg: "bg-[#DFDFDD]/85 border-[#3C5548]/25",
    textPrimary: "text-[#3C5548]",
    textMuted: "text-[#587264]",
    accentText: "text-[#3C5548]",
    accentBg: "bg-[#3C5548]",
    accentButton:
      "bg-[#3C5548] text-white hover:bg-[#2F4439]",
    borderClass: "border-[#3C5548]/25",
    badgeClass: "bg-[#DFDFDD] text-[#3C5548] border-[#3C5548]/25",
    heroOverlay: "from-[#2E4237]/75 via-[#3C5548]/35 to-[#2E4237]/80",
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

export interface PackagePermissions {
  allowThemeSwitch: boolean;
  allowLoveStory: boolean;
  allowMusic: boolean;
  allowDigitalGift: boolean;
  allowGuestListManager: boolean;
}

export function getPackagePermissions(tier?: PackageTier): PackagePermissions {
  switch (tier) {
    case "Premium":
      return {
        allowThemeSwitch: true,
        allowLoveStory: true,
        allowMusic: true,
        allowDigitalGift: true,
        allowGuestListManager: true,
      };
    case "Standard":
      return {
        allowThemeSwitch: false,
        allowLoveStory: true,
        allowMusic: true,
        allowDigitalGift: false,
        allowGuestListManager: true,
      };
    case "Basic":
    default:
      return {
        allowThemeSwitch: false,
        allowLoveStory: false,
        allowMusic: false,
        allowDigitalGift: false,
        allowGuestListManager: false,
      };
  }
}

export function getPackageByTier(tier: PackageTier): PackagePlan {
  return PACKAGES.find((p) => p.id === tier) || PACKAGES[1];
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
