"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  CalendarCheck,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/data/siteData";

const navItems = [
  { href: "/", key: "navHome" as const },
  { href: "/about", key: "navAbout" as const },
  { href: "/services", key: "navServices" as const },
  { href: "/gallery", key: "navGallery" as const },
  { href: "/testimonials", key: "navTestimonials" as const },
  { href: "/contact", key: "navContact" as const },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waLink = getWhatsAppUrl(t.defaultWaMsg);
  const brandName = t.brandTitle || "Pandit Yash Bairagi Ji";

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-hidden shadow-md">
      {/* Top Crimson Bar */}
      <div className="bg-[#5A0707] px-2.5 py-1.5 text-[11px] text-amber-100 sm:px-4 sm:text-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5">
          <span className="truncate font-semibold tracking-wide text-amber-200">
            {t.topLeft}
          </span>

          <span className="hidden items-center gap-1 font-medium text-amber-100 md:flex">
            <MapPin className="h-3.5 w-3.5 text-amber-300" />
            {t.topCity}
          </span>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={`tel:+91${DISPLAY_PHONE}`}
              className="hidden items-center gap-1 font-semibold text-white hover:text-amber-200 sm:flex"
            >
              <Phone className="h-3.5 w-3.5 text-amber-300" />
              <span>+91 {DISPLAY_PHONE}</span>
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white shadow transition hover:bg-emerald-500 sm:px-2.5 sm:text-[11px]"
            >
              <MessageCircle className="h-3 w-3 shrink-0" />
              <span>{t.navCallWa}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main White & Gold Navigation Bar */}
      <div className="border-b-2 border-amber-500/80 bg-[#FFFDF9]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:px-4">
          {/* Brand Logo + Name */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-w-0 items-center gap-2"
          >
            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-amber-500 bg-black shadow-sm sm:h-11 sm:w-11">
              <img
                src="/images/logo.jpg"
                alt={brandName}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-xs font-extrabold text-[#5A0707] sm:text-lg">
                {brandName}
              </div>
              <div className="hidden truncate text-[11px] font-medium text-amber-900/80 sm:block">
                {t.brandSub}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#7A0C0C] text-amber-200 shadow-sm"
                      : "text-stone-800 hover:bg-amber-100/80 hover:text-[#7A0C0C]"
                  }`}
                >
                  {t[item.key]}
                </Link>
              );
            })}
          </nav>

          {/* Language Switcher + Book Puja CTA + 3-Line Menu Button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="flex items-center overflow-hidden rounded-full border border-amber-500 bg-amber-50 p-0.5 text-[10px] font-bold sm:text-[11px]">
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`rounded-full px-1.5 py-0.5 transition sm:px-2 ${
                  lang === "hi"
                    ? "bg-[#7A0C0C] text-white"
                    : "text-stone-700 hover:text-[#7A0C0C]"
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-1.5 py-0.5 transition sm:px-2 ${
                  lang === "en"
                    ? "bg-[#7A0C0C] text-white"
                    : "text-stone-700 hover:text-[#7A0C0C]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hidden items-center gap-1 rounded-md bg-gradient-to-r from-[#8B1111] to-[#5A0707] px-3 py-1.5 text-xs font-bold text-white shadow transition hover:opacity-95 sm:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{t.navBookPuja}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-amber-500/80 bg-[#FFF5DF] text-[#5A0707] shadow-sm transition hover:bg-amber-100 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible 3-Line Mobile / Tablet Menu Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-amber-300/80 bg-[#FFF8EB] px-3 py-3 shadow-inner lg:hidden">
            <div className="mx-auto flex max-w-6xl flex-col gap-1.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? "bg-[#7A0C0C] text-amber-200 shadow-sm"
                        : "text-[#4E0B0B] hover:bg-amber-200/60"
                    }`}
                  >
                    {t[item.key]}
                  </Link>
                );
              })}

              <div className="mt-1.5 flex flex-wrap items-center gap-2 border-t border-amber-300/70 pt-2.5">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8B1111] to-[#5A0707] px-3 py-2 text-xs font-bold text-white shadow"
                >
                  <CalendarCheck className="h-3.5 w-3.5 text-amber-300" />
                  <span>{t.navBookPuja}</span>
                </Link>

                <a
                  href={`tel:+91${DISPLAY_PHONE}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#8B1111] bg-white px-3 py-2 text-xs font-bold text-[#6E0B0B]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{t.callNow}</span>
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}