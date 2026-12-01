import { NextRequest, NextResponse } from "next/server";
import { getKlikQrisEnv, mapKlikQrisStatus } from "@/lib/klikqris";
import { getServerOrder, updateServerOrderStatus } from "@/lib/serverOrders";

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("order_id")?.trim() || "";
  if (!orderId) {
    return NextResponse.json(
      { error: "Parameter order_id wajib disertakan." },
      { status: 400 }
    );
  }

  const localOrder = await getServerOrder(orderId);
  if (localOrder?.status === "SUCCESS") {
    return NextResponse.json({
      ok: true,
      status: "SUCCESS",
      order: localOrder,
      source: "local-store",
    });
  }

  const { apiKey, merchantId, baseUrl } = getKlikQrisEnv();

  if (apiKey && merchantId) {
    const statusUrls = [
      `${baseUrl}/qris/status/${encodeURIComponent(orderId)}`,
      `${baseUrl}/sandbox/qris/status/${encodeURIComponent(orderId)}`,
    ];

    for (const url of statusUrls) {
      try {
        const res = await fetch(url, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "x-api-key": apiKey,
            id_merchant: merchantId,
          },
          signal: AbortSignal.timeout(10000),
          cache: "no-store",
        });

        if (res.status === 404) continue;

        const data = await res.json().catch(() => null);
        if (res.ok && data?.status && data?.data) {
          const mappedStatus = mapKlikQrisStatus(data.data.status);
          const updated = await updateServerOrderStatus(
            orderId,
            mappedStatus,
            data.data.paid_at || null
          );
          return NextResponse.json({
            ok: true,
            status: mappedStatus,
            order: updated || localOrder,
            source: "klikqris-live",
          });
        }
      } catch {
        // Try next or fallback
      }
    }
  }

  return NextResponse.json({
    ok: true,
    status: localOrder?.status || "PENDING",
    order: localOrder,
    source: "local-store",
  });
}
