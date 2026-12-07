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
  X,
  Maximize2,
  BookOpen,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  DISPLAY_PHONE,
  PUJA_SERVICES,
  GLIMPSES_STRIP,
  TESTIMONIALS_LIST,
  getWhatsAppUrl,
  type PujaServiceItem,
} from "@/data/siteData";

const PUJA_PARAGRAPH_GUIDES: Record<
  string,
  {
    hiDetail: string;
    enDetail: string;
  }
> = {
  "mangal-bhat-puja": {
    hiDetail:
      "मंगल भात पूजा ज्योतिष शास्त्र के अनुसार मंगल ग्रह के अशुभ या प्रतिकूल प्रभाव की शांति के लिए की जाती है। जब जन्मकुंडली में लग्न, चतुर्थ, सप्तम, अष्टम या द्वादश भाव में मंगल की स्थिति बनती है या विवाह, भूमि, कार्य व स्वभाव में बाधाएं आती हैं, तब इसका महत्व माना जाता है। इसका निवारण शुद्ध संकल्प, गणपति पूजन, मंगल देव व नवग्रह आवाहन, भात/अन्न अर्पण, वैदिक मंत्र जप और हवन के माध्यम से विधि-विधान पूर्वक कराया जाता है।",
    enDetail:
      "Mangal Bhat Puja is performed to pacify adverse effects of Mars (Mangal) in a birth chart. When Mangal is placed in key houses or associated with marriage, property, or life delays, devotees seek this ritual. Nivaran is carried out with sankalp, Ganpati puja, invoking Mangal and Navgrah, offering bhat/grains, Vedic mantras, and havan.",
  },
  "kaal-sarp-dosh-puja": {
    hiDetail:
      "काल सर्प दोष तब बनता है जब जन्मकुंडली के सभी सात ग्रह राहु और केतु के बीच आ जाते हैं। इसके प्रभाव से जीवन में अचानक रुकावटें, मानसिक तनाव, निर्णय में अस्थिरता या कार्य में देरी जैसी स्थितियां अनुभव हो सकती हैं। इसका निवारण जन्मतिथि, समय और स्थान के आधार पर कुंडली देखकर संकल्प, नाग देवता व काल सर्प शांति मंत्रों के पाठ, अभिषेक और वैदिक हवन के साथ कराया जाता है।",
    enDetail:
      "Kaal Sarp Dosh forms when all seven planets sit between Rahu and Ketu in a Kundli, often linked with sudden obstacles, mental stress, or delays. After checking birth details, nivaran is performed through sankalp, Nag Devata and Kaal Sarp shanti mantras, abhishek, and Vedic havan.",
  },
  "vastu-shanti": {
    hiDetail:
      "वास्तु शांतिकरण घर, मकान या प्रतिष्ठान में वास्तु दोष या नकारात्मक ऊर्जा को शांत कर सकारात्मकता और सुख-समृद्धि लाने के लिए किया जाता है। नए भवन में प्रवेश, दिशा/प्रवेश द्वार की अड़चन या घर में अशांति महसूस होने पर वास्तु शांति कराई जाती है। इसका निवारण वास्तु पुरुष, नवग्रह व कलश पूजन, वैदिक मंत्रोच्चार और हवन-आहुति से किया जाता है।",
    enDetail:
      "Vastu Shanti is performed to balance energies and bring peace and prosperity to a home or workspace when facing Vastu imbalances or unrest. Nivaran includes Vastu Purush, kalash and Navgrah puja, Vedic chanting, and havan.",
  },
  "rudrabhishek": {
    hiDetail:
      "रुद्राभिषेक भगवान शिव के रुद्र स्वरूप की आराधना है, जो कष्ट निवारण, मानसिक शांति और मनोकामना पूर्ति के लिए अत्यंत शुभ मानी जाती है। ग्रह पीड़ा, स्वास्थ्य चिंता या पारिवारिक तनाव के समय भक्त श्रद्धापूर्वक रुद्राभिषेक करवाते हैं। इसका निवारण शुद्ध जल, दूध, दही, घी, शहद, पंचामृत व रुद्राष्टाध्यायी या वैदिक शिव मंत्रों के अभिषेक और पूजन से होता है।",
    enDetail:
      "Rudrabhishek is sacred worship of Lord Shiva's Rudra form for peace of mind, relief from hardships, and blessings. Nivaran is performed with sacred offerings like milk, curd, ghee, honey, panchamrit, and Vedic Rudra chanting.",
  },
  "havan-hom-yagya": {
    hiDetail:
      "हवन-होम यज्ञ वैदिक परंपरा का प्रमुख अनुष्ठान है, जिसके माध्यम से वातावरण की शुद्धि, दोष शांति और घर-परिवार में मंगलमय ऊर्जा का संचार होता है। किसी विशेष पूजा की पूर्णाहुति या ग्रह-दोष निवारण के लिए हवन किया जाता है। इसका निवारण अग्नि स्थापना, देवताओं के आवाहन, शुद्ध घी व हवन सामग्री से मंत्रोच्चार पूर्वक आहुति देकर किया जाता है।",
    enDetail:
      "Havan-Hom Yagya is a core Vedic ritual for purifying surroundings, pacifying doshas, and inviting auspicious energy. Nivaran is done through fire invocation, Vedic mantras, and sacred offerings with ghee and havan samagri.",
  },
  "mahamrityunjaya-jaap": {
    hiDetail:
      "महामृत्युंजय जाप भगवान शिव को समर्पित महामंत्र का अनुष्ठान है, जो उत्तम स्वास्थ्य, दीर्घायु, भय मुक्ति और रक्षा के लिए किया जाता है। गंभीर रोग, दुर्घटना या मानसिक भय की स्थिति में इसका विशेष महत्व बताया गया है। इसका निवारण संकल्प, निर्धारित संख्या में महामृत्युंजय मंत्र जप और दशांश हवन के माध्यम से कराया जाता है।",
    enDetail:
      "Mahamrityunjaya Jaap is a dedicated mantra ritual to Lord Shiva for health, protection, and freedom from fear or hardship. Nivaran involves sankalp, disciplined mantra chanting, and havan.",
  },
  "pitra-dev-puja": {
    hiDetail:
      "पितृ देव पूजा पूर्वजों/पितरों की तृप्ति, शांति और आशीर्वाद प्राप्त करने के लिए की जाती है। कुंडली में पितृ दोष या परिवार में संतान, उन्नति व शांति संबंधी अड़चनों के समय पितृ पूजा की जाती है। इसका निवारण तर्पण, पिंड/अन्न अर्पण, पितृ गायत्री व वैदिक मंत्रों तथा हवन के साथ विधिपूर्वक किया जाता है।",
    enDetail:
      "Pitra Dev Puja honors ancestors for peace, blessings, and harmony in the family, especially when Pitra dosh or ancestral imbalances are indicated. Nivaran is performed with tarpana, sacred offerings, Vedic prayers, and havan.",
  },
  "navgrah-shanti": {
    hiDetail:
      "नवग्रह शांति पूजा नौ ग्रहों (सूर्य से केतु तक) के अशुभ या कमजोर प्रभाव को संतुलित कर जीवन में शुभता, करियर व सुख लाने के लिए की जाती है। दशा या गोचर में ग्रह पीड़ा होने पर इसका महत्व रहता है। इसका निवारण नवग्रह मंडल पूजन, प्रत्येक ग्रह के वैदिक मंत्र जप, दान-संकल्प और हवन से किया जाता है।",
    enDetail:
      "Navgrah Shanti balances the influence of the nine planets to support harmony, stability, and auspiciousness during challenging planetary periods. Nivaran includes Navgrah puja, mantra chanting, and havan.",
  },
  "agni-sanskar-anushthan": {
    hiDetail:
      "अग्नि संस्कार अनुष्ठान दिवंगत आत्मा की शांति और सद्गति के लिए शास्त्रसम्मत वैदिक अंतिम संस्कार व कर्मकांड की प्रक्रिया है। शोक की घड़ी में परिवार को सही विधि और मार्गदर्शन की आवश्यकता होती है। इसका निवारण वैदिक मंत्रों, शांति पाठ और पारंपरिक कर्मकांड नियमों के अनुसार किया जाता है।",
    enDetail:
      "Agni Sanskar Ritual represents traditional Vedic final rites and peace prayers for the departed soul. It is conducted with respectful Vedic guidance and proper ritual steps.",
  },
  "sadhna-havan-kaal-bhairav": {
    hiDetail:
      "साधना हवन व काल भैरव हवन उज्जैन की आध्यात्मिक परंपरा में रक्षा, भय निवारण और संकटों से मुक्ति के लिए किया जाता है। कठिन परिस्थितियों, शत्रु/बाधा या मानसिक भय में काल भैरव आराधना प्रभावी मानी जाती है। इसका निवारण संकल्प, काल भैरव पूजन, मंत्र जप और हवन के माध्यम से कराया जाता है।",
    enDetail:
      "Sadhna & Kaal Bhairav Havan is performed in Ujjain's sacred tradition for protection, courage, and relief from severe obstacles. Nivaran is carried out through sankalp, Kaal Bhairav worship, mantra jaap, and havan.",
  },
  "sadhna-aghor-kumbh-vivah": {
    hiDetail:
      "साधना पूजा, अघोर साधना और कुम्भ विवाह विशेष शास्त्रीय व ज्योतिषीय परिस्थितियों में दोष निवारण और आध्यात्मिक संतुलन के लिए किए जाने वाले अनुष्ठान हैं। कुंडली के विशेष योग या गंभीर दोषों में योग्य मार्गदर्शन आवश्यक होता है। इसका निवारण शास्त्रानुसार संकल्प, पूजन और विधि-विधान के साथ संपन्न किया जाता है।",
    enDetail:
      "Sadhna, Aghor & Kumbh Vivah are specialized rituals undertaken for specific astrological doshas or spiritual remedies under proper guidance. Nivaran is performed according to traditional vidhi and sankalp.",
  },
};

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

function RevolvingShivRing() {
  return (
    <svg
      viewBox="0 0 260 260"
      aria-hidden="true"
      className="h-full w-full animate-spin"
      style={{ animationDuration: "20s" }}
    >
      <defs>
        <path
          id="shivMantraFullCircle"
          d="M 130, 130 m -108, 0 a 108,108 0 1,1 216,0 a 108,108 0 1,1 -216,0"
        />
      </defs>
      <circle
        cx="130"
        cy="130"
        r="124"
        fill="none"
        stroke="#D97706"
        strokeWidth="2.2"
        strokeDasharray="7 5"
      />
      <circle
        cx="130"
        cy="130"
        r="92"
        fill="none"
        stroke="#B45309"
        strokeWidth="2.5"
      />
      <text
        fill="#7D1010"
        fontSize="14.5"
        fontWeight="800"
        textLength="665"
        lengthAdjust="spacing"
      >
        <textPath href="#shivMantraFullCircle" startOffset="0%">
          ॐ नमः शिवाय ✦ ॐ नमः शिवाय ✦
        </textPath>
      </text>
    </svg>
  );
}

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";
  const featured = PUJA_SERVICES.filter((item) => item.homeFeatured).slice(0, 11);
  const glimpsesFour = GLIMPSES_STRIP.slice(0, 4);
  const waLink = getWhatsAppUrl(t.defaultWaMsg);

  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [selectedPuja, setSelectedPuja] = useState<PujaServiceItem | null>(null);
  const [fullViewPhoto, setFullViewPhoto] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const touchStartX = useRef<number | null>(null);

  const currentGlimpse = glimpsesFour[activeSlide] || glimpsesFour[0];
  const selectedGuide = selectedPuja
    ? PUJA_PARAGRAPH_GUIDES[selectedPuja.slug]
    : null;

  const handlePrevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? glimpsesFour.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) =>
      prev === glimpsesFour.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) =>
        prev === glimpsesFour.length - 1 ? 0 : prev + 1
      );
    }, 3500);
    return () => window.clearInterval(timer);
  }, [autoPlay, glimpsesFour.length]);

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
              <span className="text-white">{t.callNow}</span>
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

      {/* 2. Our Puja & Services Grid (Uniform Card Frame + Single Puja Detail Modal) */}
      <section className="min-w-0">
        <OmSectionHeading title={t.servicesHeading} />

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 md:grid-cols-5">
          {featured.map((puja) => {
            const title = isEn ? puja.enTitle : puja.hiTitle;

            return (
              <button
                key={puja.id}
                type="button"
                onClick={() => setSelectedPuja(puja)}
                className="group flex w-full max-w-full min-w-0 flex-col overflow-hidden rounded-lg border border-[#DEB672] bg-gradient-to-b from-[#FFFDF8] to-[#F7E5C1] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7D1010] hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5C285] bg-amber-100">
                  <img
                    src={puja.image}
                    alt={title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className="block h-full w-full max-w-full object-cover object-top transition duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex min-h-[54px] w-full items-center justify-center px-2 py-2 text-center">
                  <span className="break-words text-xs font-extrabold leading-tight text-[#5A0707] sm:text-[13px]">
                    {title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Single Puja Paragraph Detail + Full View Photo + Booking Modal */}
      {selectedPuja && (
        <div
          onClick={() => setSelectedPuja(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border-2 border-amber-400 bg-[#FFFBF2] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#5A0707] px-4 py-3 text-amber-100">
              <h3 className="text-sm font-extrabold text-white sm:text-base">
                {isEn ? selectedPuja.enTitle : selectedPuja.hiTitle}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedPuja(null)}
                aria-label="Close puja details"
                className="rounded-md bg-amber-500/20 p-1 text-amber-200 hover:bg-amber-500/35"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-4 text-xs leading-relaxed text-[#3D2B1F] sm:p-5 sm:text-sm">
              <div
                onClick={() =>
                  setFullViewPhoto({
                    src: selectedPuja.image,
                    title: isEn ? selectedPuja.enTitle : selectedPuja.hiTitle,
                  })
                }
                className="group relative aspect-[4/3] max-h-56 w-full cursor-pointer overflow-hidden rounded-xl border border-[#E5C285] bg-amber-100"
              >
                <img
                  src={selectedPuja.image}
                  alt={isEn ? selectedPuja.enTitle : selectedPuja.hiTitle}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/hero-temple.jpg";
                  }}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white">
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{isEn ? "Full Photo" : "फुल फोटो देखें"}</span>
                </span>
              </div>

              <div className="rounded-xl border border-[#E5C285] bg-[#FFF8EA] p-3.5 leading-relaxed text-[#2F1A12]">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-[#7D1010] sm:text-sm">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span>{isEn ? "Ritual & Nivaran Guide" : "अनुष्ठान एवं निवारण विवरण"}</span>
                </div>
                <p>
                  {selectedGuide
                    ? isEn
                      ? selectedGuide.enDetail
                      : selectedGuide.hiDetail
                    : isEn
                      ? `${selectedPuja.enDesc}. Performed in Ujjain with sacred Vedic vidhi, sankalp, and blessings.`
                      : `${selectedPuja.hiDesc}। उज्जैन में शुद्ध संकल्प, वैदिक मंत्रोच्चार और पारंपरिक विधि के साथ यह अनुष्ठान संपन्न कराया जाता है।`}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedPuja(null)}
                  className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-50"
                >
                  {isEn ? "Close" : "बंद करें"}
                </button>

                <a
                  href={getWhatsAppUrl(
                    isEn
                      ? `Namaste Pandit Yash Bairagi Ji, I read the details and want to book ${selectedPuja.enTitle} in Ujjain.`
                      : `नमस्ते पंडित यश बैरागी जी, मैंने ${selectedPuja.hiTitle} की जानकारी पढ़ ली है और उज्जैन में बुकिंग करना चाहता/चाहती हूँ।`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-5 py-2 text-xs font-extrabold text-white shadow transition hover:opacity-95 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  <span className="text-white">
                    {isEn ? "Proceed to Booking" : "बुकिंग के लिए आगे बढ़ें"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. About Pandit (Larger Centered Photo + Full-Circle 2x Om Namah Shivaya Ring) + Why Choose Us Split */}
      <section className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#E2BE82] bg-gradient-to-b from-[#FFFBF2] to-[#F8E9CE] p-4 shadow-sm sm:p-6">
        <div className="grid min-w-0 items-center gap-6 md:grid-cols-12">
          <div className="flex min-w-0 flex-col items-center gap-4 text-center sm:flex-row sm:text-left md:col-span-7">
            <div className="relative mx-auto flex h-56 w-56 shrink-0 items-center justify-center sm:mx-0 sm:h-64 sm:w-64">
              <div className="absolute inset-0">
                <RevolvingShivRing />
              </div>
              <div className="relative z-10 h-42 w-42 overflow-hidden rounded-full border-2 border-[#FFF6E5] bg-amber-100 shadow-md sm:h-46 sm:w-46">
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

            <div className="min-w-0 space-y-2.5">
              <h2 className="break-words text-lg font-extrabold text-[#5A0707] sm:text-2xl">
                {t.aboutHeading}
              </h2>
              <p className="break-words text-xs leading-relaxed text-[#3D2B1F] sm:text-[13px]">
                {t.aboutParagraph}
              </p>
              <Link
                href="/about"
                className="inline-block rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-white shadow transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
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

      {/* 4. Interactive Sacred Glimpses Slider + 4 Balanced Thumbnails */}
      <section className="min-w-0 space-y-3">
        <OmSectionHeading title={t.glimpsesHeading} />

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#D4A456] bg-gradient-to-b from-[#FFFDF8] to-[#F7E5C1] p-3 shadow-sm sm:p-4"
        >
          <div className="grid items-center gap-4 md:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#DFB978] bg-amber-100 md:col-span-7">
              <img
                key={currentGlimpse.id}
                src={currentGlimpse.src}
                alt={isEn ? currentGlimpse.en : currentGlimpse.hi}
                onClick={() =>
                  setFullViewPhoto({
                    src: currentGlimpse.src,
                    title: isEn ? currentGlimpse.en : currentGlimpse.hi,
                  })
                }
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="block h-full w-full cursor-pointer object-cover object-top transition-all duration-500 ease-out"
              />

              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous glimpse"
                className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next glimpse"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? "Pause auto slide" : "Play auto slide"}
                className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-black/85"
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
                {activeSlide + 1} / {glimpsesFour.length}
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
                <button
                  type="button"
                  onClick={() =>
                    setFullViewPhoto({
                      src: currentGlimpse.src,
                      title: isEn ? currentGlimpse.en : currentGlimpse.hi,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#8A1212] bg-white px-3.5 py-1.5 text-xs font-bold text-[#6E0B0B] shadow-sm transition hover:bg-amber-50"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{isEn ? "Full Photo" : "फुल फोटो"}</span>
                </button>

                <Link
                  href="/gallery"
                  className="inline-block rounded-md bg-gradient-to-b from-[#8A1212] to-[#5C0808] px-4 py-1.5 text-xs font-bold text-white shadow transition hover:opacity-95"
                >
                  <span className="text-white">
                    {isEn ? "Full Gallery →" : "पूरी गैलरी →"}
                  </span>
                </Link>
              </div>

              <div className="flex items-center justify-center gap-1.5 pt-1 md:justify-start">
                {glimpsesFour.map((dot, idx) => (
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

        {/* 4 Equal Thumbnails Strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {glimpsesFour.map((item, idx) => (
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
              <div className="aspect-[4/3] w-full overflow-hidden bg-amber-100">
                <img
                  src={item.src}
                  alt={isEn ? item.en : item.hi}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/hero-temple.jpg";
                  }}
                  className="block h-full w-full max-w-full object-cover object-top"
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

      {/* Full View Photo Modal */}
      {fullViewPhoto && (
        <div
          onClick={() => setFullViewPhoto(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-amber-400 bg-[#FFFBF2] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#5A0707] px-4 py-2.5 text-amber-100">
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