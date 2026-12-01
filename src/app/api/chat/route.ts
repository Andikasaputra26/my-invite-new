import { NextRequest, NextResponse } from "next/server";
import { PACKAGES, TEMPLATES } from "@/lib/constants";

interface ChatHistoryItem {
  id?: string;
  role: "user" | "assistant";
  content: string;
}

const WEBSITE_SYSTEM_PROMPT = `Kamu adalah Asisten AI resmi untuk website marketplace "Undangan Digital" sekaligus asisten pintar serba bisa.

Tugas utamamu:
1. Menjawab semua pertanyaan tentang website Undangan Digital dengan akurat berdasarkan informasi berikut.
2. Menjawab pertanyaan umum / random apa pun dari pengguna (pengetahuan umum, saran acara pernikahan, pantun/ucapan, teknologi, matematika, penulisan teks, dll.) secara ramah, jelas, dan membantu.

=== INFORMASI LENGKAP WEBSITE UNDANGAN DIGITAL ===
- Nama Platform: Undangan Digital (Marketplace & Editor Undangan Pernikahan Digital).
- Cara Kerja & Penyimpanan: Berjalan ringan tanpa backend database rumit; akun customer dan draf undangan tersimpan per akun di browser (localStorage) pada menu "Undangan Saya" (/my-invitations), sedangkan tautan undangan publik (/u/[data]) bersifat mandiri sehingga bisa dibuka oleh siapa saja di perangkat mana pun.
- Halaman Utama Website:
  * Beranda (/) — Hero, Katalog Tema, Fitur Unggulan, Pilihan Paket, Cara Pemesanan, Promo, Testimoni, & Asisten AI.
  * Katalog Tema (/templates) — Melihat semua tema beserta filter paket & live mobile preview.
  * Demo Undangan (/invitation) — Pratinjau interaktif setiap tema.
  * Checkout & Pembayaran (/checkout) — Pembayaran instan memakai KlikQRIS (scan barcode QRIS dinamis untuk GoPay, OVO, DANA, ShopeePay, BCA, Mandiri, BRI, dan m-banking). Setelah lunas, template otomatis masuk ke "Undangan Saya".
  * Login / Daftar (/login) — Autentikasi akun customer (tersedia akun demo: demo@undangandigital.id / Demo123!).
  * Undangan Saya (/my-invitations) & Editor (/my-invitations/[id]) — Mengedit nama mempelai, orang tua, foto, kutipan ayat/doa, tanggal & alamat Akad & Resepsi, link Google Maps, galeri foto, timeline kisah cinta (Love Story), rekening amplop digital, musik latar, serta generator link tamu personal (?to=Nama+Tamu) dan kirim langsung ke WhatsApp.
  * Superadmin Laporan Penjualan (/admin) — Memantau omzet, transaksi KlikQRIS, breakdown per paket/tema, dan ekspor CSV.
- Daftar Paket & Harga:
${PACKAGES.map(
  (p) =>
    `  * Paket ${p.name}: Rp ${p.price.toLocaleString("id-ID")} — ${p.tagline}. Fitur: ${p.features.join(", ")}.`
).join("\n")}
- Daftar Tema Template Tersedia:
${TEMPLATES.map(
  (t) =>
    `  * ${t.name} (${t.category}, Paket ${t.packageTier}, Rp ${t.price.toLocaleString("id-ID")}): ${t.description}`
).join("\n")}
- Musik Latar Tersedia: Romantic Piano Serenade, Acoustic Morning Breeze, Classical Strings Prelude, Garden Harp Reverie.
- Kontak Resmi: WhatsApp +62 812-3456-7890 | Email: halo@undangandigital.id.

Panduan gaya jawaban:
- Gunakan Bahasa Indonesia secara default (atau ikuti bahasa pengguna jika bertanya dalam bahasa lain).
- Jawab singkat, rapi, ramah, dan langsung ke inti pertanyaan.
- Jika pertanyaan tentang website, berikan jawaban akurat sesuai data di atas. Jika pertanyaan random/di luar topik website, jawab langsung dengan pengetahuanmu sebagai AI tanpa menolak.`;

interface GeminiAttempt {
  url: string;
  body: Record<string, unknown>;
}

function buildGeminiEndpoints(
  apiKey: string,
  contents: { role: string; parts: { text: string }[] }[]
): GeminiAttempt[] {
  const payload = {
    systemInstruction: {
      parts: [{ text: WEBSITE_SYSTEM_PROMPT }],
    },
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
    },
  };

  const isExpressKey = apiKey.startsWith("AQ.");

  if (isExpressKey) {
    return [
      {
        url: "https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent",
        body: payload,
      },
      {
        url: "https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.0-flash:generateContent",
        body: payload,
      },
      {
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        body: payload,
      },
    ];
  }

  return [
    {
      url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      body: payload,
    },
    {
      url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      body: payload,
    },
  ];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const rawHistory = Array.isArray(body?.history)
      ? (body.history as ChatHistoryItem[])
      : [];

    if (!message) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const apiKey = (
      process.env.GEMINI_KEY ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      ""
    ).trim();

    if (!apiKey) {
      return NextResponse.json({
        reply: null,
        provider: "fallback",
        reason: "GEMINI_KEY belum dikonfigurasi.",
      });
    }

    const cleanHistory = rawHistory
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0 &&
          m.id !== "welcome"
      )
      .slice(-10)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.trim() }],
      }));

    const contents = [
      ...cleanHistory,
      { role: "user", parts: [{ text: message }] },
    ];

    const attempts = buildGeminiEndpoints(apiKey, contents);
    let lastError = "";

    for (const attempt of attempts) {
      try {
        const res = await fetch(attempt.url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify(attempt.body),
          signal: AbortSignal.timeout(15000),
        });

        const data = await res.json().catch(() => null);

        if (!res.ok) {
          lastError =
            data?.error?.message || `HTTP ${res.status} dari Gemini API`;
          continue;
        }

        const candidateText = data?.candidates?.[0]?.content?.parts
          ?.map((p: { text?: string }) => p.text || "")
          .join("")
          .trim();

        if (candidateText) {
          return NextResponse.json({
            reply: candidateText,
            provider: "gemini",
          });
        }
      } catch (err) {
        lastError =
          err instanceof Error ? err.message : "Gagal menghubungi Gemini API.";
      }
    }

    return NextResponse.json({
      reply: null,
      provider: "fallback",
      reason: lastError || "Gemini API tidak mengembalikan respons.",
    });
  } catch {
    return NextResponse.json({ reply: null, provider: "fallback" });
  }
}
