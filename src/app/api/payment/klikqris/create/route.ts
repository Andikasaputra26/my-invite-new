import { NextRequest, NextResponse } from "next/server";
import { PACKAGES, TEMPLATES } from "@/lib/constants";
import { createKlikQrisCharge } from "@/lib/klikqris";
import { upsertServerOrder } from "@/lib/serverOrders";
import type { OrderRecord, PackageTier } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Payload request tidak valid." },
        { status: 400 }
      );
    }

    const template =
      TEMPLATES.find((t) => t.id === body.templateId || t.slug === body.templateSlug) ||
      TEMPLATES[0];
    const pkg =
      PACKAGES.find((p) => p.id === (body.packageTier as PackageTier)) ||
      PACKAGES[1];

    const customerName = String(body.customerName || "Customer").trim();
    const customerEmail = String(body.customerEmail || "").trim();
    const customerWhatsapp = String(body.customerWhatsapp || "").trim();
    const groomName = String(body.groomName || "Mempelai Pria").trim();
    const brideName = String(body.brideName || "Mempelai Wanita").trim();
    const userId = String(body.userId || "guest").trim();

    if (!customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Nama lengkap dan email pemesan wajib diisi." },
        { status: 400 }
      );
    }

    const orderId = `UD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const amount = pkg.price;
    const keterangan = `Undangan Digital - ${template.name} (${pkg.name}) - ${groomName} & ${brideName}`;

    const originHeader = request.nextUrl.origin;
    const charge = await createKlikQrisCharge({
      orderId,
      amount,
      keterangan,
      callbackUrl: `${originHeader}/api/payment/klikqris/webhook`,
      redirectUrl: `${originHeader}/checkout`,
    });

    const now = new Date().toISOString();
    const order: OrderRecord = {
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
      amountUniq: charge.amountUniq,
      totalAmount: charge.totalAmount,
      paymentMethod: "klikqris",
      status: "PENDING",
      qrisUrl: charge.qrisUrl,
      qrisImage: charge.qrisImage,
      qrisString: charge.qrisString,
      merchantName: charge.merchantName,
      expiredAt: charge.expiredAt,
      paidAt: null,
      gatewayMode: charge.mode,
      gatewayMessage: charge.message,
      createdAt: now,
      updatedAt: now,
    };

    await upsertServerOrder(order);

    return NextResponse.json({
      ok: true,
      order,
    });
  } catch (error) {
    console.error("KlikQRIS create error:", error);
    return NextResponse.json(
      { error: "Gagal memproses transaksi KlikQRIS." },
      { status: 500 }
    );
  }
}
