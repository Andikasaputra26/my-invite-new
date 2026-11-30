"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import InvitationRenderer from "@/components/invitation/InvitationRenderer";
import { decodeInvitationPayload } from "@/lib/invitationCodec";
import { findLocalInvitationById } from "@/lib/localStore";
import type { InvitationConfig } from "@/lib/types";
import { AlertTriangle, Home } from "lucide-react";

function PublicInvitationView() {
  const params = useParams<{ data: string }>();
  const searchParams = useSearchParams();
  const guestName = searchParams.get("to") || searchParams.get("name") || "";

  const [invitation, setInvitation] = useState<InvitationConfig | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const raw = params.data || "";
    const decoded = decodeInvitationPayload(raw);
    if (decoded) {
      setInvitation(decoded);
      setChecked(true);
      return;
    }

    const localMatch = findLocalInvitationById(raw);
    setInvitation(localMatch);
    setChecked(true);
  }, [params.data]);

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EFE8DD] text-sm text-[#303841]/70">
        Memuat undangan digital...
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EFE8DD] px-4">
        <div className="max-w-md rounded-3xl border border-[#303841]/15 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5722]/15 text-[#FF5722]">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-editorial text-2xl font-bold text-[#303841]">
            Tautan Undangan Tidak Valid
          </h1>
          <p className="mt-2 text-sm text-[#303841]/75">
            Pastikan Anda membuka tautan undangan lengkap yang dibagikan oleh
            mempelai.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5722] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E64A19]"
          >
            <Home className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    );
  }

  return <InvitationRenderer invitation={invitation} guestName={guestName} />;
}

export default function PublicInvitationPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#EFE8DD] text-sm text-[#303841]/70">
          Memuat undangan digital...
        </div>
      }
    >
      <PublicInvitationView />
    </Suspense>
  );
}
