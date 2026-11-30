import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: null, fallback: true });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 600,
        messages: [
          {
            role: "user",
            content: `Anda adalah asisten layanan pelanggan untuk Undangan Digital (tanpa backend database; data undangan dikelola langsung di halaman "Undangan Saya" via browser dan dibagikan lewat tautan mandiri /u/...).
Paket tersedia: Basic (Rp 150.000), Standard (Rp 250.000), Premium (Rp 350.000).
Tema tersedia: Ivory Champagne, Obsidian Noir, Botanical Blush, Royal Heritage Gold.
Jawab singkat, ramah, dan informatif dalam Bahasa Indonesia:

${message}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ reply: null, fallback: true });
    }

    const data = await response.json();
    const reply = data?.content?.[0]?.text || null;
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: null, fallback: true });
  }
}
