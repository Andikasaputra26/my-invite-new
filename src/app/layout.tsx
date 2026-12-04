import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Undangan Digital — Marketplace Undangan Pernikahan Elegan",
  description:
    "Buat, kustomisasi, dan bagikan undangan pernikahan digital yang elegan, interaktif, dan responsif dengan mudah.",
  icons: {
    icon: [{ url: "/vercel.svg", type: "image/svg+xml" }],
    shortcut: ["/vercel.svg"],
    apple: [{ url: "/vercel.svg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body
        className="min-h-screen bg-[#EFE8DD] font-sans text-[#303841] antialiased selection:bg-[#76ABAE]/30 selection:text-[#303841]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
