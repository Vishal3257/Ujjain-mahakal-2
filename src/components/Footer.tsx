"use client";

import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Home,
  Info,
  Sparkles,
  Images,
  MessageSquareQuote,
  Contact,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  DISPLAY_PHONE,
  CONTACT_EMAIL,
  YOUTUBE_URL,
  INSTAGRAM_URL,
  getWhatsAppUrl,
} from "@/data/siteData";

const pageIconLinks = [
  { href: "/", key: "navHome" as const, Icon: Home },
  { href: "/about", key: "navAbout" as const, Icon: Info },
  { href: "/services", key: "navServices" as const, Icon: Sparkles },
  { href: "/gallery", key: "navGallery" as const, Icon: Images },
  { href: "/testimonials", key: "navTestimonials" as const, Icon: MessageSquareQuote },
  { href: "/contact", key: "navContact" as const, Icon: Contact },
];

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const waLink = getWhatsAppUrl(t.defaultWaMsg);
  const brandName = t.brandTitle || "Pandit Yash Bairagi Ji";

  return (
    <footer className="mt-10 w-full max-w-full overflow-x-hidden">
      {/* Temple-Blended Call & WhatsApp Action Banner */}
      <div
        className="relative border-t-2 border-[#D49B38] bg-[#FFF4DC] bg-cover bg-bottom px-3 py-6 sm:px-4 sm:py-7"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255,246,227,0.94) 0%, rgba(255,232,186,0.88) 55%, rgba(122,12,12,0.22) 100%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-3.5 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#5A0707]">
            <MapPin className="h-5 w-5 shrink-0 text-[#8A1212]" />
            <span>{t.topCity}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={`tel:+91${DISPLAY_PHONE}`}
              className="inline-flex max-w-full items-center gap-2 rounded-full bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-2 text-xs font-bold text-white shadow transition hover:opacity-95 sm:px-5 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 text-amber-300" />
              <span className="text-white">{t.callNow}</span>
            </a>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-emerald-500 sm:px-5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="text-white">{t.whatsappEnquiry}</span>
            </a>
          </div>

          <span className="text-sm font-extrabold text-[#6E0B0B]">
            || हर हर महादेव ||
          </span>
        </div>
      </div>

      {/* Main Crimson Footer */}
      <div className="bg-gradient-to-b from-[#6E0B0B] to-[#4A0505] px-3 py-5 text-xs text-amber-100 sm:px-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="min-w-0 space-y-1">
            <div className="break-words text-sm font-extrabold text-[#FFE7A3]">
              {brandName} — {t.topCity}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] text-amber-200/90 md:justify-start">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1 break-all hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <span>•</span>
              <span>© 2026 {brandName}. All Rights Reserved.</span>
            </div>
            <div className="text-[11px] font-semibold text-amber-300/95">
              Design by Prism Infotech Solution
            </div>
          </div>

          {/* Page Navigation Icons */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {pageIconLinks.map(({ href, key, Icon }) => {
              const label = t[key];
              return (
                <Link
                  key={href}
                  href={href}
                  title={label}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-400/65 bg-red-950/75 text-amber-200 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-400 hover:text-[#4A0505]"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Channel"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-400/70 bg-red-950/80 text-amber-200 shadow-sm transition hover:bg-red-700 hover:text-white"
            >
              <YoutubeIcon />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-400/70 bg-red-950/80 text-amber-200 shadow-sm transition hover:bg-pink-700 hover:text-white"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}