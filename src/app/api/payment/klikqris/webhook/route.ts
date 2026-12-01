import { NextRequest, NextResponse } from "next/server";
import { updateServerOrderStatus } from "@/lib/serverOrders";
import type { OrderStatus } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const orderId = String(body?.order_id || body?.data?.order_id || "").trim();
    const rawStatus = String(body?.status || body?.data?.status || "").toUpperCase();
    const paidAt = body?.paid_at || body?.data?.paid_at || new Date().toISOString();

    if (!orderId) {
      return NextResponse.json(
        { ok: false, message: "order_id required" },
        { status: 400 }
      );
    }

    const mappedStatus: OrderStatus =
      rawStatus === "SUCCESS" || rawStatus === "PAID"
        ? "SUCCESS"
        : rawStatus === "EXPIRED"
        ? "EXPIRED"
        : "PENDING";

    const updated = await updateServerOrderStatus(orderId, mappedStatus, paidAt);

    return NextResponse.json({
      ok: true,
      order_id: orderId,
      status: mappedStatus,
      found: Boolean(updated),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid webhook payload" },
      { status: 400 }
    );
  }
}
