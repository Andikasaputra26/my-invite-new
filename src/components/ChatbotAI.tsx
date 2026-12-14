"use client";

import { useState, useRef, useEffect } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaRobot } from "react-icons/fa";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timeText: string;
}

const knowledgeBase = [
  {
    keywords: ["paket", "harga", "biaya", "price", "pricing"],
    response: `Kami menyediakan 3 paket undangan digital:

1. Paket Basic — Rp 39.000
- Editor kustomisasi mandiri & tautan tamu (?to=Nama)
- Detail Akad & Resepsi + countdown + Google Maps
- Galeri foto & buku tamu RSVP

2. Paket Standard — Rp 75.000 (Populer)
- Semua fitur Basic
- Timeline kisah cinta (Love Story)
- Musik latar & pengelola daftar tamu WhatsApp

3. Paket Premium — Rp 149.000
- Semua fitur Standard
- Amplop digital (rekening bank & e-wallet)
- 5 tema premium siap pakai & dukungan prioritas`,
  },
  {
    keywords: ["tema", "template", "desain", "desainnya"],
    response: `Tersedia 5 tema kurasi di Katalog (/templates):
- Ivory Champagne (Botanical Valley — Paket Standard)
- Obsidian Noir (Toile Classic Blue — Paket Premium)
- Botanical Blush (Romantic Floral — Paket Basic)
- Royal Heritage Gold (Classic Timeless — Paket Premium)
- Regency Chateau (European Garden — Paket Premium)`,
  },
  {
    keywords: ["bayar", "qris", "klikqris", "pembayaran", "checkout"],
    response: `Pembayaran menggunakan KlikQRIS (barcode QRIS dinamis) di halaman /checkout yang mendukung GoPay, OVO, DANA, ShopeePay, BCA, Mandiri, BRI, dan seluruh m-banking. Setelah terbayar, template langsung aktif di menu "Undangan Saya".`,
  },
  {
    keywords: ["fitur", "feature", "apa saja", "include", "termasuk"],
    response: `Fitur utama Undangan Digital kami:
- 5 tema kurasi elegan (Ivory Champagne, Obsidian Noir, Botanical Blush, Royal Gold, & Regency Chateau)
- Editor mandiri di halaman "Undangan Saya"
- Generator tautan tamu personal (?to=Nama+Tamu)
- Musik latar, galeri foto, story timeline, amplop digital, & RSVP tamu
- Tautan publik mandiri (/u/...) yang langsung bisa dibuka siapa saja.`,
  },
  {
    keywords: ["pesan", "order", "beli", "cara", "bagaimana", "edit", "kustomisasi"],
    response: `Cara membuat & membagikan undangan:
1. Buka Katalog Tema (/templates) lalu pilih tema favorit Anda.
2. Lakukan pembayaran KlikQRIS di halaman Checkout (/checkout).
3. Buka menu "Undangan Saya" (/my-invitations) untuk mengedit nama mempelai, orang tua, tanggal, lokasi, musik, & amplop digital.
4. Salin tautan publik (/u/...) atau buat link khusus tamu (?to=Nama+Tamu) dan kirim via WhatsApp!`,
  },
  {
    keywords: ["kontak", "hubungi", "whatsapp", "wa", "telp"],
    response: `Hubungi tim kami via:
- WhatsApp: +62 812-3456-7890
- Email: halo@undangandigital.id
Jam layanan: Senin - Minggu (09.00 - 21.00 WIB).`,
  },
];

function findBestResponse(userInput: string): string {
  const input = userInput.toLowerCase();
  for (const item of knowledgeBase) {
    if (item.keywords.some((kw) => input.includes(kw))) {
      return item.response;
    }
  }
  return `Saat ini koneksi ke Gemini AI sedang offline, jadi saya memakai mode bantuan cepat website. Anda bisa menanyakan seputar:
- Paket, tema & harga (Basic, Standard, Premium)
- Pembayaran barcode KlikQRIS
- Cara edit undangan di Undangan Saya & link tamu (?to=Nama+Tamu)
- Kontak WhatsApp: +62 812-3456-7890`;
}

function nowTimeText(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ChatbotAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Halo! Saya asisten AI Undangan Digital (didukung Gemini AI). Anda bisa bertanya tentang tema, paket, pembayaran KlikQRIS, cara edit undangan, maupun pertanyaan random apa saja!",
      timeText: "Online",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState<"gemini" | "fallback">("gemini");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const sendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? inputMessage).trim();
    if (!content || isLoading) return;

    const historySnapshot = messages
      .filter((m) => m.id !== "welcome")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
      timeText: nowTimeText(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInputMessage("");
    setIsLoading(true);

    let replyText = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, history: historySnapshot }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.reply === "string" && data.reply.trim()) {
          replyText = data.reply.trim();
          setAiStatus("gemini");
        }
      }
    } catch {
      // Fallback handled below
    }

    if (!replyText) {
      setAiStatus("fallback");
      await new Promise((r) => setTimeout(r, 300));
      replyText = findBestResponse(content);
    }

    const botMsg: Message = {
      id: `a-${Date.now()}`,
      role: "assistant",
      content: replyText,
      timeText: nowTimeText(),
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsLoading(false);
  };

  const quickQuestions = [
    "Apa saja tema & paket harganya?",
    "Bagaimana cara bayar pakai KlikQRIS & edit undangan?",
    "Buatkan 3 kalimat ucapan pernikahan yang menyentuh",
  ];

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#FF5722] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#FF5722]/30 transition hover:scale-105 hover:bg-[#E64A19] sm:bottom-5 sm:right-5 sm:px-5 sm:py-3.5"
        >
          <FaComments className="text-lg" />
          <span className="hidden sm:inline">Tanya AI</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-3 right-3 z-50 flex h-[min(540px,calc(100dvh-1.5rem))] w-[calc(100vw-1.5rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-[#303841]/15 bg-white shadow-2xl animate-slideUp sm:bottom-5 sm:right-5">
          <div className="flex items-center justify-between bg-[#303841] px-5 py-4 text-[#EFE8DD]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#76ABAE]/25 text-[#76ABAE]">
                <FaRobot className="text-lg" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Asisten AI</h3>
                <p className="text-xs text-[#76ABAE]">
                  {aiStatus === "gemini"
                    ? "Gemini AI • Siap menjawab apa saja"
                    : "Mode Offline • FAQ Website"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup chat"
              className="rounded-full bg-white/15 p-2 transition hover:bg-[#FF5722]"
            >
              <FaTimes />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#EFE8DD]/45 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-[#FF5722] text-white"
                      : "rounded-bl-sm border border-[#303841]/10 bg-white text-[#303841] shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{m.content}</p>
                  <p
                    className={`mt-1 text-[10px] ${
                      m.role === "user" ? "text-white/75" : "text-[#303841]/50"
                    }`}
                  >
                    {m.timeText}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#303841]/10 bg-white px-4 py-3 shadow-sm">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF5722]" />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-[#76ABAE]"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-[#303841]"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                </div>
              </div>
            )}

            {messages.length === 1 && (
              <div className="space-y-2 pt-2">
                <p className="text-center text-xs font-medium text-[#303841]/55">
                  Pertanyaan cepat:
                </p>
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="w-full rounded-xl border border-[#76ABAE]/40 bg-white px-3.5 py-2 text-left text-xs font-medium text-[#303841] transition hover:border-[#76ABAE] hover:bg-[#76ABAE]/15"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex gap-2 border-t border-[#303841]/10 bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Tanya soal undangan atau apa saja..."
              disabled={isLoading}
              className="flex-1 rounded-full border border-[#303841]/25 bg-white px-4 py-2.5 text-sm text-[#303841] outline-none focus:border-[#76ABAE] focus:ring-2 focus:ring-[#76ABAE]/30"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              aria-label="Kirim pesan"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF5722] text-white shadow transition hover:bg-[#E64A19] disabled:opacity-50"
            >
              <FaPaperPlane className="text-sm" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
