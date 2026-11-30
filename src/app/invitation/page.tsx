"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import InvitationRenderer from "@/components/invitation/InvitationRenderer";
import { createDefaultInvitationConfig, TEMPLATES } from "@/lib/constants";
import type { ThemeKey } from "@/lib/types";

function DemoInvitationContent() {
  const searchParams = useSearchParams();
  const themeParam = (searchParams.get("theme") || "elegant") as ThemeKey;
  const guestName = searchParams.get("to") || searchParams.get("name") || "";

  const demoInvitation = useMemo(() => {
    const matched =
      TEMPLATES.find((t) => t.themeKey === themeParam) || TEMPLATES[0];
    return createDefaultInvitationConfig(matched, "demo-preview");
  }, [themeParam]);

  return (
    <InvitationRenderer invitation={demoInvitation} guestName={guestName} />
  );
}

export default function InvitationDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#faf7f2] text-sm text-slate-500">
          Memuat demo undangan...
        </div>
      }
    >
      <DemoInvitationContent />
    </Suspense>
  );
}
