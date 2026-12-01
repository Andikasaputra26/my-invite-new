import { NextRequest, NextResponse } from "next/server";
import { fetchKlikQrisTransactionHistory } from "@/lib/klikqris";
import {
  listServerOrders,
  updateServerOrderStatus,
  upsertServerOrder,
} from "@/lib/serverOrders";
import type { OrderRecord, OrderStatus } from "@/lib/types";

export async function GET(request: NextRequest) {
  const pageParam = Number(request.nextUrl.searchParams.get("page") || "1");
  const page = Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;

  const [apiResult, localServerOrders] = await Promise.all([
    fetchKlikQrisTransactionHistory(page),
    listServerOrders(),
  ]);

  // Merge live KlikQRIS API transactions with local checkout metadata
  const mergedMap = new Map<string, OrderRecord>();

  for (const local of localServerOrders) {
    mergedMap.set(local.orderId, local);
  }

  for (const remote of apiResult.transactions) {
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
        gatewayMode: "live",
      });
    } else {
      mergedMap.set(remote.orderId, remote);
    }
  }

  const orders = Array.from(mergedMap.values()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  const paidOrders = orders.filter((o) => o.status === "SUCCESS");
  const pendingOrders = orders.filter((o) => o.status === "PENDING");
  const expiredOrders = orders.filter((o) => o.status === "EXPIRED");

  const totalRevenue = paidOrders.reduce(
    (sum, o) => sum + Number(o.totalAmount || o.amount || 0),
    0
  );
  const pendingRevenue = pendingOrders.reduce(
    (sum, o) => sum + Number(o.totalAmount || o.amount || 0),
    0
  );

  return NextResponse.json({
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
      pendingRevenue,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const order = (await request.json().catch(() => null)) as OrderRecord | null;
    if (!order?.orderId) {
      return NextResponse.json(
        { error: "orderId wajib disertakan." },
        { status: 400 }
      );
    }
    const saved = await upsertServerOrder(order);
    return NextResponse.json({ ok: true, order: saved });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan order." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const orderId = String(body?.orderId || "").trim();
    const status = String(body?.status || "").toUpperCase() as OrderStatus;

    if (!orderId || !["PENDING", "SUCCESS", "EXPIRED"].includes(status)) {
      return NextResponse.json(
        { error: "orderId dan status valid wajib diisi." },
        { status: 400 }
      );
    }

    const updated = await updateServerOrderStatus(
      orderId,
      status,
      status === "SUCCESS" ? new Date().toISOString() : null
    );
    if (!updated) {
      return NextResponse.json(
        { error: "Order tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, order: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui status order." },
      { status: 500 }
    );
  }
}
