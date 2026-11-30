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

1. Basic — Rp 150.000
- Editor kustomisasi mandiri & tautan tamu (?to=Nama)
- Detail Akad & Resepsi + countdown + Google Maps
- Galeri foto & buku tamu RSVP

2. Standard — Rp 250.000 (Populer)
- Semua fitur Basic
- Timeline kisah cinta (Love Story)
- Musik latar & pengelola daftar tamu WhatsApp

3. Premium — Rp 350.000
- Semua fitur Standard
- Amplop digital (rekening bank & e-wallet)
- 4 tema premium siap pakai & dukungan prioritas`,
  },
  {
    keywords: ["fitur", "feature", "apa saja", "include", "termasuk"],
    response: `Fitur utama Undangan Digital kami:
- 4 tema kurasi elegan (Ivory Champagne, Obsidian Noir, Botanical Blush, Royal Gold)
- Editor mandiri di halaman "Undangan Saya"
- Generator tautan tamu personal (?to=Nama+Tamu)
- Musik latar, galeri foto, story timeline, amplop digital, & RSVP tamu
- Tautan publik mandiri (/u/...) yang langsung bisa dibuka siapa saja.`,
  },
  {
    keywords: ["pesan", "order", "beli", "cara", "bagaimana", "edit", "kustomisasi"],
    response: `Cara membuat & membagikan undangan:
1. Buka Katalog Tema (/templates) lalu pilih tema favorit Anda.
2. Lakukan klaim tema di halaman Checkout atau tombol Buat Undangan.
3. Buka menu "Undangan Saya" untuk mengedit nama mempelai, orang tua, tanggal, lokasi, musik, & amplop digital.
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
  return `Terima kasih telah menghubungi kami! Anda bisa menanyakan seputar:
- Paket & harga (Basic, Standard, Premium)
- Fitur & kustomisasi di Undangan Saya
- Cara membagikan link undangan (?to=Nama+Tamu)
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
        "Halo! Saya asisten Undangan Digital. Ada yang ingin Anda tanyakan tentang tema, paket, atau cara kustomisasi undangan?",
      timeText: "Online",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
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
        body: JSON.stringify({ message: content }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.reply === "string" && data.reply.trim()) {
          replyText = data.reply.trim();
        }
      }
    } catch {
      // Fallback to local FAQ
    }

    if (!replyText) {
      await new Promise((r) => setTimeout(r, 350));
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
    "Apa saja paket & harganya?",
    "Bagaimana cara edit undangan?",
    "Fitur apa saja yang tersedia?",
  ];

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 left-4 z-40 flex items-center gap-2.5 rounded-full bg-[#FF5722] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#FF5722]/30 transition hover:scale-105 hover:bg-[#E64A19] sm:bottom-5 sm:left-5 sm:px-5 sm:py-3.5"
        >
          <FaComments className="text-lg" />
          <span className="hidden sm:inline">Tanya Asisten</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-3 left-3 z-50 flex h-[min(540px,calc(100dvh-1.5rem))] w-[calc(100vw-1.5rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-[#303841]/15 bg-white shadow-2xl animate-slideUp sm:bottom-5 sm:left-5">
          <div className="flex items-center justify-between bg-[#303841] px-5 py-4 text-[#EFE8DD]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#76ABAE]/25 text-[#76ABAE]">
                <FaRobot className="text-lg" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Asisten Undangan</h3>
                <p className="text-xs text-[#76ABAE]">Siap membantu Anda</p>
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
                  <p className="whitespace-pre-wrap">{m.content}</p>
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
              placeholder="Ketik pertanyaan Anda..."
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
