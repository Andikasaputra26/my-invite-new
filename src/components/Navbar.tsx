"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { Menu, X, LayoutDashboard, LogOut, UserCheck } from "lucide-react";
import { getCurrentSession, logoutLocalSession } from "@/lib/localStore";
import type { SessionUser } from "@/lib/types";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState<SessionUser | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === "/";

  const navItems = [
    { label: "Beranda", href: isHome ? "#home" : "/#home" },
    { label: "Katalog", href: "/templates" },
    { label: "Fitur", href: isHome ? "#fitur" : "/#fitur" },
    { label: "Paket", href: isHome ? "#paket" : "/#paket" },
    { label: "Kontak", href: isHome ? "#kontak" : "/#kontak" },
  ];

  useEffect(() => {
    const syncSession = () => setSession(getCurrentSession());
    syncSession();
    window.addEventListener("ud-auth-change", syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener("ud-auth-change", syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isOpen && menuRef.current) {
      gsap.fromTo(
        menuRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: "power1.out" }
      );
      gsap.fromTo(
        menuRef.current.querySelectorAll(".mobile-nav-item"),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [isOpen]);

  const handleLogout = () => {
    logoutLocalSession();
    setIsOpen(false);
    router.push("/");
  };

  const useDarkHeader = isHome && !scrolled;

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        useDarkHeader
          ? "bg-gradient-to-b from-[#303841]/85 to-transparent py-4 text-[#EFE8DD]"
          : "border-b border-[#76ABAE]/25 bg-[#EFE8DD]/95 py-3 text-[#303841] shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-baseline gap-1.5">
          <span
            className={`font-script text-3xl sm:text-4xl ${
              useDarkHeader ? "text-[#76ABAE]" : "text-[#FF5722]"
            }`}
          >
            Undangan
          </span>
          <span
            className={`font-editorial text-xl font-bold tracking-wide sm:text-2xl ${
              useDarkHeader ? "text-[#EFE8DD]" : "text-[#303841]"
            }`}
          >
            Digital
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative py-1 transition-colors ${
                  active
                    ? "font-semibold text-[#FF5722]"
                    : useDarkHeader
                    ? "text-[#EFE8DD]/90 hover:text-white"
                    : "text-[#303841]/80 hover:text-[#FF5722]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-[#FF5722] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/my-invitations"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              useDarkHeader
                ? "border border-[#76ABAE]/60 bg-[#303841]/60 text-[#EFE8DD] hover:bg-[#76ABAE]/25"
                : "border border-[#76ABAE]/50 bg-[#76ABAE]/15 text-[#303841] hover:bg-[#76ABAE]/25"
            }`}
          >
            <LayoutDashboard className="h-4 w-4 text-[#76ABAE]" />
            <span>Undangan Saya</span>
          </Link>

          {session ? (
            <div className="flex items-center gap-2">
              <Link
                href="/my-invitations"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold ${
                  useDarkHeader
                    ? "bg-[#EFE8DD]/15 text-[#EFE8DD]"
                    : "bg-[#303841]/10 text-[#303841]"
                }`}
              >
                <UserCheck className="h-3.5 w-3.5 text-[#76ABAE]" />
                <span className="max-w-[120px] truncate">{session.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                title="Keluar"
                aria-label="Keluar dari akun"
                className={`rounded-full p-2 transition ${
                  useDarkHeader
                    ? "text-[#EFE8DD]/80 hover:bg-white/15 hover:text-white"
                    : "text-[#303841]/70 hover:bg-[#303841]/10 hover:text-[#FF5722]"
                }`}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5722] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-[#FF5722]/25 transition-all hover:scale-[1.03] hover:bg-[#E64A19] hover:shadow-lg"
            >
              <span>Masuk / Daftar</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          aria-label="Buka menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={`rounded-xl p-2 transition lg:hidden ${
            useDarkHeader
              ? "text-[#EFE8DD] hover:bg-white/15"
              : "text-[#303841] hover:bg-[#303841]/10"
          }`}
          onClick={() => setIsOpen(true)}
        >
          <Menu size={26} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-0 z-[70] flex h-[100dvh] flex-col bg-[#EFE8DD]/98 backdrop-blur-xl lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#303841]/10 px-5 py-4">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-baseline gap-1.5"
            >
              <span className="font-script text-3xl text-[#FF5722]">
                Undangan
              </span>
              <span className="font-editorial text-xl font-bold text-[#303841]">
                Digital
              </span>
            </Link>
            <button
              aria-label="Tutup menu"
              className="rounded-xl p-2 text-[#303841] hover:bg-[#303841]/10"
              onClick={() => setIsOpen(false)}
            >
              <X size={26} />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="mobile-nav-item rounded-2xl px-4 py-3 text-lg font-semibold text-[#303841] transition hover:bg-[#76ABAE]/20 hover:text-[#FF5722]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/my-invitations"
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item mt-2 flex items-center gap-3 rounded-2xl border border-[#76ABAE]/50 bg-[#76ABAE]/15 px-4 py-3.5 text-base font-semibold text-[#303841]"
              >
                <LayoutDashboard className="h-5 w-5 text-[#76ABAE]" />
                <span>Undangan Saya</span>
              </Link>
            </div>

            <div className="mt-8 space-y-3 border-t border-[#303841]/10 pt-6">
              {session ? (
                <>
                  <div className="rounded-2xl border border-[#303841]/10 bg-white/80 p-4">
                    <p className="text-xs font-medium text-[#303841]/60">
                      Masuk sebagai
                    </p>
                    <p className="font-semibold text-[#303841]">{session.name}</p>
                    <p className="text-xs text-[#303841]/70">{session.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#303841]/25 bg-white py-3 text-sm font-semibold text-[#303841] hover:bg-[#303841]/5"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Keluar</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="mobile-nav-item flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5722] py-3.5 text-base font-semibold text-white shadow-lg"
                >
                  <span>Masuk / Daftar Customer</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
