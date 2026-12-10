import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  if (request.headers.has("next-action")) {
    return NextResponse.json(
      {
        error: "Versi aplikasi telah diperbarui. Silakan muat ulang halaman.",
        reloadRequired: true,
      },
      {
        status: 409,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
