import { buildEmvQrisPayload, generateQrSvgDataUri } from "./qrGenerator";
import type { OrderRecord, OrderStatus, PackageTier } from "./types";

export function getKlikQrisEnv() {
  const apiKey = (process.env.KLIKQRIS_API_KEY || "").trim();
  const merchantId = (process.env.KLIKQRIS_MERCHANT_ID || "").trim();
  const baseUrl = (
    process.env.KLIKQRIS_BASE_URL || "https://klikqris.com/api"
  ).replace(/\/+$/, "");

  let origin = "https://klikqris.com";
  try {
    origin = new URL(baseUrl).origin;
  } catch {
    origin = "https://klikqris.com";
  }

  return { apiKey, merchantId, baseUrl, origin };
}

export function normalizeQrisImage(
  rawImage?: unknown,
  qrisString?: string
): string {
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
    return generateQrSvgDataUri(qrisString.trim());
  }
  return "";
}

export function normalizeQrisUrl(rawUrl?: unknown, origin = "https://klikqris.com"): string {
  const raw = typeof rawUrl === "string" ? rawUrl.trim() : "";
  if (!raw) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  if (raw.startsWith("/")) return `${origin}${raw}`;
  return `${origin}/${raw}`;
}

export function mapKlikQrisStatus(rawStatus?: unknown): OrderStatus {
  const s = String(rawStatus || "").trim().toUpperCase();
  if (s === "SUCCESS" || s === "PAID" || s === "SETTLED" || s === "SETTLEMENT") {
    return "SUCCESS";
  }
  if (s === "EXPIRED" || s === "FAILED" || s === "CANCEL" || s === "CANCELLED") {
    return "EXPIRED";
  }
  return "PENDING";
}

function inferPackageTier(amount: number, keterangan: string): PackageTier {
  const desc = keterangan.toLowerCase();
  if (desc.includes("premium") || amount >= 340000) return "Premium";
  if (desc.includes("standard") || (amount >= 240000 && amount < 340000)) {
    return "Standard";
  }
  return "Basic";
}

function inferTemplateName(keterangan: string): string {
  const desc = keterangan.toLowerCase();
  if (desc.includes("chateau") || desc.includes("regency") || desc.includes("garden")) {
    return "Regency Chateau";
  }
  if (desc.includes("noir")) return "Obsidian Noir";
  if (desc.includes("blush") || desc.includes("floral")) return "Botanical Blush";
  if (desc.includes("gold") || desc.includes("classic")) return "Royal Heritage Gold";
  if (desc.includes("ivory") || desc.includes("elegant")) return "Ivory Champagne";
  return keterangan || "Undangan Digital";
}

export async function createKlikQrisCharge(params: {
  orderId: string;
  amount: number;
  keterangan: string;
  callbackUrl?: string;
  redirectUrl?: string;
}): Promise<{
  mode: "live" | "fallback";
  message: string;
  merchantName: string;
  amountUniq: number;
  totalAmount: number;
  qrisUrl: string;
  qrisImage: string;
  qrisString: string;
  expiredAt: string;
}> {
  const { apiKey, merchantId, baseUrl, origin } = getKlikQrisEnv();
  const defaultExpired = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  if (apiKey && merchantId) {
    try {
      const payload: Record<string, unknown> = {
        order_id: params.orderId,
        id_merchant: merchantId,
        amount: Math.round(params.amount),
        keterangan: params.keterangan,
      };
      if (params.callbackUrl) payload.callback_url = params.callbackUrl;
      if (params.redirectUrl) payload.redirect_url = params.redirectUrl;

      const res = await fetch(`${baseUrl}/qris/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "x-api-key": apiKey,
          id_merchant: merchantId,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(12000),
      });

      const json = await res.json().catch(() => null);
      const d = json?.data;

      if (res.ok && json?.status && d) {
        const qrisString = String(
          d.qris_string || d.qr_string || d.qr_code || d.raw_qris || ""
        ).trim();
        const qrisUrl = normalizeQrisUrl(d.qris_url, origin);
        const amountUniq = Number(d.amount_uniq || 0);
        const totalAmount = Number(d.total_amount || params.amount + amountUniq);
        const qrisImage =
          normalizeQrisImage(d.qris_image, qrisString) ||
          (qrisString ? generateQrSvgDataUri(qrisString) : "");

        return {
          mode: "live",
          message: String(json.message || "QRIS dinamis berhasil dibuat."),
          merchantName: String(d.nama_toko || "Undangan Digital"),
          amountUniq,
          totalAmount,
          qrisUrl,
          qrisImage:
            qrisImage ||
            generateQrSvgDataUri(
              qrisUrl || buildEmvQrisPayload(merchantId, params.orderId, totalAmount)
            ),
          qrisString,
          expiredAt: String(d.expired_at || defaultExpired),
        };
      }

      const apiMsg =
        json?.message ||
        json?.error ||
        `KlikQRIS mengembalikan HTTP ${res.status}.`;
      return buildFallbackCharge(merchantId, params.orderId, params.amount, defaultExpired, apiMsg);
    } catch (err) {
      const reason =
        err instanceof Error ? err.message : "Koneksi ke KlikQRIS gagal.";
      return buildFallbackCharge(
        merchantId,
        params.orderId,
        params.amount,
        defaultExpired,
        `Koneksi ke KlikQRIS tidak tersedia (${reason}).`
      );
    }
  }

  return buildFallbackCharge(
    merchantId || "178274579314",
    params.orderId,
    params.amount,
    defaultExpired,
    "Kredensial KlikQRIS belum dikonfigurasi."
  );
}

function buildFallbackCharge(
  merchantId: string,
  orderId: string,
  amount: number,
  expiredAt: string,
  reason: string
) {
  const amountUniq = Math.floor(10 + Math.random() * 480);
  const totalAmount = amount + amountUniq;
  const qrisString = buildEmvQrisPayload(merchantId, orderId, totalAmount);
  const qrisImage = generateQrSvgDataUri(qrisString);

  return {
    mode: "fallback" as const,
    message: `${reason} Menampilkan barcode QRIS standar lokal.`,
    merchantName: "Undangan Digital",
    amountUniq,
    totalAmount,
    qrisUrl: "",
    qrisImage,
    qrisString,
    expiredAt,
  };
}

export async function fetchKlikQrisTransactionHistory(page = 1): Promise<{
  ok: boolean;
  source: "klikqris-api" | "local-fallback";
  message: string;
  transactions: OrderRecord[];
  pagination: {
    currentPage: number;
    lastPage: number;
    total: number;
    perPage: number;
  };
}> {
  const { apiKey, merchantId, baseUrl, origin } = getKlikQrisEnv();

  if (!apiKey || !merchantId) {
    return {
      ok: false,
      source: "local-fallback",
      message: "Konfigurasi KLIKQRIS_API_KEY / KLIKQRIS_MERCHANT_ID belum lengkap.",
      transactions: [],
      pagination: { currentPage: 1, lastPage: 1, total: 0, perPage: 20 },
    };
  }

  const candidatePaths = [
    `/qris/history?page=${page}`,
    `/qris/transactions?page=${page}`,
    `/transactions?page=${page}`,
  ];

  let lastError = "Endpoint riwayat transaksi KlikQRIS tidak merespons.";

  for (const relPath of candidatePaths) {
    try {
      const res = await fetch(`${baseUrl}${relPath}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "x-api-key": apiKey,
          id_merchant: merchantId,
        },
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });

      if (res.status === 404) {
        continue;
      }

      const json = await res.json().catch(() => null);
      if (!res.ok || !json) {
        lastError = json?.message || `HTTP ${res.status} dari KlikQRIS`;
        continue;
      }

      // Support both paginated (`json.data.data`) and flat (`json.data`) arrays
      const rawContainer = json.data;
      const items: Record<string, unknown>[] = Array.isArray(rawContainer?.data)
        ? rawContainer.data
        : Array.isArray(rawContainer)
        ? rawContainer
        : Array.isArray(json.transactions)
        ? json.transactions
        : [];

      const mapped: OrderRecord[] = items.map((item, idx) => {
        const orderId = String(
          item.order_id || item.transaction_id || item.reference || `KQ-${idx}`
        );
        const amount = Number(item.amount || item.total_amount || 0);
        const amountUniq = Number(item.amount_uniq || 0);
        const totalAmount = Number(item.total_amount || amount + amountUniq);
        const keterangan = String(item.keterangan || item.description || "");
        const createdAt = String(
          item.created_at || item.tanggal || new Date().toISOString()
        );
        const updatedAt = String(item.updated_at || createdAt);

        return {
          orderId,
          userId: "klikqris-merchant",
          customerName: String(
            item.customer_name || item.nama_customer || "Pembeli QRIS"
          ),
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
          updatedAt,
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
          perPage: Number(rawContainer?.per_page || mapped.length || 10),
        },
      };
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : "Gagal menghubungi KlikQRIS API.";
    }
  }

  return {
    ok: false,
    source: "local-fallback",
    message: lastError,
    transactions: [],
    pagination: { currentPage: 1, lastPage: 1, total: 0, perPage: 20 },
  };
}
