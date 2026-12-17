import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Undangan Digital — Marketplace Undangan Pernikahan Elegan",
  description:
    "Buat, kustomisasi, dan bagikan undangan pernikahan digital yang elegan, interaktif, dan responsif dengan mudah.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg" }],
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Great+Vibes&family=Inria+Serif:ital,wght@0,300;0,400;0,700;1,300;1,400&family=MonteCarlo&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Nunito+Sans:wght@400;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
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
