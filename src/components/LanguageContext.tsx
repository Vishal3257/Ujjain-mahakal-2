"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "hi" | "en";

const copy = {
  hi: {
    topLeft: "|| जय श्री महाकाल ||",
    topCity: "उज्जैन, मध्य प्रदेश",
    brandTitle: "Pandit Yash Bairagi Ji",
    brandSub: "Vedic Rituals & Puja Services | Ujjain",
    navHome: "Home",
    navAbout: "About",
    navServices: "Puja",
    navGallery: "Gallery",
    navTestimonials: "Testimonials",
    navContact: "Contact",
    navCallWa: "Call / WhatsApp",
    navBookPuja: "Book Puja",
    heroLine1: "उज्जैन में वैदिक पूजा एवं",
    heroHighlight: "विशेष अनुष्ठान",
    heroSub: "धर्म, आस्था और श्रद्धा के साथ\nआपके हर अनुष्ठान में हमारा संकल्प।",
    heroPanditName: "Pandit Yash Bairagi Ji",
    heroTagline: "Tradition • Devotion • Divine Blessings",
    callNow: "Call Now",
    whatsappEnquiry: "WhatsApp Enquiry",
    servicesHeading: "हमारी पूजा एवं सेवाएं",
    aboutHeading: "About Pandit Yash Bairagi Ji",
    aboutParagraph:
      "पंडित यश बैरागी जी, उज्जैन के प्रतिष्ठित वैदिक आचार्य हैं, जो वर्षों से धार्मिक अनुष्ठानों, पूजा-पाठ और ज्योतिषीय उपायों के माध्यम से भक्तों के जीवन में सुख, शांति और सकारात्मक ऊर्जा लाने का कार्य कर रहे हैं।",
    readMore: "और अधिक जानें →",
    whyChooseHeading: "Why Choose Us ?",
    whyList: [
      "अनुभवी एवं विद्वान पंडित जी",
      "शुद्ध वैदिक विधि से पूजा",
      "सटीक एवं प्रभावी अनुष्ठान",
      "पारदर्शी और भरोसेमंद सेवा",
      "Call + WhatsApp Booking",
    ],
    glimpsesHeading: "पवित्र अनुष्ठानों की झलकियां",
    testimonialsHeading: "भक्तों के अनुभव",
    allTestimonialsHeading: "हमारे भक्तों की अमूल्य प्रतिक्रियाएँ",
    allTestimonialsSub: "आपके विश्वास और आशीर्वाद से ही हमारी सेवा सार्थक है।",
    aboutPageTitle: "About Us",
    aboutPageSub: "Know More About || Pandit Yash Bairagi Ji ||",
    aboutMotto: "|| सेवा ही संकल्प है ||",
    aboutBioTitle: "Pandit Yash Bairagi Ji • Ujjain Dham",
    aboutBioText:
      "हम पंडित यश बैरागी जी, उज्जैन धाम की पवित्र नगरी से, वैदिक परंपराओं और सनातन धर्म की सेवा में समर्पित हैं। हमारा उद्देश्य है कि हर भक्त को सही मार्गदर्शन, शांति और आध्यात्मिक ऊर्जा प्राप्त हो, जिसके लिए हम श्रद्धा, नियम और वैदिक विधि के साथ विभिन्न पूजा एवं अनुष्ठान करवाते हैं।",
    aboutQuote: "धर्म, आस्था और\nसेवा ही हमारा जीवन है।\n— यश बैरागी जी",
    purposeTitle: "हमारा उद्देश्य",
    purposeText:
      "भगवान महाकाल की कृपा से, सभी भक्तों के जीवन में सुख, शांति, समृद्धि और सकारात्मक ऊर्जा का संचार करना, यही हमारा परम उद्देश्य है।",
    servicesPageTitle: "Puja",
    servicesPageSub: "|| पूजा एवं अनुष्ठान ||",
    servicesPageDesc: "आध्यात्मिक शांति, सुख और समृद्धि के लिए संपूर्ण धार्मिक सेवाएं",
    bookNow: "Book Now →",
    galleryPageTitle: "Gallery",
    galleryPageSub: "Divine Moments from Ujjain...",
    galleryPageMotto: "|| भक्ति की झलकियां ||",
    tabAll: "All Photos & Videos",
    tabPhotos: "Photos",
    tabVideos: "Videos",
    galleryQuote: "“भक्ति, आस्था और विश्वास की यह झलक हमारे सेवा कार्यों की प्रेरणा है।!”",
    contactPageTitle: "Contact Us",
    contactPageSub: "|| पूजा एवं अनुष्ठान हेतु संपर्क करें ||",
    contactBlessing: "✦ श्री महाकाल की कृपा सदा आप पर बनी रहे ✦",
    contactCardTitle: "हमसे संपर्क करें",
    contactCardDesc: "पूजा, हवन और अनुष्ठान से संबंधित किसी भी जानकारी के लिए हमसे संपर्क करें।",
    formCardTitle: "पूजा बुकिंग करें",
    formCardDesc: "अपनी पूजा एवं अनुष्ठान के लिए अभी बुकिंग करें",
    namePh: "आपका नाम *",
    phonePh: "मोबाइल नंबर *",
    emailPh: "ईमेल (वैकल्पिक)",
    pujaLabel: "चयन करें पूजा / अनुष्ठान",
    dateLabel: "तारीख चुनें *",
    msgPh: "अपनी विशेष जानकारी लिखें...",
    sendBooking: "बुकिंग भेजें",
    addressTitle: "हमारा पता",
    chatWa: "Chat on WhatsApp",
    defaultWaMsg: "नमस्ते पंडित यश बैरागी जी, मुझे उज्जैन में पूजा बुकिंग के लिए जानकारी चाहिए।",
  },
  en: {
    topLeft: "|| Jai Shri Mahakal ||",
    topCity: "Ujjain, Madhya Pradesh",
    brandTitle: "Pandit Yash Bairagi Ji",
    brandSub: "Vedic Rituals & Puja Services | Ujjain",
    navHome: "Home",
    navAbout: "About",
    navServices: "Puja",
    navGallery: "Gallery",
    navTestimonials: "Testimonials",
    navContact: "Contact",
    navCallWa: "Call / WhatsApp",
    navBookPuja: "Book Puja",
    heroLine1: "Vedic Puja &",
    heroHighlight: "Sacred Rituals in Ujjain",
    heroSub: "With Dharma, Faith & Devotion,\nOur resolve in every sacred ritual.",
    heroPanditName: "Pandit Yash Bairagi Ji",
    heroTagline: "Tradition • Devotion • Divine Blessings",
    callNow: "Call Now",
    whatsappEnquiry: "WhatsApp Enquiry",
    servicesHeading: "Our Puja & Services",
    aboutHeading: "About Pandit Yash Bairagi Ji",
    aboutParagraph:
      "Pandit Yash Bairagi Ji is a respected Vedic acharya in Ujjain, bringing peace, harmony, and positive energy into devotees' lives through sacred rituals, puja-path, and astrological remedies.",
    readMore: "Know More →",
    whyChooseHeading: "Why Choose Us?",
    whyList: [
      "Experienced & learned Pandit Ji",
      "Pure Vedic vidhi rituals",
      "Accurate & effective anushthan",
      "Transparent & trustworthy service",
      "Call + WhatsApp Booking",
    ],
    glimpsesHeading: "Glimpses of Sacred Rituals",
    testimonialsHeading: "Devotee Experiences",
    allTestimonialsHeading: "Valuable Devotee Testimonials",
    allTestimonialsSub: "Your faith and blessings make our service meaningful.",
    aboutPageTitle: "About Us",
    aboutPageSub: "Know More About || Pandit Yash Bairagi Ji ||",
    aboutMotto: "|| Service is Our Resolve ||",
    aboutBioTitle: "Pandit Yash Bairagi Ji • Ujjain Dham",
    aboutBioText:
      "From the sacred city of Ujjain Dham, Pandit Yash Bairagi Ji is dedicated to Vedic traditions and Sanatan dharma so every devotee receives guidance, peace, and spiritual strength.",
    aboutQuote: "Dharma, Faith &\nService is our life.\n— Yash Bairagi Ji",
    purposeTitle: "Our Purpose",
    purposeText:
      "By the grace of Lord Mahakal, bringing peace, prosperity, and positive spiritual energy into every devotee's life is our highest purpose.",
    servicesPageTitle: "Puja",
    servicesPageSub: "|| Puja & Anushthan ||",
    servicesPageDesc: "Complete spiritual & ritual services for peace and prosperity",
    bookNow: "Book Now →",
    galleryPageTitle: "Gallery",
    galleryPageSub: "Divine Moments from Ujjain...",
    galleryPageMotto: "|| Glimpses of Devotion ||",
    tabAll: "All Media",
    tabPhotos: "Photos",
    tabVideos: "Videos",
    galleryQuote: "“These glimpses of devotion, faith, and trust inspire our sacred service!”",
    contactPageTitle: "Contact Us",
    contactPageSub: "|| Connect for Puja & Anushthan ||",
    contactBlessing: "✦ May Lord Mahakal's grace always stay with you ✦",
    contactCardTitle: "Contact Us",
    contactCardDesc: "Reach out for any details regarding puja, havan, and rituals.",
    formCardTitle: "Book a Puja",
    formCardDesc: "Book your puja and sacred ritual now",
    namePh: "Your Name *",
    phonePh: "Mobile Number *",
    emailPh: "Email (Optional)",
    pujaLabel: "Select Puja / Ritual",
    dateLabel: "Select Date *",
    msgPh: "Write special details or requirements...",
    sendBooking: "Send Booking",
    addressTitle: "Our Location",
    chatWa: "Chat on WhatsApp",
    defaultWaMsg: "Namaste Pandit Yash Bairagi Ji, I need details for puja booking in Ujjain.",
  },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: typeof copy.hi;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "hi",
  setLang: () => {},
  t: copy.hi,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("hi");

  useEffect(() => {
    const saved = window.localStorage.getItem("ujjain_lang");
    if (saved === "en" || saved === "hi") {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("ujjain_lang", next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: copy[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}