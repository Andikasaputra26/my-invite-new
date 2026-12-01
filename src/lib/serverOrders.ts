import { promises as fs } from "node:fs";
import path from "node:path";
import type { OrderRecord, OrderStatus } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const SEED_ORDERS: OrderRecord[] = [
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
    updatedAt: "2026-11-28T10:14:22.000Z",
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
    updatedAt: "2026-11-29T14:32:10.000Z",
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
    updatedAt: "2026-11-30T08:05:40.000Z",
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
    updatedAt: "2026-11-30T11:20:00.000Z",
  },
];

declare global {
  var __udOrdersCache: OrderRecord[] | undefined;
}

async function readOrdersFromDisk(): Promise<OrderRecord[]> {
  if (globalThis.__udOrdersCache) {
    return globalThis.__udOrdersCache;
  }
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as OrderRecord[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      globalThis.__udOrdersCache = parsed;
      return parsed;
    }
  } catch {
    // Initialize with seed data below
  }

  globalThis.__udOrdersCache = [...SEED_ORDERS];
  await writeOrdersToDisk(globalThis.__udOrdersCache);
  return globalThis.__udOrdersCache;
}

async function writeOrdersToDisk(orders: OrderRecord[]): Promise<void> {
  globalThis.__udOrdersCache = orders;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
  } catch {
    // Keep in-memory cache even if filesystem is read-only
  }
}

export async function listServerOrders(): Promise<OrderRecord[]> {
  const orders = await readOrdersFromDisk();
  return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getServerOrder(orderId: string): Promise<OrderRecord | null> {
  const orders = await readOrdersFromDisk();
  return orders.find((o) => o.orderId === orderId) || null;
}

export async function upsertServerOrder(order: OrderRecord): Promise<OrderRecord> {
  const orders = await readOrdersFromDisk();
  const idx = orders.findIndex((o) => o.orderId === order.orderId);
  if (idx >= 0) {
    orders[idx] = { ...orders[idx], ...order, updatedAt: new Date().toISOString() };
  } else {
    orders.unshift(order);
  }
  await writeOrdersToDisk(orders);
  return idx >= 0 ? orders[idx] : order;
}

export async function updateServerOrderStatus(
  orderId: string,
  status: OrderStatus,
  paidAt?: string | null
): Promise<OrderRecord | null> {
  const orders = await readOrdersFromDisk();
  const idx = orders.findIndex((o) => o.orderId === orderId);
  if (idx === -1) return null;

  const now = new Date().toISOString();
  orders[idx] = {
    ...orders[idx],
    status,
    paidAt:
      status === "SUCCESS"
        ? paidAt || orders[idx].paidAt || now
        : orders[idx].paidAt,
    updatedAt: now,
  };
  await writeOrdersToDisk(orders);
  return orders[idx];
}
