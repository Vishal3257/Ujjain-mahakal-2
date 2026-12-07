"use client";

import { useState } from "react";
import { MessageCircle, Info, X, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  PUJA_SERVICES,
  getWhatsAppUrl,
  type PujaServiceItem,
} from "@/data/siteData";

const PUJA_EXTRA_GUIDES: Record<
  string,
  {
    hiWhat: string;
    enWhat: string;
    hiHow: string;
    enHow: string;
    hiProcess: string;
    enProcess: string;
  }
> = {
  "mangal-bhat-puja": {
    hiWhat:
      "जन्मकुंडली में मंगल ग्रह के दोष या प्रतिकूल प्रभाव की शांति तथा सुख, साहस और स्थिरता के लिए मंगल भात पूजा की जाती है।",
    enWhat:
      "Mangal Bhat Puja is performed for pacifying adverse Mars (Mangal) influences and seeking harmony, strength, and stability.",
    hiHow:
      "कुंडली में मंगल की स्थिति, विवाह या भूमि/कार्य से जुड़ी बाधाओं के अनुसार यह अनुष्ठान निर्धारित किया जाता है।",
    enHow:
      "It is recommended after reviewing Kundli placement of Mars or concerns related to marriage, property, or life hurdles.",
    hiProcess:
      "गणपति पूजन, मंगल देव एवं नवग्रह आवाहन, भात/अन्न अर्पण, वैदिक मंत्र जप और हवन के माध्यम से विधि-विधान से संपन्न होती है।",
    enProcess:
      "Conducted through Ganpati puja, invoking Lord Mangal and Navgrah, offering bhat/grains, Vedic chanting, and havan.",
  },
  "kaal-sarp-dosh-puja": {
    hiWhat:
      "कुंडली में राहु और केतु के बीच सभी ग्रहों के आने से बने काल सर्प दोष की शांति और मानसिक व जीवन की बाधाओं से राहत के लिए यह पूजा होती है।",
    enWhat:
      "Kaal Sarp Dosh Puja is performed for peace from Kaal Sarp dosh when planets lie between Rahu and Ketu, easing obstacles and unrest.",
    hiHow:
      "जन्म तिथि, समय और स्थान के आधार पर बनी कुंडली में राहु-केतु और ग्रहों की स्थिति से यह दोष देखा जाता है।",
    enHow:
      "Identified from birth chart (Kundli) based on date, time, and place of birth along with Rahu-Ketu planetary positions.",
    hiProcess:
      "संकल्प, नाग देवता व काल सर्प शांति मंत्रों का पाठ, अभिषेक, पूजन सामग्री और वैदिक हवन द्वारा शांतिपूर्वक संपन्न की जाती है।",
    enProcess:
      "Performed with sankalp, Nag Devata and Kaal Sarp shanti mantras, abhishek, ritual offerings, and Vedic havan.",
  },
};

export default function ServicesPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const [selectedPuja, setSelectedPuja] = useState<PujaServiceItem | null>(null);
  const [fullViewPhoto, setFullViewPhoto] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const guide = selectedPuja ? PUJA_EXTRA_GUIDES[selectedPuja.slug] : null;

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6 overflow-x-hidden px-3 pt-4 sm:px-4">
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
            {t.servicesPageTitle}
          </h1>

          <div className="pt-0.5">
            <span className="inline-block max-w-full break-words rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-4 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:px-5 sm:text-sm">
              {t.servicesPageSub}
            </span>
          </div>

          <p className="break-words text-xs font-semibold text-amber-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-sm">
            {t.servicesPageDesc}
          </p>
        </div>
      </section>

      {/* All Puja Services Grid with Uniform Frame + Full Photo Lightbox */}
      <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PUJA_SERVICES.map((item) => {
          const title = isEn ? item.enTitle : item.hiTitle;
          const desc = isEn ? item.enDesc : item.hiDesc;
          const waHref = getWhatsAppUrl(
            isEn
              ? `Namaste Pandit Yash Bairagi Ji, I want to book ${item.enTitle} in Ujjain.`
              : `नमस्ते पंडित यश बैरागी जी, मुझे उज्जैन में ${item.hiTitle} की बुकिंग के बारे में जानना है।`
          );

          return (
            <div
              key={item.id}
              className="flex w-full max-w-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] shadow-sm transition hover:border-[#7D1010] hover:shadow-md"
            >
              <div>
                <div
                  onClick={() => setFullViewPhoto({ src: item.image, title })}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#E5C285] bg-amber-100"
                >
                  <img
                    src={item.image}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className="block h-full w-full max-w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white">
                    <Maximize2 className="h-3 w-3" />
                    <span>{isEn ? "Full" : "फुल"}</span>
                  </span>
                </div>
                <div className="space-y-1.5 p-4 text-center">
                  <h2 className="break-words text-base font-extrabold text-[#5E0A0A] sm:text-lg">
                    {title}
                  </h2>
                  <p className="break-words text-xs text-stone-700 sm:text-sm">
                    {desc}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 px-4 pb-4">
                <button
                  type="button"
                  onClick={() => setSelectedPuja(item)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#8A1212] bg-white px-3 py-1.5 text-xs font-bold text-[#6E0B0B] transition hover:bg-amber-50"
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>{isEn ? "Details" : "विवरण"}</span>
                </button>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-white shadow transition hover:opacity-95"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                  <span className="text-white">{t.bookNow}</span>
                </a>
              </div>
            </div>
          );
        })}
      </section>

      {/* Puja Detail Modal */}
      {selectedPuja && (
        <div
          onClick={() => setSelectedPuja(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border-2 border-amber-400 bg-[#FFFBF2] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#5A0707] px-4 py-3 text-amber-100">
              <h3 className="text-sm font-extrabold text-white sm:text-base">
                {isEn ? selectedPuja.enTitle : selectedPuja.hiTitle}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPuja(null)}
                className="rounded-md bg-amber-500/20 p-1 text-white hover:bg-amber-500/35"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-4 text-xs leading-relaxed text-[#3D2B1F] sm:text-sm">
              <p className="font-semibold text-[#5E0A0A]">
                {isEn ? selectedPuja.enDesc : selectedPuja.hiDesc}
              </p>

              {guide ? (
                <div className="space-y-2.5 rounded-xl border border-[#E5C285] bg-[#FFF6E5] p-3.5">
                  <div>
                    <div className="font-extrabold text-[#7D1010]">
                      {isEn ? "What is it?" : "क्या होती है?"}
                    </div>
                    <p>{isEn ? guide.enWhat : guide.hiWhat}</p>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#7D1010]">
                      {isEn ? "How is it identified?" : "कैसे पता चलता है / कैसे बनता है?"}
                    </div>
                    <p>{isEn ? guide.enHow : guide.hiHow}</p>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#7D1010]">
                      {isEn ? "How is the puja done?" : "पूजा कैसे होती है?"}
                    </div>
                    <p>{isEn ? guide.enProcess : guide.hiProcess}</p>
                  </div>
                </div>
              ) : (
                <p>
                  {isEn
                    ? "Performed with pure Vedic mantras and traditional vidhi in Ujjain. Contact via WhatsApp for muhurat and details."
                    : "उज्जैन में शुद्ध वैदिक मंत्रों और पारंपरिक विधि के साथ संपन्न की जाती है। मुहूर्त और जानकारी के लिए WhatsApp पर संपर्क करें।"}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedPuja(null)}
                  className="rounded-md border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-bold text-stone-700"
                >
                  {isEn ? "Close" : "बंद करें"}
                </button>
                <a
                  href={getWhatsAppUrl(
                    isEn
                      ? `Namaste Pandit Yash Bairagi Ji, I want to book ${selectedPuja.enTitle} in Ujjain.`
                      : `नमस्ते पंडित यश बैरागी जी, मुझे उज्जैन में ${selectedPuja.hiTitle} की बुकिंग के बारे में जानना है।`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-white shadow"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
                  <span className="text-white">{t.bookNow}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full View Photo Lightbox */}
      {fullViewPhoto && (
        <div
          onClick={() => setFullViewPhoto(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-amber-400 bg-[#FFFBF2] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#5A0707] px-4 py-2.5 text-white">
              <span className="break-words text-xs font-bold text-white sm:text-sm">
                {fullViewPhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setFullViewPhoto(null)}
                className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-white hover:bg-amber-500/35"
              >
                <X className="h-4 w-4" />
                <span>{isEn ? "Close" : "बंद करें"}</span>
              </button>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto bg-stone-950 p-2 sm:p-4">
              <img
                src={fullViewPhoto.src}
                alt={fullViewPhoto.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}