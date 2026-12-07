"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle2,
  Send,
  ChevronDown,
  User,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  CONTACT_EMAIL,
  DISPLAY_PHONE,
  PUJA_SERVICES,
  YOUTUBE_URL,
  INSTAGRAM_URL,
  getWhatsAppUrl,
} from "@/data/siteData";

const FAQ_ITEMS = [
  {
    hiQ: "पूजा की बुकिंग कैसे कन्फर्म होती है?",
    enQ: "How is a puja booking confirmed?",
    hiA: "आप कॉल या WhatsApp के माध्यम से पूजा, संभावित तारीख और भक्तों की संख्या बताकर बुकिंग कन्फर्म कर सकते हैं।",
    enA: "You can confirm your booking via Call or WhatsApp by sharing the puja name, preferred date, and devotee details.",
  },
  {
    hiQ: "क्या पूजा सामग्री की व्यवस्था पंडित जी द्वारा की जाती है?",
    enQ: "Are puja samagri arrangements handled?",
    hiA: "हाँ, अनुष्ठान अनुसार आवश्यक वैदिक पूजा सामग्री की पूरी जानकारी और व्यवस्था की मार्गदर्शन सहायता प्रदान की जाती है।",
    enA: "Yes, complete guidance and arrangements for required Vedic puja samagri are provided as per the ritual.",
  },
  {
    hiQ: "क्या अनुष्ठान के लिए पहले से तिथि (Muhurat) तय करनी होती है?",
    enQ: "Should I book the date and muhurat in advance?",
    hiA: "विशेष अनुष्ठानों जैसे मंगल भात, काल सर्प दोष निवारण या रुद्राभिषेक के लिए पहले से तिथि तय करना बेहतर रहता है।",
    enA: "Booking in advance is recommended for special rituals like Mangal Bhat, Kaal Sarp Dosh Nivaran, or Rudrabhishek.",
  },
  {
    hiQ: "क्या उज्जैन के बाहर से आने वाले भक्तों के लिए मार्गदर्शन मिलता है?",
    enQ: "Do you guide devotees visiting from outside Ujjain?",
    hiA: "जी हाँ, उज्जैन आगमन, अनुष्ठान समय और आवश्यक तैयारियों के लिए कॉल या WhatsApp पर पूरी सहायता मिलती है।",
    enA: "Yes, full assistance regarding arrival timing, ritual schedule, and preparations is available via Call or WhatsApp.",
  },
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

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [cityState, setCityState] = useState("");
  const [email, setEmail] = useState("");
  const [puja, setPuja] = useState("");
  const [gotra, setGotra] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedPujaText = puja || (isEn ? "Not selected" : "चयन नहीं किया गया");
    const text = isEn
      ? `Namaste Pandit Yash Bairagi Ji,\nFull Name: ${name}\nMobile / WhatsApp: ${phone}\nCity & State: ${cityState || "Not specified"}\nEmail: ${email || "Not specified"}\nPuja / Havan: ${selectedPujaText}\nGotra: ${gotra || "Not specified"}\nDate: ${date}\nDetails: ${message}`
      : `नमस्ते पंडित यश बैरागी जी,\nपूरा नाम: ${name}\nमोबाइल / व्हाट्सएप नंबर: ${phone}\nशहर एवं राज्य: ${cityState || "उल्लेख नहीं"}\nईमेल: ${email || "उल्लेख नहीं"}\nहवन व पूजा: ${selectedPujaText}\nगोत्र: ${gotra || "उल्लेख नहीं"}\nतिथि: ${date}\nविवरण: ${message}`;
    window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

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
            {t.contactPageTitle}
          </h1>

          <p className="break-words text-sm font-bold text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
            {t.contactPageSub}
          </p>

          <div className="pt-1">
            <span className="inline-block max-w-full break-words rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-4 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:px-5 sm:text-sm">
              {t.contactBlessing}
            </span>
          </div>
        </div>
      </section>

      {/* Main Contact Details + Booking Form Split */}
      <section className="grid min-w-0 gap-6 md:grid-cols-12">
        {/* Left Contact Card */}
        <div className="flex min-w-0 flex-col justify-between space-y-4 rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm md:col-span-5">
          <div className="space-y-4">
            <div className="border-b border-[#E5C285] pb-2.5 text-center">
              <h2 className="break-words text-lg font-extrabold text-[#5E0A0A] sm:text-xl">
                ✦ {t.contactCardTitle} ✦
              </h2>
              <p className="mt-1 break-words text-xs text-stone-700">
                {t.contactCardDesc}
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href={`tel:+91${DISPLAY_PHONE}`}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5C285] bg-white/90 p-3 shadow-sm transition hover:border-[#7D1010] hover:bg-amber-50"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#7A0C0C]" />
                <div className="min-w-0">
                  <div className="break-words font-extrabold text-[#5A0707]">
                    +91 {DISPLAY_PHONE}
                  </div>
                  <div className="text-[11px] font-medium text-stone-600">
                    {t.callNow}
                  </div>
                </div>
              </a>

              <a
                href={getWhatsAppUrl(t.defaultWaMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-3 rounded-xl border border-emerald-300 bg-white/90 p-3 shadow-sm transition hover:border-emerald-600 hover:bg-emerald-50"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                <div className="min-w-0">
                  <div className="break-words font-extrabold text-emerald-900">
                    +91 {DISPLAY_PHONE}
                  </div>
                  <div className="text-[11px] font-medium text-emerald-700">
                    {t.whatsappEnquiry}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5C285] bg-white/90 p-3 shadow-sm transition hover:border-[#7D1010] hover:bg-amber-50"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#7A0C0C]" />
                <div className="min-w-0">
                  <div className="break-all font-bold text-[#5A0707]">
                    {CONTACT_EMAIL}
                  </div>
                  <div className="text-[11px] font-medium text-stone-600">
                    24×7 Support
                  </div>
                </div>
              </a>

              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[#E5C285] bg-white/90 p-3 shadow-sm">
                <MapPin className="h-5 w-5 shrink-0 text-[#7A0C0C]" />
                <div className="min-w-0 font-bold text-[#5A0707]">
                  {t.topCity}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="whitespace-pre-line rounded-lg border border-[#D4A456] bg-[#FFF5DF] px-3 py-2 text-center text-xs font-extrabold text-[#6E0B0B]">
              {t.aboutQuote}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-red-700 px-4 py-2 text-xs font-bold text-white shadow hover:bg-red-600"
              >
                <YoutubeIcon />
                <span>YouTube</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-pink-700 px-4 py-2 text-xs font-bold text-white shadow hover:bg-pink-600"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Booking Form Card */}
        <div className="min-w-0 rounded-2xl border-2 border-[#E5B869] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm md:col-span-7 sm:p-6">
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            {/* 2. Personal Details */}
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-[#3D2B1F] sm:text-lg">
                <User className="h-4 w-4 text-[#8A1212]" />
                <span>
                  {isEn ? "2. Your Personal Details" : "2. आपका व्यक्तिगत विवरण"}
                </span>
              </h2>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {isEn ? "Full Name *" : "पूरा नाम (Full Name) *"}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? "e.g. Rahul Sharma" : "उदा. राहुल शर्मा"}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {isEn ? "Mobile / WhatsApp Number *" : "मोबाइल / व्हाट्सएप नंबर *"}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={isEn ? "10-digit mobile number" : "10 अंकों का मोबाइल नंबर"}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {isEn ? "Your City & State (City, State)" : "आपका शहर एवं राज्य (City, State)"}
                </label>
                <input
                  type="text"
                  value={cityState}
                  onChange={(e) => setCityState(e.target.value)}
                  placeholder={isEn ? "e.g. Indore, Madhya Pradesh" : "उदा. इंदौर, मध्य प्रदेश"}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {t.emailPh}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPh}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>
            </div>

            {/* 3. Havan & Puja Selection + Gotra */}
            <div className="space-y-3 border-t border-[#E5C285] pt-3">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#3D2B1F] sm:text-lg">
                <Sparkles className="h-4 w-4 text-[#8A1212]" />
                <span>
                  {isEn ? "3. Select Havan & Puja" : "3. हवन व पूजा का चयन करें"}
                </span>
              </h3>

              <select
                value={puja}
                onChange={(e) => setPuja(e.target.value)}
                className="w-full max-w-full rounded-xl border-2 border-[#8A1212] bg-white px-3.5 py-2.5 text-xs font-semibold text-stone-900 outline-none focus:border-[#5A0707] sm:text-sm"
              >
                <option value="">
                  {isEn ? "-- Please Select Havan / Puja --" : "-- कृपया हवन / पूजा का चयन करें --"}
                </option>
                {PUJA_SERVICES.map((item) => (
                  <option key={item.id} value={isEn ? item.enTitle : item.hiTitle}>
                    {isEn ? item.enTitle : item.hiTitle}
                  </option>
                ))}
              </select>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {isEn ? "Gotra (If Known)" : "गोत्र (यदि ज्ञात हो)"}
                </label>
                <input
                  type="text"
                  value={gotra}
                  onChange={(e) => setGotra(e.target.value)}
                  placeholder={isEn ? "e.g. Bhardwaj, Kashyap" : "उदा. भारद्वाज, कश्यप"}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#3D2B1F] sm:text-sm">
                  {t.dateLabel}
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
                />
              </div>

              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.msgPh}
                className="w-full max-w-full rounded-xl border border-[#D9B16E] bg-white px-3.5 py-2.5 text-xs text-stone-900 outline-none focus:border-[#8A1212] sm:text-sm"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#8A1212] to-[#5C0808] py-3 text-xs font-extrabold text-white shadow transition hover:opacity-95 sm:text-sm"
            >
              <Send className="h-4 w-4 shrink-0 text-amber-300" />
              <span>{t.sendBooking}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Ujjain Map + Why Choose Us */}
      <section className="grid min-w-0 gap-6 md:grid-cols-12">
        <div className="min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-4 shadow-sm md:col-span-6">
          <h3 className="mb-2.5 break-words text-sm font-extrabold text-[#5E0A0A] sm:text-base">
            ✦ {t.addressTitle} ✦
          </h3>
          <div className="h-56 w-full overflow-hidden rounded-xl border border-[#D9B16E] bg-white">
            <iframe
              src="https://www.google.com/maps?q=Mahakaleshwar+Jyotirlinga+Ujjain+Madhya+Pradesh&output=embed"
              title="Ujjain Location Map"
              loading="lazy"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm md:col-span-6">
          <div>
            <h3 className="mb-3 break-words text-base font-extrabold text-[#5E0A0A] sm:text-lg">
              ✦ {t.whyChooseHeading} ✦
            </h3>
            <ul className="space-y-2.5">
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

          <a
            href={getWhatsAppUrl(t.defaultWaMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-fit max-w-full items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t.chatWa}</span>
          </a>
        </div>
      </section>

      {/* Common Questions (FAQ Accordion) */}
      <section className="w-full max-w-full min-w-0 space-y-3 rounded-xl border border-[#DFB978] bg-gradient-to-b from-[#FFFDF8] to-[#F9E9CA] p-5 shadow-sm">
        <h3 className="text-center text-lg font-extrabold text-[#5E0A0A] sm:text-xl">
          ✦ {isEn ? "Frequently Asked Questions" : "सामान्य प्रश्न (FAQ)"} ✦
        </h3>

        <div className="space-y-2">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-lg border border-[#E5C285] bg-white/95"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-extrabold text-[#5A0707] transition hover:bg-amber-50 sm:text-sm"
                >
                  <span>{isEn ? item.enQ : item.hiQ}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8A1212] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-amber-200/70 bg-[#FFFDF8] px-4 py-2.5 text-xs leading-relaxed text-[#3D2B1F] sm:text-[13px]">
                    {isEn ? item.enA : item.hiA}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}