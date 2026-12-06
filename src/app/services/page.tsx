"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { PUJA_SERVICES, getWhatsAppUrl } from "@/data/siteData";

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-3 pt-4 sm:px-4">
      {/* Clear & Sharp Top Banner */}
      <section
        className="relative overflow-hidden rounded-xl border border-[#DFB978] bg-[#4A0606] bg-cover bg-center p-6 text-center text-white shadow-lg sm:p-9"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,4,4,0.22) 0%, rgba(25,4,4,0.46) 50%, rgba(25,4,4,0.22) 100%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-2xl space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-5xl">
            {t.servicesPageTitle}
          </h1>
          <p className="text-sm font-bold text-amber-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {t.servicesPageSub}
          </p>
          <p className="text-xs font-medium text-amber-100 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] sm:text-sm">
            {t.servicesPageDesc}
          </p>
        </div>
      </section>

      {/* Puja Cards Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PUJA_SERVICES.map((puja) => {
          const title = isEn ? puja.enTitle : puja.hiTitle;
          const desc = isEn ? puja.enDesc : puja.hiDesc;
          const waHref = getWhatsAppUrl(
            isEn
              ? `Namaste Pandit Ji, I want to book ${puja.enTitle} in Ujjain.`
              : `नमस्ते पंडित जी, मुझे उज्जैन में ${puja.hiTitle} की बुकिंग के बारे में जानना है।`
          );

          return (
            <div
              key={puja.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-amber-400 bg-white shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="h-36 w-full overflow-hidden bg-amber-100">
                  <img
                    src={puja.image}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <h2 className="text-sm font-extrabold text-[#6E0B0B] sm:text-base">
                    {title}
                  </h2>
                  <p className="mt-1 text-xs text-stone-600">{desc}</p>
                </div>
              </div>

              <div className="px-3.5 pb-3.5 text-center">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-md bg-gradient-to-r from-[#8B1111] to-[#5A0707] px-4 py-1.5 text-xs font-bold text-white shadow hover:opacity-95"
                >
                  {t.bookNow}
                </a>
              </div>
            </div>
          );
        })}
      </section>

      {/* Why Choose Us Box */}
      <section className="rounded-2xl border border-amber-300 bg-[#FFF9EC] p-5 shadow-sm">
        <h3 className="mb-3 text-base font-extrabold text-[#5A0707]">{t.whyChooseHeading}</h3>
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-5">
          {t.whyList.map((pt, idx) => (
            <div key={idx} className="flex items-center gap-1.5 text-xs font-bold text-stone-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{pt}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-right">
          <Link href="/contact" className="text-xs font-extrabold text-[#7A0C0C] underline">
            {t.navContact} →
          </Link>
        </div>
      </section>
    </div>
  );
}