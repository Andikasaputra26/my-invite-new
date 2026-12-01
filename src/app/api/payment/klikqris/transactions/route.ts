import { NextRequest, NextResponse } from "next/server";
import { fetchKlikQrisTransactionHistory } from "@/lib/klikqris";

export async function GET(request: NextRequest) {
  const pageParam = Number(request.nextUrl.searchParams.get("page") || "1");
  const page = Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;

  const result = await fetchKlikQrisTransactionHistory(page);
  return NextResponse.json(result);
}
