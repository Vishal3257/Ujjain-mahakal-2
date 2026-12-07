"use client";

import {
  Star,
  MessageCircle,
  Users,
  Sparkles,
  ShieldCheck,
  MapPin,
  BadgeCheck,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { TESTIMONIALS_LIST, getWhatsAppUrl } from "@/data/siteData";

export default function TestimonialsPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const waLink = getWhatsAppUrl(
    isEn
      ? "Namaste Pandit Yash Bairagi Ji, I want to share my experience and book a puja in Ujjain."
      : "नमस्ते पंडित यश बैरागी जी, मुझे उज्जैन में पूजा बुकिंग और मार्गदर्शन हेतु संपर्क करना है।"
  );

  const stats = [
    {
      icon: Users,
      value: "1000+",
      label: isEn ? "Satisfied Devotees" : "संतुष्ट भक्त",
    },
    {
      icon: Sparkles,
      value: "50+",
      label: isEn ? "Special Puja Rituals" : "विशेष पूजा अनुष्ठान",
    },
    {
      icon: ShieldCheck,
      value: "100%",
      label: isEn ? "Trust & Devotion" : "विश्वास और संतोष",
    },
    {
      icon: MapPin,
      value: isEn ? "Ujjain" : "उज्जैन",
      label: isEn ? "Service Area" : "सेवा क्षेत्र",
    },
  ];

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
            {t.navTestimonials}
          </h1>

          <p className="break-words text-sm font-bold text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
            {t.testimonialsHeading}
          </p>

          <div className="pt-1">
            <span className="inline-block max-w-full break-words rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-4 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:px-5 sm:text-sm">
              {isEn ? "|| Our Service, Your Devotion ||" : "|| हमारी सेवा, आपकी श्रद्धा ||"}
            </span>
          </div>
        </div>
      </section>

      {/* Section Heading */}
      <div className="min-w-0 text-center">
        <div className="flex items-center justify-center gap-2 text-[#B45309]">
          <span className="h-[1px] w-12 bg-[#C88A2E]/70 sm:w-20" />
          <span className="text-sm font-bold">✿</span>
          <h2 className="break-words text-xl font-extrabold text-[#5E0A0A] sm:text-3xl">
            {t.allTestimonialsHeading}
          </h2>
          <span className="text-sm font-bold">✿</span>
          <span className="h-[1px] w-12 bg-[#C88A2E]/70 sm:w-20" />
        </div>
        <p className="mt-1 break-words text-xs font-medium text-stone-700 sm:text-sm">
          {t.allTestimonialsSub}
        </p>
      </div>

      {/* 6 Verified Devotee Cards Grid */}
      <section className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {TESTIMONIALS_LIST.map((rev) => {
          const displayName = isEn ? rev.enName : rev.name;
          const pujaTag = isEn ? rev.enPuja : rev.hiPuja;
          const quote = isEn ? rev.enQuote : rev.hiQuote;

          return (
            <div
              key={rev.id}
              className="flex w-full max-w-full min-w-0 items-start gap-4 overflow-hidden rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-4 shadow-sm transition hover:border-[#7D1010] hover:shadow-md sm:p-5"
            >
              <div className="relative shrink-0">
                <img
                  src={rev.avatar}
                  alt={displayName}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/gallery-extra-5.jpg";
                  }}
                  className="h-16 w-16 rounded-full border-2 border-[#C88A2E] bg-amber-100 object-cover object-top shadow-sm sm:h-20 sm:w-20"
                />
                <span
                  title={isEn ? "Verified Devotee" : "सत्यापित भक्त"}
                  className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white shadow"
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex text-[#D97706]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 shrink-0 fill-[#F59E0B] text-[#D97706]"
                      />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    <BadgeCheck className="h-3 w-3 text-emerald-600" />
                    <span>{isEn ? "Verified Devotee" : "सत्यापित भक्त"}</span>
                  </span>
                </div>

                <h3 className="break-words text-sm font-extrabold text-[#5E0A0A] sm:text-base">
                  {displayName}
                </h3>

                <div className="inline-block rounded bg-amber-100/90 px-2 py-0.5 text-[11px] font-bold text-[#7D1010]">
                  ✦ {pujaTag}
                </div>

                <p className="break-words text-xs leading-relaxed text-[#2F1A12] sm:text-[13px]">
                  <span className="mr-1 font-extrabold text-[#B45309]">“</span>
                  {quote.replace(/^“|”$/g, "")}
                  <span className="ml-1 font-extrabold text-[#B45309]">”</span>
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Stats Strip (1000+ / 50+ / 100% / Ujjain) */}
      <section className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#E5B869] bg-gradient-to-r from-[#8A1212] via-[#6E0B0B] to-[#8A1212] p-4 text-white shadow-md sm:p-5">
        <div className="grid grid-cols-2 gap-4 divide-amber-300/25 sm:grid-cols-4 sm:divide-x">
          {stats.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="flex min-w-0 flex-col items-center justify-center px-2 text-center"
              >
                <div className="mb-1 flex items-center gap-2">
                  <Icon className="h-6 w-6 shrink-0 text-amber-300" />
                  <span className="break-words text-xl font-extrabold text-[#FFE7A3] sm:text-2xl">
                    {st.value}
                  </span>
                </div>
                <span className="break-words text-xs font-semibold text-amber-100">
                  {st.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Share Experience & Contact CTA */}
      <section className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFF6E2] to-[#F7E0B5] p-5 text-center shadow-sm sm:p-6">
        <h2 className="break-words text-base font-extrabold text-[#5E0A0A] sm:text-xl">
          {isEn
            ? "Benefit from our sacred services & share your experience with us."
            : "आप भी हमारी सेवाओं का लाभ उठाएं और अपने अनुभव हमारे साथ साझा करें।"}
        </h2>
        <div className="mt-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-2 rounded-full bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-6 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:opacity-95 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{isEn ? "Contact Today" : "आज ही संपर्क करें"}</span>
          </a>
        </div>
      </section>
    </div>
  );
}