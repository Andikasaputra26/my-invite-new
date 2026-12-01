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
"[project]/src/app/api/payment/klikqris/status/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/serverOrders.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    const orderId = request.nextUrl.searchParams.get("order_id")?.trim() || "";
    if (!orderId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Parameter order_id wajib disertakan."
        }, {
            status: 400
        });
    }
    const localOrder = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerOrder"])(orderId);
    if (localOrder?.status === "SUCCESS") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            status: "SUCCESS",
            order: localOrder
        });
    }
    const apiKey = process.env.KLIKQRIS_API_KEY || "";
    const merchantId = process.env.KLIKQRIS_MERCHANT_ID || "";
    const baseUrl = (process.env.KLIKQRIS_BASE_URL || "https://klikqris.com/api").replace(/\/+$/, "");
    if (apiKey && merchantId) {
        try {
            const res = await fetch(`${baseUrl}/qris/status/${encodeURIComponent(orderId)}`, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    "x-api-key": apiKey,
                    id_merchant: merchantId
                },
                signal: AbortSignal.timeout(10000)
            });
            const data = await res.json().catch(()=>null);
            const rawStatus = String(data?.data?.status || "").toUpperCase();
            if (res.ok && data?.status && (rawStatus === "SUCCESS" || rawStatus === "PAID" || rawStatus === "EXPIRED" || rawStatus === "PENDING")) {
                const mappedStatus = rawStatus === "PAID" ? "SUCCESS" : rawStatus;
                const updated = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateServerOrderStatus"])(orderId, mappedStatus, data?.data?.paid_at || null);
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    ok: true,
                    status: mappedStatus,
                    order: updated || localOrder,
                    source: "klikqris-live"
                });
            }
        } catch  {
        // Fallback to stored server order state
        }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        ok: true,
        status: localOrder?.status || "PENDING",
        order: localOrder,
        source: "local-store"
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9c88a9da._.js.map