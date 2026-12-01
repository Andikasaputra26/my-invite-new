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
"[project]/src/lib/qrGenerator.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildEmvQrisPayload",
    ()=>buildEmvQrisPayload,
    "generateQrSvgDataUri",
    ()=>generateQrSvgDataUri
]);
// Pure TypeScript ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level L, Versions 1-12)
const EC_CODEWORDS_L = [
    0,
    7,
    10,
    15,
    20,
    26,
    18,
    20,
    24,
    30,
    18,
    20,
    24
];
const NUM_BLOCKS_L = [
    0,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    4,
    4,
    4
];
const TOTAL_CODEWORDS = [
    0,
    26,
    44,
    70,
    100,
    134,
    172,
    196,
    242,
    292,
    346,
    404,
    466
];
const ALIGNMENT_POS = [
    [],
    [],
    [
        6,
        18
    ],
    [
        6,
        22
    ],
    [
        6,
        26
    ],
    [
        6,
        30
    ],
    [
        6,
        34
    ],
    [
        6,
        22,
        38
    ],
    [
        6,
        24,
        42
    ],
    [
        6,
        26,
        46
    ],
    [
        6,
        28,
        50
    ],
    [
        6,
        30,
        54
    ],
    [
        6,
        32,
        58
    ]
];
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(()=>{
    let x = 1;
    for(let i = 0; i < 255; i++){
        GF_EXP[i] = x;
        GF_LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for(let i = 255; i < 512; i++){
        GF_EXP[i] = GF_EXP[i - 255];
    }
})();
function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}
function rsGeneratorPoly(degree) {
    let poly = new Uint8Array([
        1
    ]);
    for(let i = 0; i < degree; i++){
        const next = new Uint8Array(poly.length + 1);
        const factor = GF_EXP[i];
        for(let j = 0; j < poly.length; j++){
            next[j] ^= poly[j];
            next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
    }
    return poly;
}
function rsRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for(let i = 0; i < data.length; i++){
        const coef = res[i];
        if (coef !== 0) {
            for(let j = 0; j < gen.length; j++){
                res[i + j] ^= gfMul(gen[j], coef);
            }
        }
    }
    return res.slice(data.length);
}
function selectVersion(byteLen) {
    for(let v = 1; v <= 12; v++){
        const dataCodewords = TOTAL_CODEWORDS[v] - EC_CODEWORDS_L[v] * NUM_BLOCKS_L[v];
        const headerBits = 4 + (v <= 9 ? 8 : 16);
        const capacityBytes = Math.floor((dataCodewords * 8 - headerBits) / 8);
        if (byteLen <= capacityBytes) return v;
    }
    return 12;
}
function encodeDataCodewords(bytes, version) {
    const totalData = TOTAL_CODEWORDS[version] - EC_CODEWORDS_L[version] * NUM_BLOCKS_L[version];
    const bits = [];
    const pushBits = (val, len)=>{
        for(let i = len - 1; i >= 0; i--){
            bits.push(val >>> i & 1);
        }
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (const b of bytes)pushBits(b, 8);
    const maxBits = totalData * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for(let i = 0; i < termLen; i++)bits.push(0);
    while(bits.length % 8 !== 0)bits.push(0);
    const codewords = new Uint8Array(totalData);
    let idx = 0;
    for(let i = 0; i < bits.length; i += 8){
        let val = 0;
        for(let b = 0; b < 8; b++)val = val << 1 | (bits[i + b] || 0);
        codewords[idx++] = val;
    }
    const padBytes = [
        0xec,
        0x11
    ];
    let padIdx = 0;
    while(idx < totalData){
        codewords[idx++] = padBytes[padIdx % 2];
        padIdx++;
    }
    return codewords;
}
function interleaveBlocks(data, version) {
    const numBlocks = NUM_BLOCKS_L[version];
    const ecPerBlock = EC_CODEWORDS_L[version];
    const totalCw = TOTAL_CODEWORDS[version];
    const shortBlockDataLen = Math.floor(data.length / numBlocks);
    const numLongBlocks = data.length % numBlocks;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for(let b = 0; b < numBlocks; b++){
        const len = shortBlockDataLen + (b >= numBlocks - numLongBlocks ? 1 : 0);
        const block = data.slice(offset, offset + len);
        offset += len;
        dataBlocks.push(block);
        ecBlocks.push(rsRemainder(block, ecPerBlock));
    }
    const result = new Uint8Array(totalCw);
    let out = 0;
    const maxDataLen = shortBlockDataLen + (numLongBlocks > 0 ? 1 : 0);
    for(let i = 0; i < maxDataLen; i++){
        for(let b = 0; b < numBlocks; b++){
            if (i < dataBlocks[b].length) result[out++] = dataBlocks[b][i];
        }
    }
    for(let i = 0; i < ecPerBlock; i++){
        for(let b = 0; b < numBlocks; b++){
            result[out++] = ecBlocks[b][i];
        }
    }
    return result;
}
function buildMatrix(text) {
    const rawBytes = new TextEncoder().encode(text);
    const version = selectVersion(rawBytes.length);
    const maxBytes = TOTAL_CODEWORDS[version] - EC_CODEWORDS_L[version] * NUM_BLOCKS_L[version] - 3;
    const bytes = rawBytes.slice(0, Math.max(1, maxBytes));
    const size = version * 4 + 17;
    const modules = Array.from({
        length: size
    }, ()=>Array(size).fill(-1));
    const isFunction = Array.from({
        length: size
    }, ()=>Array(size).fill(false));
    const setModule = (r, c, val, fn = true)=>{
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        modules[r][c] = val;
        if (fn) isFunction[r][c] = true;
    };
    const drawFinder = (r0, c0)=>{
        for(let r = -1; r <= 7; r++){
            for(let c = -1; c <= 7; c++){
                const rr = r0 + r;
                const cc = c0 + c;
                if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
                const on = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || r >= 2 && r <= 4 && c >= 2 && c <= 4);
                setModule(rr, cc, on ? 1 : 0, true);
            }
        }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);
    // Timing patterns
    for(let i = 8; i < size - 8; i++){
        const bit = i % 2 === 0 ? 1 : 0;
        if (!isFunction[6][i]) setModule(6, i, bit, true);
        if (!isFunction[i][6]) setModule(i, 6, bit, true);
    }
    // Alignment patterns
    const align = ALIGNMENT_POS[version];
    for (const r of align){
        for (const c of align){
            if (r < 9 && c < 9 || r < 9 && c > size - 10 || r > size - 10 && c < 9) {
                continue;
            }
            for(let dr = -2; dr <= 2; dr++){
                for(let dc = -2; dc <= 2; dc++){
                    const on = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || dr === 0 && dc === 0;
                    setModule(r + dr, c + dc, on ? 1 : 0, true);
                }
            }
        }
    }
    // Reserve format info + dark module
    for(let i = 0; i <= 8; i++){
        if (!isFunction[8][i]) setModule(8, i, 0, true);
        if (!isFunction[i][8]) setModule(i, 8, 0, true);
    }
    for(let i = size - 8; i < size; i++){
        if (!isFunction[8][i]) setModule(8, i, 0, true);
        if (!isFunction[i][8]) setModule(i, 8, 0, true);
    }
    setModule(size - 8, 8, 1, true);
    // Version info for >= 7
    if (version >= 7) {
        let rem = version;
        for(let i = 0; i < 12; i++){
            rem = rem << 1 ^ (rem >>> 11) * 0x1f25;
        }
        const verBits = version << 12 | rem;
        for(let i = 0; i < 18; i++){
            const bit = verBits >>> i & 1;
            const a = size - 11 + i % 3;
            const b = Math.floor(i / 3);
            setModule(a, b, bit, true);
            setModule(b, a, bit, true);
        }
    }
    // Place codewords
    const dataCw = encodeDataCodewords(bytes, version);
    const fullCw = interleaveBlocks(dataCw, version);
    const allBits = [];
    for (const cw of fullCw){
        for(let b = 7; b >= 0; b--)allBits.push(cw >>> b & 1);
    }
    let bitIdx = 0;
    let upward = true;
    for(let right = size - 1; right >= 1; right -= 2){
        if (right === 6) right = 5;
        for(let vert = 0; vert < size; vert++){
            const r = upward ? size - 1 - vert : vert;
            for(let lr = 0; lr < 2; lr++){
                const c = right - lr;
                if (!isFunction[r][c]) {
                    const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
                    modules[r][c] = bit;
                }
            }
        }
        upward = !upward;
    }
    // Apply Mask 0 ((r + c) % 2 === 0) and write format info for ECC-L (01) + Mask 0 (000)
    for(let r = 0; r < size; r++){
        for(let c = 0; c < size; c++){
            if (!isFunction[r][c] && (r + c) % 2 === 0) {
                modules[r][c] ^= 1;
            }
        }
    }
    // Format bits for ECC-L (01) + Mask 0 (000) => 01000 => BCH + XOR 101010000010010 = 0x77c4 (30660)
    const formatBits = 0x77c4;
    for(let i = 0; i < 15; i++){
        const bit = formatBits >>> i & 1;
        if (i < 6) modules[8][i] = bit;
        else if (i < 8) modules[8][i + 1] = bit;
        else modules[8][size - 15 + i] = bit;
        if (i < 8) modules[size - 1 - i][8] = bit;
        else if (i < 9) modules[15 - i][8] = bit;
        else modules[14 - i][8] = bit;
    }
    return modules;
}
function generateQrSvgDataUri(content) {
    const matrix = buildMatrix(content);
    const size = matrix.length;
    const quiet = 4;
    const total = size + quiet * 2;
    let pathData = "";
    for(let r = 0; r < size; r++){
        for(let c = 0; c < size; c++){
            if (matrix[r][c] === 1) {
                pathData += `M${c + quiet},${r + quiet}h1v1h-1z`;
            }
        }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${pathData}" fill="#111827"/></svg>`;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
function buildEmvQrisPayload(merchantId, orderId, amount) {
    const tag = (id, val)=>`${id}${String(val.length).padStart(2, "0")}${val}`;
    const body = tag("00", "01") + tag("01", "12") + tag("26", tag("00", "COM.KLIKQRIS.WWW") + tag("01", merchantId)) + tag("52", "5999") + tag("53", "360") + tag("54", String(Math.round(amount))) + tag("58", "ID") + tag("59", "UNDANGAN DIGITAL") + tag("60", "JAKARTA") + tag("62", tag("01", orderId)) + "6304";
    // CRC-16/CCITT-FALSE
    let crc = 0xffff;
    for(let i = 0; i < body.length; i++){
        crc ^= body.charCodeAt(i) << 8;
        for(let j = 0; j < 8; j++){
            crc = (crc & 0x8000) !== 0 ? (crc << 1 ^ 0x1021) & 0xffff : crc << 1 & 0xffff;
        }
    }
    return body + crc.toString(16).toUpperCase().padStart(4, "0");
}
}),
"[project]/src/lib/klikqris.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createKlikQrisCharge",
    ()=>createKlikQrisCharge,
    "fetchKlikQrisTransactionHistory",
    ()=>fetchKlikQrisTransactionHistory,
    "getKlikQrisEnv",
    ()=>getKlikQrisEnv,
    "mapKlikQrisStatus",
    ()=>mapKlikQrisStatus,
    "normalizeQrisImage",
    ()=>normalizeQrisImage,
    "normalizeQrisUrl",
    ()=>normalizeQrisUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/qrGenerator.ts [app-route] (ecmascript)");
;
function getKlikQrisEnv() {
    const apiKey = (process.env.KLIKQRIS_API_KEY || "").trim();
    const merchantId = (process.env.KLIKQRIS_MERCHANT_ID || "").trim();
    const baseUrl = (process.env.KLIKQRIS_BASE_URL || "https://klikqris.com/api").replace(/\/+$/, "");
    let origin = "https://klikqris.com";
    try {
        origin = new URL(baseUrl).origin;
    } catch  {
        origin = "https://klikqris.com";
    }
    return {
        apiKey,
        merchantId,
        baseUrl,
        origin
    };
}
function normalizeQrisImage(rawImage, qrisString) {
    const raw = typeof rawImage === "string" ? rawImage.trim() : "";
    if (raw) {
        if (raw.startsWith("data:image/")) return raw;
        if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
        // Handle raw base64 payload returned without data URI prefix
        if (/^[A-Za-z0-9+/=\r\n]+$/.test(raw) && raw.length > 60) {
            return `data:image/png;base64,${raw.replace(/\s+/g, "")}`;
        }
    }
    if (qrisString && qrisString.trim().length > 10) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateQrSvgDataUri"])(qrisString.trim());
    }
    return "";
}
function normalizeQrisUrl(rawUrl, origin = "https://klikqris.com") {
    const raw = typeof rawUrl === "string" ? rawUrl.trim() : "";
    if (!raw) return "";
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
    if (raw.startsWith("/")) return `${origin}${raw}`;
    return `${origin}/${raw}`;
}
function mapKlikQrisStatus(rawStatus) {
    const s = String(rawStatus || "").trim().toUpperCase();
    if (s === "SUCCESS" || s === "PAID" || s === "SETTLED" || s === "SETTLEMENT") {
        return "SUCCESS";
    }
    if (s === "EXPIRED" || s === "FAILED" || s === "CANCEL" || s === "CANCELLED") {
        return "EXPIRED";
    }
    return "PENDING";
}
function inferPackageTier(amount, keterangan) {
    const desc = keterangan.toLowerCase();
    if (desc.includes("premium") || amount >= 340000) return "Premium";
    if (desc.includes("standard") || amount >= 240000 && amount < 340000) {
        return "Standard";
    }
    return "Basic";
}
function inferTemplateName(keterangan) {
    const desc = keterangan.toLowerCase();
    if (desc.includes("noir")) return "Obsidian Noir";
    if (desc.includes("blush") || desc.includes("floral")) return "Botanical Blush";
    if (desc.includes("gold") || desc.includes("classic")) return "Royal Heritage Gold";
    if (desc.includes("ivory") || desc.includes("elegant")) return "Ivory Champagne";
    return keterangan || "Undangan Digital";
}
async function createKlikQrisCharge(params) {
    const { apiKey, merchantId, baseUrl, origin } = getKlikQrisEnv();
    const defaultExpired = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    if (apiKey && merchantId) {
        try {
            const payload = {
                order_id: params.orderId,
                id_merchant: merchantId,
                amount: Math.round(params.amount),
                keterangan: params.keterangan
            };
            if (params.callbackUrl) payload.callback_url = params.callbackUrl;
            if (params.redirectUrl) payload.redirect_url = params.redirectUrl;
            const res = await fetch(`${baseUrl}/qris/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "x-api-key": apiKey,
                    id_merchant: merchantId
                },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(12000)
            });
            const json = await res.json().catch(()=>null);
            const d = json?.data;
            if (res.ok && json?.status && d) {
                const qrisString = String(d.qris_string || d.qr_string || d.qr_code || d.raw_qris || "").trim();
                const qrisUrl = normalizeQrisUrl(d.qris_url, origin);
                const amountUniq = Number(d.amount_uniq || 0);
                const totalAmount = Number(d.total_amount || params.amount + amountUniq);
                const qrisImage = normalizeQrisImage(d.qris_image, qrisString) || (qrisString ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateQrSvgDataUri"])(qrisString) : "");
                return {
                    mode: "live",
                    message: String(json.message || "QRIS dinamis berhasil dibuat."),
                    merchantName: String(d.nama_toko || "Undangan Digital"),
                    amountUniq,
                    totalAmount,
                    qrisUrl,
                    qrisImage: qrisImage || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateQrSvgDataUri"])(qrisUrl || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildEmvQrisPayload"])(merchantId, params.orderId, totalAmount)),
                    qrisString,
                    expiredAt: String(d.expired_at || defaultExpired)
                };
            }
            const apiMsg = json?.message || json?.error || `KlikQRIS mengembalikan HTTP ${res.status}.`;
            return buildFallbackCharge(merchantId, params.orderId, params.amount, defaultExpired, apiMsg);
        } catch (err) {
            const reason = err instanceof Error ? err.message : "Koneksi ke KlikQRIS gagal.";
            return buildFallbackCharge(merchantId, params.orderId, params.amount, defaultExpired, `Koneksi ke KlikQRIS tidak tersedia (${reason}).`);
        }
    }
    return buildFallbackCharge(merchantId || "178274579314", params.orderId, params.amount, defaultExpired, "Kredensial KlikQRIS belum dikonfigurasi.");
}
function buildFallbackCharge(merchantId, orderId, amount, expiredAt, reason) {
    const amountUniq = Math.floor(10 + Math.random() * 480);
    const totalAmount = amount + amountUniq;
    const qrisString = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildEmvQrisPayload"])(merchantId, orderId, totalAmount);
    const qrisImage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$qrGenerator$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateQrSvgDataUri"])(qrisString);
    return {
        mode: "fallback",
        message: `${reason} Menampilkan barcode QRIS standar lokal.`,
        merchantName: "Undangan Digital",
        amountUniq,
        totalAmount,
        qrisUrl: "",
        qrisImage,
        qrisString,
        expiredAt
    };
}
async function fetchKlikQrisTransactionHistory(page = 1) {
    const { apiKey, merchantId, baseUrl, origin } = getKlikQrisEnv();
    if (!apiKey || !merchantId) {
        return {
            ok: false,
            source: "local-fallback",
            message: "Konfigurasi KLIKQRIS_API_KEY / KLIKQRIS_MERCHANT_ID belum lengkap.",
            transactions: [],
            pagination: {
                currentPage: 1,
                lastPage: 1,
                total: 0,
                perPage: 20
            }
        };
    }
    const candidatePaths = [
        `/qris/history?page=${page}`,
        `/qris/transactions?page=${page}`,
        `/transactions?page=${page}`
    ];
    let lastError = "Endpoint riwayat transaksi KlikQRIS tidak merespons.";
    for (const relPath of candidatePaths){
        try {
            const res = await fetch(`${baseUrl}${relPath}`, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    "x-api-key": apiKey,
                    id_merchant: merchantId
                },
                signal: AbortSignal.timeout(10000),
                cache: "no-store"
            });
            if (res.status === 404) {
                continue;
            }
            const json = await res.json().catch(()=>null);
            if (!res.ok || !json) {
                lastError = json?.message || `HTTP ${res.status} dari KlikQRIS`;
                continue;
            }
            // Support both paginated (`json.data.data`) and flat (`json.data`) arrays
            const rawContainer = json.data;
            const items = Array.isArray(rawContainer?.data) ? rawContainer.data : Array.isArray(rawContainer) ? rawContainer : Array.isArray(json.transactions) ? json.transactions : [];
            const mapped = items.map((item, idx)=>{
                const orderId = String(item.order_id || item.transaction_id || item.reference || `KQ-${idx}`);
                const amount = Number(item.amount || item.total_amount || 0);
                const amountUniq = Number(item.amount_uniq || 0);
                const totalAmount = Number(item.total_amount || amount + amountUniq);
                const keterangan = String(item.keterangan || item.description || "");
                const createdAt = String(item.created_at || item.tanggal || new Date().toISOString());
                const updatedAt = String(item.updated_at || createdAt);
                return {
                    orderId,
                    userId: "klikqris-merchant",
                    customerName: String(item.customer_name || item.nama_customer || "Pembeli QRIS"),
                    customerEmail: String(item.customer_email || item.email || "-"),
                    customerWhatsapp: String(item.customer_phone || item.whatsapp || ""),
                    groomName: "-",
                    brideName: "-",
                    templateId: "",
                    templateSlug: "",
                    templateName: inferTemplateName(keterangan),
                    packageTier: inferPackageTier(amount, keterangan),
                    amount,
                    amountUniq,
                    totalAmount,
                    paymentMethod: "klikqris",
                    status: mapKlikQrisStatus(item.status),
                    qrisUrl: normalizeQrisUrl(item.qris_url, origin),
                    qrisImage: normalizeQrisImage(item.qris_image),
                    merchantName: String(item.nama_toko || "Merchant KlikQRIS"),
                    expiredAt: item.expired_at ? String(item.expired_at) : undefined,
                    paidAt: item.paid_at ? String(item.paid_at) : null,
                    gatewayMode: "live",
                    gatewayMessage: keterangan,
                    createdAt,
                    updatedAt
                };
            });
            return {
                ok: true,
                source: "klikqris-api",
                message: `Terhubung ke KlikQRIS API (${relPath.split("?")[0]})`,
                transactions: mapped,
                pagination: {
                    currentPage: Number(rawContainer?.current_page || page),
                    lastPage: Number(rawContainer?.last_page || 1),
                    total: Number(rawContainer?.total || mapped.length),
                    perPage: Number(rawContainer?.per_page || mapped.length || 10)
                }
            };
        } catch (err) {
            lastError = err instanceof Error ? err.message : "Gagal menghubungi KlikQRIS API.";
        }
    }
    return {
        ok: false,
        source: "local-fallback",
        message: lastError,
        transactions: [],
        pagination: {
            currentPage: 1,
            lastPage: 1,
            total: 0,
            perPage: 20
        }
    };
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
"[project]/src/app/api/orders/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$klikqris$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/klikqris.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/serverOrders.ts [app-route] (ecmascript)");
;
;
;
async function GET(request) {
    const pageParam = Number(request.nextUrl.searchParams.get("page") || "1");
    const page = Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;
    const [apiResult, localServerOrders] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$klikqris$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchKlikQrisTransactionHistory"])(page),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listServerOrders"])()
    ]);
    // Merge live KlikQRIS API transactions with local checkout metadata
    const mergedMap = new Map();
    for (const local of localServerOrders){
        mergedMap.set(local.orderId, local);
    }
    for (const remote of apiResult.transactions){
        const existing = mergedMap.get(remote.orderId);
        if (existing) {
            mergedMap.set(remote.orderId, {
                ...existing,
                status: remote.status,
                totalAmount: remote.totalAmount || existing.totalAmount,
                amountUniq: remote.amountUniq || existing.amountUniq,
                paidAt: remote.paidAt || existing.paidAt,
                qrisUrl: remote.qrisUrl || existing.qrisUrl,
                merchantName: remote.merchantName || existing.merchantName,
                gatewayMode: "live"
            });
        } else {
            mergedMap.set(remote.orderId, remote);
        }
    }
    const orders = Array.from(mergedMap.values()).sort((a, b)=>b.createdAt.localeCompare(a.createdAt));
    const paidOrders = orders.filter((o)=>o.status === "SUCCESS");
    const pendingOrders = orders.filter((o)=>o.status === "PENDING");
    const expiredOrders = orders.filter((o)=>o.status === "EXPIRED");
    const totalRevenue = paidOrders.reduce((sum, o)=>sum + Number(o.totalAmount || o.amount || 0), 0);
    const pendingRevenue = pendingOrders.reduce((sum, o)=>sum + Number(o.totalAmount || o.amount || 0), 0);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        ok: true,
        source: apiResult.source,
        apiMessage: apiResult.message,
        pagination: apiResult.pagination,
        orders,
        summary: {
            totalOrders: orders.length,
            paidCount: paidOrders.length,
            pendingCount: pendingOrders.length,
            expiredCount: expiredOrders.length,
            totalRevenue,
            pendingRevenue
        }
    });
}
async function POST(request) {
    try {
        const order = await request.json().catch(()=>null);
        if (!order?.orderId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "orderId wajib disertakan."
            }, {
                status: 400
            });
        }
        const saved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["upsertServerOrder"])(order);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            order: saved
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Gagal menyimpan order."
        }, {
            status: 500
        });
    }
}
async function PATCH(request) {
    try {
        const body = await request.json().catch(()=>null);
        const orderId = String(body?.orderId || "").trim();
        const status = String(body?.status || "").toUpperCase();
        if (!orderId || ![
            "PENDING",
            "SUCCESS",
            "EXPIRED"
        ].includes(status)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "orderId dan status valid wajib diisi."
            }, {
                status: 400
            });
        }
        const updated = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$serverOrders$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateServerOrderStatus"])(orderId, status, status === "SUCCESS" ? new Date().toISOString() : null);
        if (!updated) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Order tidak ditemukan."
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            order: updated
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Gagal memperbarui status order."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1320c6b7._.js.map