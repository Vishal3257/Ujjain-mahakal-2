"use client";

import Link from "next/link";
import { Phone, MessageCircle, CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { DISPLAY_PHONE, getWhatsAppUrl } from "@/data/siteData";

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const waLink = getWhatsAppUrl(t.defaultWaMsg);

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-7 overflow-x-hidden px-3 pt-4 sm:px-4">
      {/* Clear & Sharp Top Banner */}
      <section
        className="relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-[#4A0606] bg-cover bg-center p-6 text-center text-white shadow-lg sm:p-9"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,4,4,0.22) 0%, rgba(25,4,4,0.46) 50%, rgba(25,4,4,0.22) 100%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-2xl min-w-0 space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
            <span className="h-[1px] w-10 bg-amber-300/90 sm:w-12" />
            <span className="text-lg font-bold">ॐ</span>
            <span className="h-[1px] w-10 bg-amber-300/90 sm:w-12" />
          </div>

          <h1 className="break-words text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-5xl">
            {t.aboutPageTitle}
          </h1>

          <p className="break-words text-sm font-bold text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
            {t.aboutPageSub}
          </p>

          <div className="pt-1">
            <span className="inline-block max-w-full break-words rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-4 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:px-5 sm:text-sm">
              {t.aboutMotto}
            </span>
          </div>
        </div>
      </section>

      {/* Bio Card with Wide Rectangular Photo (Chaudai > Lambai) */}
      <section className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm sm:p-7">
        <div className="grid min-w-0 items-center gap-6 md:grid-cols-12">
          <div className="flex flex-col items-center justify-center md:col-span-5">
            <div className="aspect-[4/3] w-full max-w-xs shrink-0 overflow-hidden rounded-xl border-2 border-[#C88A2E] bg-amber-100 shadow-md sm:max-w-sm">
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

          <div className="min-w-0 space-y-3 md:col-span-7">
            <h2 className="break-words text-xl font-extrabold text-[#5E0A0A] sm:text-2xl">
              {t.aboutBioTitle}
            </h2>
            <p className="break-words text-xs leading-relaxed text-[#2F1A12] sm:text-sm">
              {t.aboutBioText}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={`tel:+91${DISPLAY_PHONE}`}
                className="inline-flex max-w-full items-center gap-2 rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-2 text-xs font-bold text-white shadow transition hover:opacity-95 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-amber-300" />
                <span className="text-white">{t.callNow}</span>
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-emerald-500 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span className="text-white">{t.whatsappEnquiry}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quote + Purpose + Why Choose Us */}
      <section className="grid min-w-0 gap-5 md:grid-cols-12">
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFF6E2] to-[#F7E0B5] p-6 text-center shadow-sm md:col-span-4">
          <Sparkles className="mb-2 h-7 w-7 text-[#8A1212]" />
          <p className="whitespace-pre-line break-words text-base font-extrabold leading-relaxed text-[#5E0A0A] sm:text-lg">
            {t.aboutQuote}
          </p>
        </div>

        <div className="min-w-0 space-y-4 rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm md:col-span-8">
          <div className="space-y-1.5">
            <h3 className="break-words text-lg font-extrabold text-[#5E0A0A] sm:text-xl">
              ✦ {t.purposeTitle} ✦
            </h3>
            <p className="break-words text-xs leading-relaxed text-[#2F1A12] sm:text-sm">
              {t.purposeText}
            </p>
          </div>

          <div className="border-t border-[#E5C285] pt-3">
            <h3 className="mb-2.5 break-words text-base font-extrabold text-[#5E0A0A] sm:text-lg">
              ✦ {t.whyChooseHeading} ✦
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {t.whyList.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex min-w-0 items-start gap-2 text-xs font-bold text-[#3D1414] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span className="break-words">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-1">
            <Link
              href="/services"
              className="inline-block rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-2 text-xs font-bold text-white shadow transition hover:opacity-95 sm:text-sm"
            >
              <span className="text-white">
                {isEn ? "Explore All Puja Rituals →" : "सभी पूजा अनुष्ठान देखें →"}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}