export const WHATSAPP_NUMBER = "917489913348";
export const DISPLAY_PHONE = "7489913348";
export const CONTACT_EMAIL = "shyambaba11104@gmail.com";
export const YOUTUBE_URL = "https://youtube.com/@shyambaba2823?si=v7c8pHal-iO1lWz5";
export const INSTAGRAM_URL =
  "https://www.instagram.com/jay_mahakal___1000?knvt=MXNjaDRxcWdidXJ3cg%3D%3D&utm_source=qr";

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface PujaServiceItem {
  id: number;
  slug: string;
  hiTitle: string;
  enTitle: string;
  hiDesc: string;
  enDesc: string;
  image: string;
  homeFeatured: boolean;
}

export const PUJA_SERVICES: PujaServiceItem[] = [
  {
    id: 1,
    slug: "mangal-bhat-puja",
    hiTitle: "मंगल भात पूजा",
    enTitle: "Mangal Bhat Puja",
    hiDesc: "मंगल दोष शांति एवं मंगल ग्रह की कृपा हेतु",
    enDesc: "For Mangal dosh peace & blessings of Mars",
    image: "/images/puja-mangal-bhat.jpg",
    homeFeatured: true,
  },
  {
    id: 2,
    slug: "kaal-sarp-dosh-puja",
    hiTitle: "काल सर्प दोष निवारण पूजा",
    enTitle: "Kaal Sarp Dosh Puja",
    hiDesc: "काल सर्प दोष से मुक्ति एवं जीवन में सुख शांति हेतु",
    enDesc: "For relief from Kaal Sarp dosh & life harmony",
    image: "/images/puja-kaal-sarp.jpg",
    homeFeatured: true,
  },
  {
    id: 3,
    slug: "vastu-shanti",
    hiTitle: "वास्तु शांतिकरण",
    enTitle: "Vastu Shanti",
    hiDesc: "गृह एवं व्यवसाय में सकारात्मक ऊर्जा के लिए",
    enDesc: "For positive energy in home & business",
    image: "/images/puja-vastu.jpg",
    homeFeatured: true,
  },
  {
    id: 4,
    slug: "rudrabhishek",
    hiTitle: "रुद्राभिषेक",
    enTitle: "Rudrabhishek",
    hiDesc: "भगवान शिव की कृपा और मनोकामना पूर्ति हेतु",
    enDesc: "For Lord Shiva's grace & wish fulfillment",
    image: "/images/puja-rudrabhishek.jpg",
    homeFeatured: true,
  },
  {
    id: 5,
    slug: "havan-hom-yagya",
    hiTitle: "हवन-होम यज्ञ",
    enTitle: "Havan-Hom Yagya",
    hiDesc: "सभी दोषों से निवृत्ति और सुख-समृद्धि के लिए",
    enDesc: "For dosh relief, peace & prosperity",
    image: "/images/puja-havan.jpg",
    homeFeatured: true,
  },
  {
    id: 6,
    slug: "mahamrityunjaya-jaap",
    hiTitle: "महामृत्युंजय जाप",
    enTitle: "Mahamrityunjaya Jaap",
    hiDesc: "आयु, स्वास्थ्य और सुरक्षा के लिए",
    enDesc: "For longevity, health & protection",
    image: "/images/puja-mahamrityunjaya.jpg",
    homeFeatured: true,
  },
  {
    id: 7,
    slug: "pitra-dev-puja",
    hiTitle: "पितृ देव पूजा",
    enTitle: "Pitra Dev Puja",
    hiDesc: "पितरों की शांति एवं आशीर्वाद के लिए",
    enDesc: "For peace & blessings of ancestors",
    image: "/images/puja-pitra.jpg",
    homeFeatured: true,
  },
  {
    id: 8,
    slug: "navgrah-shanti",
    hiTitle: "नवग्रह शांति",
    enTitle: "Navgrah Shanti",
    hiDesc: "ग्रह दोषों से मुक्ति और सौभाग्य प्राप्ति हेतु",
    enDesc: "For planetary balance & good fortune",
    image: "/images/puja-navgrah.jpg",
    homeFeatured: true,
  },
  {
    id: 9,
    slug: "agni-sanskar-anushthan",
    hiTitle: "अग्नि संस्कार अनुष्ठान",
    enTitle: "Agni Sanskar Ritual",
    hiDesc: "अंतिम संस्कार एवं वैदिक विधि अनुसार कर्मकांड",
    enDesc: "Traditional Vedic last rites & rituals",
    image: "/images/puja-agni.jpg",
    homeFeatured: true,
  },
  {
    id: 10,
    slug: "sadhna-havan-kaal-bhairav",
    hiTitle: "साधना हवन काल भैरव हवन",
    enTitle: "Sadhna & Kaal Bhairav Havan",
    hiDesc: "रक्षा, भय निवारण और संकट मुक्ति हेतु",
    enDesc: "For protection, fear relief & obstacle removal",
    image: "/images/puja-sadhna-havan.jpg",
    homeFeatured: true,
  },
  {
    id: 11,
    slug: "sadhna-aghor-kumbh-vivah",
    hiTitle: "साधना पूजा अघोर तंत्र साधना कुम्भ विवाह",
    enTitle: "Sadhna, Aghor & Kumbh Vivah",
    hiDesc: "सिद्धि, शक्ति और कुंडली दोष निवारण हेतु",
    enDesc: "For spiritual strength & dosh remedy",
    image: "/images/puja-kumbh.jpg",
    homeFeatured: true,
  },
  {
    id: 12,
    slug: "shani-shanti-puja",
    hiTitle: "शनि शांति पूजा",
    enTitle: "Shani Shanti Puja",
    hiDesc: "साढ़ेसाती व शनि दोष शांति के लिए",
    enDesc: "For Sade Sati & Shani dosh peace",
    image: "/images/puja-shani.jpg",
    homeFeatured: false,
  },
  {
    id: 13,
    slug: "durga-saptashati-path",
    hiTitle: "दुर्गा सप्तशती पाठ",
    enTitle: "Durga Saptashati Path",
    hiDesc: "मां दुर्गा की कृपा और सुरक्षा हेतु",
    enDesc: "For Goddess Durga's blessings & protection",
    image: "/images/puja-durga.jpg",
    homeFeatured: false,
  },
  {
    id: 14,
    slug: "lakshmi-kuber-puja",
    hiTitle: "लक्ष्मी कुबेर पूजा",
    enTitle: "Lakshmi Kuber Puja",
    hiDesc: "धन, वैभव एवं व्यापार वृद्धि हेतु",
    enDesc: "For wealth, prosperity & business growth",
    image: "/images/puja-lakshmi.jpg",
    homeFeatured: false,
  },
  {
    id: 15,
    slug: "griha-pravesh-puja",
    hiTitle: "गृह प्रवेश पूजा",
    enTitle: "Griha Pravesh Puja",
    hiDesc: "नए घर में शुभ प्रवेश एवं शांति हेतु",
    enDesc: "For auspicious new home entry",
    image: "/images/puja-griha.jpg",
    homeFeatured: false,
  },
];

export const GLIMPSES_STRIP = [
  { id: "g1", src: "/images/puja-rudrabhishek.jpg", hi: "रुद्राभिषेक पूजा", en: "Rudrabhishek" },
  { id: "g2", src: "/images/puja-havan.jpg", hi: "हवन-होम यज्ञ", en: "Havan Yagya" },
  { id: "g3", src: "/images/puja-pitra.jpg", hi: "पारिवारिक अनुष्ठान", en: "Family Ritual" },
  { id: "g4", src: "/images/puja-mangal-bhat.jpg", hi: "विशेष पूजा विधि", en: "Special Puja" },
  { id: "g5", src: "/images/hero-temple.jpg", hi: "उज्जैन मंदिर दर्शन", en: "Ujjain Temple" },
];

export const GALLERY_PHOTOS = [
  {
    id: "gp1",
    src: "/images/puja-rudrabhishek.jpg",
    hiTitle: "रुद्राभिषेक पूजा",
    enTitle: "Rudrabhishek Puja",
    alt: "Pandit Yash Bairagi Ji performing Rudrabhishek in Ujjain",
  },
  {
    id: "gp2",
    src: "/images/puja-havan.jpg",
    hiTitle: "हवन-होम यज्ञ",
    enTitle: "Havan & Hom Yagya",
    alt: "Vedic Havan Yagya ceremony in Ujjain",
  },
  {
    id: "gp3",
    src: "/images/puja-pitra.jpg",
    hiTitle: "पितृ देव पूजा",
    enTitle: "Pitra Dev Puja",
    alt: "Pitra Dev Puja ritual in Ujjain",
  },
  {
    id: "gp4",
    src: "/images/hero-temple.jpg",
    hiTitle: "उज्जैन मंदिर परिसर",
    enTitle: "Ujjain Temple Premises",
    alt: "Sacred ritual at Ujjain temple premises",
  },
  {
    id: "gp5",
    src: "/images/puja-kumbh.jpg",
    hiTitle: "साधना पूजा अनुष्ठान",
    enTitle: "Sadhna Puja Ritual",
    alt: "Traditional Sadhna puja arrangement in Ujjain",
  },
  {
    id: "gp6",
    src: "/images/gallery-extra-1.jpg",
    hiTitle: "पंडित यश बैरागी जी — विशेष झलक 1",
    enTitle: "Pandit Yash Bairagi Ji — Glimpse 1",
    alt: "Pandit Yash Bairagi Ji gallery photo 1",
  },
  {
    id: "gp7",
    src: "/images/gallery-extra-2.jpg",
    hiTitle: "पंडित यश बैरागी जी — विशेष झलक 2",
    enTitle: "Pandit Yash Bairagi Ji — Glimpse 2",
    alt: "Pandit Yash Bairagi Ji gallery photo 2",
  },
  {
    id: "gp8",
    src: "/images/gallery-extra-3.jpg",
    hiTitle: "पंडित यश बैरागी जी — विशेष झलक 3",
    enTitle: "Pandit Yash Bairagi Ji — Glimpse 3",
    alt: "Pandit Yash Bairagi Ji gallery photo 3",
  },
  {
    id: "gp9",
    src: "/images/gallery-extra-4.jpg",
    hiTitle: "पंडित यश बैरागी जी — विशेष झलक 4",
    enTitle: "Pandit Yash Bairagi Ji — Glimpse 4",
    alt: "Pandit Yash Bairagi Ji gallery photo 4",
  },
  {
    id: "gp10",
    src: "/images/gallery-extra-5.jpg",
    hiTitle: "पंडित यश बैरागी जी — भक्तों के साथ",
    enTitle: "Pandit Yash Bairagi Ji — With Devotees",
    alt: "Pandit Yash Bairagi Ji with devotees in Ujjain",
  },
];

export interface GalleryVideoItem {
  id: string;
  src: string;
  poster: string;
  duration: string;
  hiTitle: string;
  enTitle: string;
}

export const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: "gv1",
    src: "/videos/puja-video-1.mp4",
    poster: "/images/gallery-extra-1.jpg",
    duration: "0:45",
    hiTitle: "पंडित यश बैरागी जी — अनुष्ठान झलक 1",
    enTitle: "Pandit Yash Bairagi Ji — Ritual Clip 1",
  },
  {
    id: "gv2",
    src: "/videos/puja-video-2.mp4",
    poster: "/images/gallery-extra-2.jpg",
    duration: "0:35",
    hiTitle: "पंडित यश बैरागी जी — अनुष्ठान झलक 2",
    enTitle: "Pandit Yash Bairagi Ji — Ritual Clip 2",
  },
  {
    id: "gv3",
    src: "/videos/puja-video-3.mp4",
    poster: "/images/gallery-extra-3.jpg",
    duration: "0:50",
    hiTitle: "पंडित यश बैरागी जी — अनुष्ठान झलक 3",
    enTitle: "Pandit Yash Bairagi Ji — Ritual Clip 3",
  },
  {
    id: "gv4",
    src: "/videos/puja-video-4.mp4",
    poster: "/images/gallery-extra-4.jpg",
    duration: "0:40",
    hiTitle: "पंडित यश बैरागी जी — अनुष्ठान झलक 4",
    enTitle: "Pandit Yash Bairagi Ji — Ritual Clip 4",
  },
  {
    id: "gv5",
    src: "/videos/puja-video-5.mp4",
    poster: "/images/hero-temple.jpg",
    duration: "0:55",
    hiTitle: "पंडित यश बैरागी जी — अनुष्ठान झलक 5",
    enTitle: "Pandit Yash Bairagi Ji — Ritual Clip 5",
  },
];

export const TESTIMONIALS_LIST = [
  {
    id: "t1",
    name: "महेश शर्मा, उज्जैन",
    enName: "Mahesh Sharma, Ujjain",
    hiPuja: "मंगल भात पूजा",
    enPuja: "Mangal Bhat Puja",
    hiQuote: "“पंडित जी की पूजा से हमारे परिवार में शांति और सुख आया है।”",
    enQuote: "“Pandit Ji's puja brought peace and happiness to our family.”",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t2",
    name: "अमित तिवारी, इंदौर",
    enName: "Amit Tiwari, Indore",
    hiPuja: "रुद्राभिषेक पूजा",
    enPuja: "Rudrabhishek Puja",
    hiQuote: "“बहुत ही श्रद्धा और समर्पण के साथ पूजा कराई जाती है।”",
    enQuote: "“Every ritual is conducted with deep devotion and sincerity.”",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t3",
    name: "सौरभ वर्मा, भोपाल",
    enName: "Sourabh Verma, Bhopal",
    hiPuja: "हवन-होम यज्ञ",
    enPuja: "Havan-Hom Yagya",
    hiQuote: "“उत्तम सेवा, सटीक विधि और अद्भुत अनुभव!”",
    enQuote: "“Excellent guidance, accurate Vedic vidhi, and divine experience!”",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t4",
    name: "प्रिया सिंह, उज्जैन",
    enName: "Priya Singh, Ujjain",
    hiPuja: "काल सर्प दोष निवारण",
    enPuja: "Kaal Sarp Dosh Puja",
    hiQuote: "“काल सर्प दोष निवारण पूजा बहुत ही विधि-विधान से करवाई। मन को अद्भुत शांति मिली।”",
    enQuote: "“Kaal Sarp Dosh Puja was done with complete vidhi. Felt deep peace of mind.”",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t5",
    name: "राकेश तिवारी, भोपाल",
    enName: "Rakesh Tiwari, Bhopal",
    hiPuja: "महामृत्युंजय जाप",
    enPuja: "Mahamrityunjaya Jaap",
    hiQuote: "“रुद्राभिषेक और महामृत्युंजय जाप का अनुभव अद्भुत रहा। पंडित जी का व्यवहार बहुत सरल है।”",
    enQuote: "“Rudrabhishek and Mahamrityunjaya Jaap experience was wonderful and calm.”",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: "t6",
    name: "नेहा वर्मा, जयपुर",
    enName: "Neha Verma, Jaipur",
    hiPuja: "वास्तु शांतिकरण",
    enPuja: "Vastu Shanti",
    hiQuote: "“वास्तु शांतिकरण पूजा के बाद घर में सकारात्मक ऊर्जा का अनुभव हो रहा है।”",
    enQuote: "“After Vastu Shanti puja, we feel positive energy across our home.”",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
  },
];