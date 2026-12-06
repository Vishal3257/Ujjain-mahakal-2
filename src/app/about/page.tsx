"use client";

import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Flower2,
  Award,
  Users,
  ShieldCheck,
  Smile,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { DISPLAY_PHONE, PUJA_SERVICES, getWhatsAppUrl } from "@/data/siteData";

function SacredRibbonHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#D49B38] bg-gradient-to-r from-[#8A1212] via-[#6E0B0B] to-[#8A1212] px-6 py-1.5 text-base font-extrabold text-[#FFE7A3] shadow sm:text-xl">
        <span className="text-xs text-amber-300">✦</span>
        <span>{title}</span>
        <span className="text-xs text-amber-300">✦</span>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const waLink = getWhatsAppUrl(t.defaultWaMsg);

  const whyPillars = [
    {
      icon: Flower2,
      hi: "वैदिक परंपरा का पालन",
      en: "Vedic Tradition",
    },
    {
      icon: Award,
      hi: "अनुभव एवं विशेषज्ञता",
      en: "Experience & Expertise",
    },
    {
      icon: Users,
      hi: "सभी पूजा के लिए व्यक्तिगत मार्गदर्शन",
      en: "Personal Guidance",
    },
    {
      icon: ShieldCheck,
      hi: "सटीक एवं शुद्ध विधि",
      en: "Accurate & Pure Vidhi",
    },
    {
      icon: Smile,
      hi: "भक्तों की संतुष्टि हमारी प्राथमिकता",
      en: "Devotee Satisfaction",
    },
    {
      icon: Clock,
      hi: "24/7 सेवा उपलब्ध",
      en: "24/7 Service Available",
    },
  ];

  const col1 = PUJA_SERVICES.slice(0, 5);
  const col2 = PUJA_SERVICES.slice(5, 10);
  const col3 = PUJA_SERVICES.slice(10, 15);

  return (
    <div className="mx-auto max-w-6xl space-y-7 px-3 pt-4 sm:px-4">
      {/* 1. Top Sacred Banner (Clear & Sharp Photo) */}
      <section
        className="relative overflow-hidden rounded-xl border border-[#DFB978] bg-[#4A0606] bg-cover bg-center p-6 text-center text-white shadow-lg sm:p-9"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,4,4,0.22) 0%, rgba(25,4,4,0.48) 50%, rgba(25,4,4,0.22) 100%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-2xl space-y-2">
          <div className="flex items-center justify-center gap-2 text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
            <span className="h-[1px] w-12 bg-amber-300/90" />
            <span className="text-lg font-bold">ॐ</span>
            <span className="h-[1px] w-12 bg-amber-300/90" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-5xl">
            {t.aboutPageTitle}
          </h1>

          <p className="text-sm font-bold italic text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
            {t.aboutPageSub}
          </p>

          <div className="pt-1">
            <span className="inline-block rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-5 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:text-sm">
              {t.aboutMotto}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Pandit Ji Photo + Bio + Right Golden Quote Card */}
      <section className="rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E7C4] p-4 shadow-sm sm:p-6">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="flex justify-center md:col-span-3">
            <div className="h-56 w-44 overflow-hidden rounded-lg border-2 border-[#C88A2E] bg-amber-100 shadow-md sm:w-full">
              <img
                src="/images/pandit-about.jpg"
                alt={t.heroPanditName}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-2.5 md:col-span-6">
            <h2 className="text-xl font-extrabold text-[#6E0B0B] sm:text-2xl">
              {t.aboutBioTitle}
            </h2>

            <div className="flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C88A2E] bg-amber-100 text-base font-extrabold text-[#7D1010]">
                ॐ
              </div>
              <p className="text-xs leading-relaxed text-[#2F1A12] sm:text-[13px]">
                {t.aboutBioText}
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="flex min-h-[210px] flex-col items-center justify-between rounded-xl border border-[#D4A456] bg-gradient-to-b from-[#FFF8E7] to-[#F5DEB0] p-4 text-center shadow-sm">
              <div className="text-2xl font-extrabold leading-none text-[#B45309]">
                “
              </div>
              <p className="whitespace-pre-line text-sm font-extrabold leading-relaxed text-[#6E0B0B]">
                {t.aboutQuote}
              </p>
              <div className="w-full border-t border-[#D4A456]/70 pt-1.5 text-[11px] font-bold text-[#78350F]">
                || जय महाकाल ||
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Purpose */}
      <section className="rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#FBF1DC] p-5 text-center shadow-sm">
        <SacredRibbonHeading title={t.purposeTitle} />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-2 sm:flex-row sm:justify-center">
          <Flower2 className="h-5 w-5 shrink-0 text-[#991B1B]" />
          <p className="text-xs font-semibold leading-relaxed text-[#2F1A12] sm:text-sm">
            {t.purposeText}
          </p>
        </div>
      </section>

      {/* 4. Why Choose Us — 6 Icons Grid */}
      <section className="rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E8C6] p-4 shadow-sm sm:p-6">
        <SacredRibbonHeading
          title={isEn ? t.whyChooseHeading : "हमें क्यों चुनें ?"}
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {whyPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center rounded-xl border border-[#E5C285] bg-white/90 p-3 text-center shadow-sm transition hover:border-[#7D1010]"
              >
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A456] bg-gradient-to-b from-[#FFF3D6] to-[#F7DCAA] text-[#7D1010] shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-extrabold leading-snug text-[#4E0B0B]">
                  {isEn ? item.en : item.hi}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Our Services Box */}
      <section className="overflow-hidden rounded-xl border border-[#DFB978] bg-[#FFFDF8] shadow-sm">
        <div className="grid md:grid-cols-12">
          <div className="flex flex-col justify-between bg-gradient-to-b from-[#8A1212] via-[#730D0D] to-[#560707] p-5 text-white md:col-span-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-[#FFE7A3]">
                {isEn ? t.navServices : "हमारी सेवाएं"}
              </h2>
              <p className="text-xs leading-relaxed text-amber-100/90">
                {isEn
                  ? t.servicesPageDesc
                  : "विभिन्न धार्मिक पूजा एवं अनुष्ठान के लिए हमसे संपर्क करें।"}
              </p>
              <Link
                href="/services"
                className="mt-2 inline-block rounded-md bg-gradient-to-b from-[#FDE68A] to-[#F59E0B] px-4 py-1.5 text-xs font-extrabold text-[#4A0505] shadow hover:opacity-95"
              >
                {isEn ? `${t.navServices} →` : "सभी सेवाएं देखें →"}
              </Link>
            </div>

            <div className="mt-4 h-24 w-full overflow-hidden rounded-lg border border-amber-400/60">
              <img
                src="/images/puja-havan.jpg"
                alt={t.navServices}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 sm:grid-cols-3 md:col-span-8">
            {[col1, col2, col3].map((group, gIdx) => (
              <ul key={gIdx} className="space-y-2">
                {group.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-start gap-1.5 text-xs font-bold text-[#4E0B0B] sm:text-[13px]"
                  >
                    <span className="text-[#B45309]">❖</span>
                    <span>{isEn ? service.enTitle : service.hiTitle}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom Booking Callout Strip */}
      <section className="rounded-xl border border-[#DFB978] bg-gradient-to-r from-[#FFF3D6] via-[#FFE6B3] to-[#FFF3D6] p-4 text-center shadow-sm sm:p-5">
        <p className="text-sm font-extrabold text-[#5E0A0A] sm:text-base">
          {isEn
            ? "Contact today for spiritual guidance & puja booking"
            : "आध्यात्मिक मार्गदर्शन और पूजा बुकिंग के लिए आज ही संपर्क करें"}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:+91${DISPLAY_PHONE}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-5 py-2 text-xs font-bold text-white shadow hover:opacity-95 sm:text-sm"
          >
            <Phone className="h-4 w-4 text-amber-300" />
            +91 {DISPLAY_PHONE}
          </a>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow hover:bg-emerald-500 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            {isEn ? t.whatsappEnquiry : "WhatsApp पर जुड़ें"}
          </a>
        </div>
      </section>
    </div>
  );
}