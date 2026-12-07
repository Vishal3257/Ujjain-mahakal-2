"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  DISPLAY_PHONE,
  PUJA_SERVICES,
  GLIMPSES_STRIP,
  TESTIMONIALS_LIST,
  getWhatsAppUrl,
} from "@/data/siteData";

function OmSectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 min-w-0 text-center">
      <div className="mb-1 flex items-center justify-center gap-2 text-[#9A4E08]">
        <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#C78328] sm:w-24" />
        <span className="text-base font-extrabold leading-none">ॐ</span>
        <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#C78328] sm:w-24" />
      </div>
      <h2 className="break-words text-xl font-extrabold tracking-tight text-[#5E0A0A] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const featured = PUJA_SERVICES.filter((item) => item.homeFeatured).slice(0, 11);
  const waLink = getWhatsAppUrl(t.defaultWaMsg);

  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const currentGlimpse = GLIMPSES_STRIP[activeSlide] || GLIMPSES_STRIP[0];

  const handlePrevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? GLIMPSES_STRIP.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) =>
      prev === GLIMPSES_STRIP.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) =>
        prev === GLIMPSES_STRIP.length - 1 ? 0 : prev + 1
      );
    }, 3500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNextSlide();
      else handlePrevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-7 overflow-x-hidden px-3 pt-4 sm:px-4">
      {/* 1. Hero Banner */}
      <section
        className="relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-[#FBF3E4] bg-cover bg-right p-4 shadow-md transition-all duration-300 sm:p-8"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(251,243,228,0.97) 0%, rgba(251,243,228,0.9) 50%, rgba(251,243,228,0.14) 88%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 max-w-xl min-w-0 space-y-3">
          <h1 className="break-words text-2xl font-extrabold leading-[1.2] text-[#5E0A0A] sm:text-4xl lg:text-[42px]">
            {t.heroLine1}{" "}
            <span className="block text-[#8E1111]">{t.heroHighlight}</span>
          </h1>

          <div className="flex items-center gap-2 text-[#8E4A08]">
            <span className="h-[1.5px] w-10 bg-[#B8731E] sm:w-14" />
            <span className="text-base font-extrabold leading-none">ॐ</span>
            <span className="h-[1.5px] w-10 bg-[#B8731E] sm:w-14" />
          </div>

          <p className="whitespace-pre-line break-words text-sm font-bold leading-relaxed text-[#4E0B0B] sm:text-[15px]">
            {t.heroSub}
          </p>

          <div className="inline-block max-w-full rounded-lg border border-[#E5B869] bg-gradient-to-r from-[#7D1010] via-[#660A0A] to-[#7D1010] px-4 py-2 text-center shadow transition-transform duration-300 hover:scale-[1.01] sm:px-5">
            <div className="break-words text-base font-extrabold tracking-wide text-[#FFE7A3] sm:text-lg">
              {t.heroPanditName}
            </div>
            <div className="break-words text-[11px] font-medium text-amber-100/95">
              {t.heroTagline}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={`tel:+91${DISPLAY_PHONE}`}
              className="inline-flex max-w-full items-center gap-2 rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-2 text-xs font-bold text-white shadow transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-amber-200" />
              <span>{t.callNow}</span>
            </a>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-2 rounded-md border border-emerald-700/60 bg-gradient-to-b from-[#FFFFFF] to-[#E8F8EE] px-4 py-2 text-xs font-bold text-[#14532D] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 sm:text-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{t.whatsappEnquiry}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Our Puja & Services Grid */}
      <section className="min-w-0">
        <OmSectionHeading title={t.servicesHeading} />

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-5">
          {featured.map((puja) => {
            const title = isEn ? puja.enTitle : puja.hiTitle;
            const pujaWa = getWhatsAppUrl(
              isEn
                ? `Namaste Pandit Yash Bairagi Ji, I want to book ${puja.enTitle} in Ujjain.`
                : `नमस्ते पंडित यश बैरागी जी, मुझे उज्जैन में ${puja.hiTitle} की बुकिंग के बारे में जानना है।`
            );

            return (
              <a
                key={puja.id}
                href={pujaWa}
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full max-w-full min-w-0 overflow-hidden rounded-lg border border-[#DEB672] bg-gradient-to-b from-[#FFFDF8] to-[#F7E5C1] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7D1010] hover:shadow-md"
              >
                <div className="h-28 w-full overflow-hidden border-b border-[#E5C285] bg-[#FFF6E5] p-1 sm:h-32">
                  <img
                    src={puja.image}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className="block h-full w-full max-w-full rounded object-contain object-center transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex min-h-[54px] items-center justify-center px-2 py-2 text-center">
                  <span className="break-words text-xs font-extrabold leading-tight text-[#5A0707] sm:text-[13px]">
                    {title}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. About Pandit + Why Choose Us Split */}
      <section className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#E2BE82] bg-gradient-to-b from-[#FFFBF2] to-[#F8E9CE] p-4 shadow-sm sm:p-6">
        <div className="grid min-w-0 items-center gap-5 md:grid-cols-12 md:gap-6">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center md:col-span-7">
            <div className="h-56 w-full shrink-0 overflow-hidden rounded-lg border border-[#D4A456] bg-[#FFF6E5] p-1.5 shadow-sm sm:h-52 sm:w-44">
              <img
                src="/images/pandit-about.jpg"
                alt={t.heroPanditName}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="block h-full w-full max-w-full rounded object-contain object-center"
              />
            </div>

            <div className="min-w-0 space-y-2.5">
              <h2 className="break-words text-lg font-extrabold text-[#5A0707] sm:text-2xl">
                {t.aboutHeading}
              </h2>
              <p className="break-words text-xs leading-relaxed text-[#3D2B1F] sm:text-[13px]">
                {t.aboutParagraph}
              </p>
              <Link
                href="/about"
                className="inline-block rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-[#FFF3D1] shadow transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                {t.readMore}
              </Link>
            </div>
          </div>

          <div className="min-w-0 rounded-lg border border-[#E5C285] bg-[#FFFDF8]/90 p-4 shadow-sm md:col-span-5">
            <h3 className="mb-3 break-words text-base font-extrabold text-[#5A0707] sm:text-lg">
              {t.whyChooseHeading}
            </h3>
            <ul className="space-y-2">
              {t.whyList.map((point, idx) => (
                <li
                  key={idx}
                  className="flex min-w-0 items-start gap-2 text-xs font-bold text-[#3D1414] sm:text-[13px]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7D1010] text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span className="break-words">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Interactive Sacred Glimpses Slider + Strip */}
      <section className="min-w-0 space-y-3">
        <OmSectionHeading title={t.glimpsesHeading} />

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#D4A456] bg-gradient-to-b from-[#FFFDF8] to-[#F7E5C1] p-3 shadow-sm sm:p-4"
        >
          <div className="grid items-center gap-4 md:grid-cols-12">
            <div className="relative h-48 w-full overflow-hidden rounded-lg border border-[#DFB978] bg-[#FFF6E5] p-1 sm:h-60 md:col-span-7">
              <img
                key={currentGlimpse.id}
                src={currentGlimpse.src}
                alt={isEn ? currentGlimpse.en : currentGlimpse.hi}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="block h-full w-full rounded object-contain object-center transition-all duration-500 ease-out"
              />

              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous glimpse"
                className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-amber-200 transition hover:bg-black/80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next glimpse"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-amber-200 transition hover:bg-black/80"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? "Pause auto slide" : "Play auto slide"}
                className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-black/85"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>{isEn ? "Pause" : "रोकें"}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" />
                    <span>{isEn ? "Auto" : "ऑटो"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="min-w-0 space-y-3 text-center md:col-span-5 md:text-left">
              <div className="inline-block rounded-full border border-[#D49B38] bg-[#FFF5DF] px-3 py-0.5 text-[11px] font-bold text-[#7D1010]">
                {activeSlide + 1} / {GLIMPSES_STRIP.length}
              </div>

              <h3 className="break-words text-lg font-extrabold text-[#5E0A0A] sm:text-2xl">
                ✦ {isEn ? currentGlimpse.en : currentGlimpse.hi} ✦
              </h3>

              <p className="break-words text-xs leading-relaxed text-[#3D2B1F] sm:text-sm">
                {isEn
                  ? "Sacred Ujjain rituals performed with pure Vedic mantras, devotion, and blessings."
                  : "उज्जैन धाम में शुद्ध वैदिक मंत्रोच्चार, श्रद्धा और भक्ति के साथ संपन्न पवित्र अनुष्ठान।"}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 md:justify-start">
                <Link
                  href="/gallery"
                  className="inline-block rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-[#FFE7A3] shadow transition hover:opacity-95"
                >
                  {isEn ? "Open Full Gallery →" : "पूरी गैलरी देखें →"}
                </Link>
              </div>

              <div className="flex items-center justify-center gap-1.5 pt-1 md:justify-start">
                {GLIMPSES_STRIP.map((dot, idx) => (
                  <button
                    key={dot.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeSlide === idx
                        ? "w-7 bg-[#7D1010]"
                        : "w-2.5 bg-[#D4A456]/60 hover:bg-[#B45309]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnails Strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {GLIMPSES_STRIP.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`block w-full max-w-full min-w-0 overflow-hidden rounded-lg border bg-white shadow-sm transition-all duration-300 ${
                activeSlide === idx
                  ? "scale-[1.02] border-2 border-[#7D1010] ring-2 ring-amber-400/60"
                  : "border-[#D9B16E] opacity-90 hover:opacity-100"
              }`}
            >
              <div className="h-24 w-full overflow-hidden bg-[#FFF6E5] p-1 sm:h-28">
                <img
                  src={item.src}
                  alt={isEn ? item.en : item.hi}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/hero-temple.jpg";
                  }}
                  className="block h-full w-full max-w-full rounded object-contain object-center"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Devotee Experiences Strip */}
      <section className="min-w-0">
        <OmSectionHeading title={t.testimonialsHeading} />

        <div className="grid gap-3.5 md:grid-cols-3">
          {TESTIMONIALS_LIST.slice(0, 3).map((rev) => {
            const displayName = isEn ? rev.enName : rev.name;

            return (
              <Link
                key={rev.id}
                href="/testimonials"
                className="flex w-full max-w-full min-w-0 items-start gap-3 overflow-hidden rounded-lg border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#FBF0D9] p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7D1010] hover:shadow-md"
              >
                <img
                  src={rev.avatar}
                  alt={displayName}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/gallery-extra-5.jpg";
                  }}
                  className="h-12 w-12 shrink-0 rounded-full border-2 border-[#C88A2E] bg-amber-100 object-cover object-top shadow-sm"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex text-[#D97706]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-3 w-3 shrink-0 fill-[#F59E0B] text-[#D97706]"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700">
                      ✓ {isEn ? "Verified" : "सत्यापित"}
                    </span>
                  </div>
                  <div className="break-words text-xs font-extrabold text-[#6E0B0B]">
                    {displayName}
                  </div>
                  <p className="break-words text-xs italic leading-snug text-[#2E1A12]">
                    {isEn ? rev.enQuote : rev.hiQuote}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}