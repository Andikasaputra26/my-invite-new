module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/constants.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MUSIC_TRACKS",
    ()=>MUSIC_TRACKS,
    "PACKAGES",
    ()=>PACKAGES,
    "PAYMENT_METHODS",
    ()=>PAYMENT_METHODS,
    "TEMPLATES",
    ()=>TEMPLATES,
    "THEME_STYLES",
    ()=>THEME_STYLES,
    "createDefaultInvitationConfig",
    ()=>createDefaultInvitationConfig,
    "formatRupiah",
    ()=>formatRupiah
]);
const PACKAGES = [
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
            "Formulir ucapan & konfirmasi kehadiran (RSVP)"
        ]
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
            "Simpan draf & edit data kapan saja"
        ]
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
            "Dukungan konsultasi prioritas WhatsApp"
        ]
    }
];
const TEMPLATES = [
    {
        id: "tpl-elegant-ivory",
        slug: "elegant-ivory",
        name: "Ivory Champagne",
        themeKey: "elegant",
        category: "Luxury Minimalist",
        description: "Nuansa ivory champagne dengan aksen rose gold yang lembut, tipografi editorial kaligrafi, dan kartu profil elegan.",
        previewImage: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
        price: 250000,
        packageTier: "Standard",
        badge: "Terlaris",
        features: [
            "Hero editorial & cover nama tamu",
            "Hitung mundur real-time",
            "Story timeline & galeri masonry",
            "Amplop digital & musik latar"
        ]
    },
    {
        id: "tpl-modern-noir",
        slug: "modern-noir",
        name: "Obsidian Noir",
        themeKey: "modern",
        category: "Modern Editorial",
        description: "Estetika monokrom kontemporer dengan kontras tajam, tipografi bersih, dan layout grid berkarakter majalah.",
        previewImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
        price: 350000,
        packageTier: "Premium",
        badge: "Eksklusif",
        features: [
            "Tampilan dark editorial berkelas",
            "Animasi transisi halus",
            "Peta lokasi interaktif",
            "Amplop digital multi rekening"
        ]
    },
    {
        id: "tpl-floral-blush",
        slug: "floral-blush",
        name: "Botanical Blush",
        themeKey: "floral",
        category: "Romantic Floral",
        description: "Sentuhan kelopak bunga pastel romantis yang hangat dan manis, ideal untuk konsep garden party atau akad intim.",
        previewImage: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
        price: 150000,
        packageTier: "Basic",
        badge: "Favorit",
        features: [
            "Palet blush & sage botanical",
            "Kartu mempelai responsif",
            "Daftar acara Akad & Resepsi",
            "Ucapan & doa tamu langsung"
        ]
    },
    {
        id: "tpl-classic-gold",
        slug: "classic-gold",
        name: "Royal Heritage Gold",
        themeKey: "classic",
        category: "Classic Timeless",
        description: "Gaya klasik berbingkai emas hangat dengan nuansa sakral yang tak lekang oleh waktu untuk momen agung Anda.",
        previewImage: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
        price: 350000,
        packageTier: "Premium",
        badge: "Premium",
        features: [
            "Ornamen bingkai emas klasik",
            "Kutipan ayat & kisah cinta",
            "Musik latar & galeri foto",
            "Gift cashless sekali salin"
        ]
    }
];
const PAYMENT_METHODS = [
    {
        id: "klikqris",
        label: "KlikQRIS — Scan Barcode QRIS Dinamis",
        detail: "Mendukung GoPay, OVO, DANA, ShopeePay, LinkAja, BCA Mobile, Mandiri Livin', BRI, & seluruh e-wallet / m-banking Indonesia."
    }
];
const MUSIC_TRACKS = [
    {
        id: "romantic-piano",
        label: "Romantic Piano Serenade",
        src: "/audio/romantic-piano.wav",
        mood: "Lembut & Elegan"
    },
    {
        id: "acoustic-breeze",
        label: "Acoustic Morning Breeze",
        src: "/audio/acoustic-breeze.wav",
        mood: "Hangat & Intim"
    },
    {
        id: "classical-strings",
        label: "Classical Strings Prelude",
        src: "/audio/classical-strings.wav",
        mood: "Megah & Klasik"
    },
    {
        id: "garden-harp",
        label: "Garden Harp Reverie",
        src: "/audio/garden-harp.wav",
        mood: "Romantis & Floral"
    }
];
const THEME_STYLES = {
    elegant: {
        label: "Ivory Champagne",
        pageBg: "bg-[#faf7f2] text-[#2c2520]",
        surfaceBg: "bg-[#f3ece2]",
        cardBg: "bg-white/95 border-[#e6dccf]",
        textPrimary: "text-[#2c2520]",
        textMuted: "text-[#6b5e54]",
        accentText: "text-[#9c6b4e]",
        accentBg: "bg-[#9c6b4e]",
        accentButton: "bg-gradient-to-r from-[#9c6b4e] to-[#b8866b] text-white hover:opacity-95",
        borderClass: "border-[#e6dccf]",
        badgeClass: "bg-[#f4e8dd] text-[#845338] border-[#e2cbb7]",
        heroOverlay: "from-[#1e1713]/75 via-[#2c211b]/45 to-[#1e1713]/80"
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
        accentButton: "bg-gradient-to-r from-amber-300 to-yellow-500 text-zinc-950 hover:opacity-95",
        borderClass: "border-zinc-800",
        badgeClass: "bg-zinc-800 text-amber-300 border-zinc-700",
        heroOverlay: "from-black/85 via-zinc-950/60 to-black/85"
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
        accentButton: "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-95",
        borderClass: "border-rose-200",
        badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
        heroOverlay: "from-[#2d161f]/75 via-[#43202c]/40 to-[#2d161f]/80"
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
        accentButton: "bg-gradient-to-r from-[#c89b3c] to-[#e4be6d] text-[#1c1509] hover:opacity-95",
        borderClass: "border-[#5a4728]",
        badgeClass: "bg-[#312819] text-[#e4be6d] border-[#6b542f]",
        heroOverlay: "from-[#120d06]/85 via-[#21180b]/55 to-[#120d06]/85"
    }
};
function createDefaultInvitationConfig(template, ownerId, overrides) {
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
        groomPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
        brideName: "Anisa",
        brideFullName: "Anisa Putri Wardani, S.Pd.",
        brideParents: "Putri pertama dari Bpk. Dr. H. Bambang Wijaya & Ibu Hj. Dewi Kusuma",
        brideInstagram: "@anisaputriw",
        bridePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
        coverPhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
        heroPhoto: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80",
        quoteText: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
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
                caption: "Momen Lamaran"
            },
            {
                url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
                caption: "Prewedding Outdoor"
            },
            {
                url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
                caption: "Senja Bersama"
            },
            {
                url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
                caption: "Janji Setia"
            }
        ],
        loveStory: [
            {
                date: "Juni 2022",
                title: "Pertemuan Pertama",
                story: "Berawal dari sebuah acara komunitas desain di Jakarta, percakapan singkat tentang kopi dan arsitektur membuka awal kisah kami."
            },
            {
                date: "Desember 2024",
                title: "Komitmen Serius",
                story: "Setelah melewati berbagai cerita dan perjalanan bersama, kami sepakat untuk melangkah menuju jenjang yang lebih sakral."
            },
            {
                date: "Januari 2026",
                title: "Lamaran Keluarga",
                story: "Dengan restu kedua orang tua, dua keluarga bersatu dalam hangatnya acara khitbah untuk menyatukan langkah kami."
            }
        ],
        giftAccounts: [
            {
                bank: "Bank BCA",
                accountNumber: "8720192837",
                accountName: "Rizky Santoso"
            },
            {
                bank: "Bank Mandiri",
                accountNumber: "132009182736",
                accountName: "Anisa Putri Wardani"
            }
        ],
        musicTrack: "romantic-piano",
        musicAutoplay: true,
        guests: [
            {
                id: "guest-1",
                name: "Budi Santoso & Keluarga",
                group: "Keluarga",
                whatsapp: "6281234567890"
            },
            {
                id: "guest-2",
                name: "Nadia Putri",
                group: "Sahabat",
                whatsapp: "6281298765432"
            }
        ],
        createdAt: now,
        updatedAt: now,
        ...overrides
    };
}
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);
}
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/lib/serverOrders.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getServerOrder",
    ()=>getServerOrder,
    "listServerOrders",
    ()=>listServerOrders,
    "updateServerOrderStatus",
    ()=>updateServerOrderStatus,
    "upsertServerOrder",
    ()=>upsertServerOrder
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
;
const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const ORDERS_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(DATA_DIR, "orders.json");
const SEED_ORDERS = [
    {
        orderId: "UD-20261128-1001",
        userId: "user-demo-1",
        customerName: "Rizky & Anisa",
        customerEmail: "demo@undangandigital.id",
        customerWhatsapp: "081234567890",
        groomName: "Rizky Santoso",
        brideName: "Anisa Wardani",
        templateId: "tpl-elegant-ivory",
        templateSlug: "elegant-ivory",
        templateName: "Ivory Champagne",
        packageTier: "Standard",
        amount: 250000,
        amountUniq: 118,
        totalAmount: 250118,
        paymentMethod: "klikqris",
        status: "SUCCESS",
        paidAt: "2026-11-28T10:14:22.000Z",
        gatewayMode: "live",
        createdAt: "2026-11-28T10:10:00.000Z",
        updatedAt: "2026-11-28T10:14:22.000Z"
    },
    {
        orderId: "UD-20261129-1002",
        userId: "user-seed-2",
        customerName: "Dimas Pratama",
        customerEmail: "dimas.pratama@example.com",
        customerWhatsapp: "081398765432",
        groomName: "Dimas Pratama",
        brideName: "Kartika Sari",
        templateId: "tpl-modern-noir",
        templateSlug: "modern-noir",
        templateName: "Obsidian Noir",
        packageTier: "Premium",
        amount: 350000,
        amountUniq: 245,
        totalAmount: 350245,
        paymentMethod: "klikqris",
        status: "SUCCESS",
        paidAt: "2026-11-29T14:32:10.000Z",
        gatewayMode: "live",
        createdAt: "2026-11-29T14:28:00.000Z",
        updatedAt: "2026-11-29T14:32:10.000Z"
    },
    {
        orderId: "UD-20261130-1003",
        userId: "user-seed-3",
        customerName: "Bagas Wijaya",
        customerEmail: "bagas.w@example.com",
        customerWhatsapp: "085611223344",
        groomName: "Bagas Wijaya",
        brideName: "Nadia Putri",
        templateId: "tpl-floral-blush",
        templateSlug: "floral-blush",
        templateName: "Botanical Blush",
        packageTier: "Basic",
        amount: 150000,
        amountUniq: 312,
        totalAmount: 150312,
        paymentMethod: "klikqris",
        status: "SUCCESS",
        paidAt: "2026-11-30T08:05:40.000Z",
        gatewayMode: "live",
        createdAt: "2026-11-30T08:01:15.000Z",
        updatedAt: "2026-11-30T08:05:40.000Z"
    },
    {
        orderId: "UD-20261130-1004",
        userId: "user-seed-4",
        customerName: "Fajar Nugroho",
        customerEmail: "fajar.n@example.com",
        customerWhatsapp: "082144556677",
        groomName: "Fajar Nugroho",
        brideName: "Larasati Dewi",
        templateId: "tpl-classic-gold",
        templateSlug: "classic-gold",
        templateName: "Royal Heritage Gold",
        packageTier: "Premium",
        amount: 350000,
        amountUniq: 407,
        totalAmount: 350407,
        paymentMethod: "klikqris",
        status: "PENDING",
        paidAt: null,
        gatewayMode: "live",
        createdAt: "2026-11-30T11:20:00.000Z",
        updatedAt: "2026-11-30T11:20:00.000Z"
    }
];
async function readOrdersFromDisk() {
    if (globalThis.__udOrdersCache) {
        return globalThis.__udOrdersCache;
    }
    try {
        const raw = await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].readFile(ORDERS_FILE, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
            globalThis.__udOrdersCache = parsed;
            return parsed;
        }
    } catch  {
    // Initialize with seed data below
    }
    globalThis.__udOrdersCache = [
        ...SEED_ORDERS
    ];
    await writeOrdersToDisk(globalThis.__udOrdersCache);
    return globalThis.__udOrdersCache;
}
async function writeOrdersToDisk(orders) {
    globalThis.__udOrdersCache = orders;
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].mkdir(DATA_DIR, {
            recursive: true
        });
        await __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["promises"].writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
    } catch  {
    // Keep in-memory cache even if filesystem is read-only
    }
}
async function listServerOrders() {
    const orders = await readOrdersFromDisk();
    return [
        ...orders
    ].sort((a, b)=>b.createdAt.localeCompare(a.createdAt));
}
async function getServerOrder(orderId) {
    const orders = await readOrdersFromDisk();
    return orders.find((o)=>o.orderId === orderId) || null;
}
async function upsertServerOrder(order) {
    const orders = await readOrdersFromDisk();
    const idx = orders.findIndex((o)=>o.orderId === order.orderId);
    if (idx >= 0) {
        orders[idx] = {
            ...orders[idx],
            ...order,
            updatedAt: new Date().toISOString()
        };
    } else {
        orders.unshift(order);
    }
    await writeOrdersToDisk(orders);
    return idx >= 0 ? orders[idx] : order;
}
async function updateServerOrderStatus(orderId, status, paidAt) {
    const orders = await readOrdersFromDisk();
    const idx = orders.findIndex((o)=>o.orderId === orderId);
    if (idx === -1) return null;
    const now = new Date().toISOString();
    orders[idx] = {
        ...orders[idx],
        status,
        paidAt: status === "SUCCESS" ? paidAt || orders[idx].paidAt || now : orders[idx].paidAt,
        updatedAt: now
    };
    await writeOrdersToDisk(orders);
    return orders[idx];
}
}),
"[project]/src/app/api/payment/klikqris/create/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/serverOrders.ts [app-route] (ecmascript)");
;
;
;
function buildFallbackQrSvgDataUri(orderId, totalAmount) {
    // Deterministic 21x21 QR-like matrix SVG for offline/sandbox preview fallback
    const size = 21;
    const cell = 10;
    const pad = 20;
    const dim = size * cell + pad * 2;
    let seed = 0;
    const key = `${orderId}-${totalAmount}`;
    for(let i = 0; i < key.length; i++){
        seed = seed * 31 + key.charCodeAt(i) >>> 0;
    }
    const isFinder = (r, c)=>{
        const inTopLeft = r < 7 && c < 7;
        const inTopRight = r < 7 && c >= size - 7;
        const inBottomLeft = r >= size - 7 && c < 7;
        if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
        if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
        return false;
    };
    const rects = [];
    for(let r = 0; r < size; r++){
        for(let c = 0; c < size; c++){
            const finder = isFinder(r, c);
            let dark = false;
            if (finder !== null) {
                dark = finder;
            } else {
                seed = seed * 1664525 + 1013904223 >>> 0;
                dark = (seed & 1) === 1;
            }
            if (dark) {
                rects.push(`<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" fill="#303841"/>`);
            }
        }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim}" height="${dim}"><rect width="100%" height="100%" fill="#ffffff" rx="16"/>${rects.join("")}</svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
async function POST(request) {
    try {
        const body = await request.json().catch(()=>null);
        if (!body) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Payload request tidak valid."
            }, {
                status: 400
            });
        }
        const template = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEMPLATES"].find((t)=>t.id === body.templateId || t.slug === body.templateSlug) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TEMPLATES"][0];
        const pkg = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PACKAGES"].find((p)=>p.id === body.packageTier) || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PACKAGES"][1];
        const customerName = String(body.customerName || "Customer").trim();
        const customerEmail = String(body.customerEmail || "").trim();
        const customerWhatsapp = String(body.customerWhatsapp || "").trim();
        const groomName = String(body.groomName || "Mempelai Pria").trim();
        const brideName = String(body.brideName || "Mempelai Wanita").trim();
        const userId = String(body.userId || "guest").trim();
        if (!customerName || !customerEmail) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Nama lengkap dan email pemesan wajib diisi."
            }, {
                status: 400
            });
        }
        const orderId = `UD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
        const amount = pkg.price;
        const keterangan = `Undangan Digital - ${template.name} (${pkg.name}) - ${groomName} & ${brideName}`;
        const apiKey = process.env.KLIKQRIS_API_KEY || "";
        const merchantId = process.env.KLIKQRIS_MERCHANT_ID || "";
        const baseUrl = (process.env.KLIKQRIS_BASE_URL || "https://klikqris.com/api").replace(/\/+$/, "");
        let gatewayMode = "fallback";
        let gatewayMessage = "";
        let amountUniq = 0;
        let totalAmount = amount;
        let qrisUrl = "";
        let qrisImage = "";
        let expiredAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
        if (apiKey && merchantId) {
            try {
                const res = await fetch(`${baseUrl}/qris/create`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                        "x-api-key": apiKey,
                        id_merchant: merchantId
                    },
                    body: JSON.stringify({
                        order_id: orderId,
                        id_merchant: merchantId,
                        amount,
                        keterangan
                    }),
                    signal: AbortSignal.timeout(12000)
                });
                const data = await res.json().catch(()=>null);
                if (res.ok && data?.status && data?.data) {
                    gatewayMode = "live";
                    gatewayMessage = data.message || "QRIS dinamis berhasil dibuat.";
                    amountUniq = Number(data.data.amount_uniq || 0);
                    totalAmount = Number(data.data.total_amount || amount + amountUniq);
                    qrisUrl = data.data.qris_url || "";
                    qrisImage = data.data.qris_image || "";
                    expiredAt = data.data.expired_at || expiredAt;
                } else {
                    gatewayMessage = data?.message || `KlikQRIS mengembalikan status ${res.status}. Menggunakan barcode QRIS fallback lokal.`;
                }
            } catch (err) {
                gatewayMessage = err instanceof Error ? `Koneksi ke KlikQRIS tidak tersedia (${err.message}). Menggunakan barcode QRIS fallback lokal.` : "Koneksi ke KlikQRIS tidak tersedia. Menggunakan barcode QRIS fallback lokal.";
            }
        } else {
            gatewayMessage = "Konfigurasi KlikQRIS belum lengkap.";
        }
        if (!qrisImage && !qrisUrl) {
            amountUniq = Math.floor(10 + Math.random() * 480);
            totalAmount = amount + amountUniq;
            qrisImage = buildFallbackQrSvgDataUri(orderId, totalAmount);
        }
        const now = new Date().toISOString();
        const order = {
            orderId,
            userId,
            customerName,
            customerEmail,
            customerWhatsapp,
            groomName,
            brideName,
            templateId: template.id,
            templateSlug: template.slug,
            templateName: template.name,
            packageTier: pkg.id,
            amount,
            amountUniq,
            totalAmount,
            paymentMethod: "klikqris",
            status: "PENDING",
            qrisUrl,
            qrisImage,
            expiredAt,
            paidAt: null,
            gatewayMode,
            gatewayMessage,
            createdAt: now,
            updatedAt: now
        };
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["upsertServerOrder"])(order);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            order
        });
    } catch (error) {
        console.error("KlikQRIS create error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Gagal memproses transaksi KlikQRIS."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e10a1fb4._.js.map