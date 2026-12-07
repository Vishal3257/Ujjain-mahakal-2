import type { Metadata } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hindi",
});

const siteTitle = "Pandit Yash Bairagi Ji | उज्जैन में वैदिक पूजा एवं विशेष अनुष्ठान";
const siteDescription =
  "उज्जैन में पंडित यश बैरागी जी द्वारा मंगल भात पूजा, काल सर्प दोष निवारण पूजा, वास्तु शांतिकरण, रुद्राभिषेक, हवन-होम यज्ञ और महामृत्युंजय जाप की प्रामाणिक वैदिक सेवाएं।";

export const metadata: Metadata = {
  metadataBase: new URL("https://ujjain-mahakal-2-five.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Pandit in Ujjain",
    "Pandit Yash Bairagi Ji Ujjain",
    "Mangal Bhat Puja Ujjain",
    "Kaal Sarp Dosh Nivaran Puja Ujjain",
    "Rudrabhishek Puja Ujjain",
    "Mahamrityunjaya Jaap Ujjain",
    "Vastu Shanti Ujjain",
    "उज्जैन में वैदिक पूजा",
    "काल सर्प दोष निवारण पूजा उज्जैन",
  ],
  icons: {
    icon: [
      { url: "/images/logo.jpg", type: "image/jpeg" },
    ],
    shortcut: ["/images/logo.jpg"],
    apple: [{ url: "/images/logo.jpg" }],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://ujjain-mahakal-2-five.vercel.app",
    type: "website",
    locale: "hi_IN",
    siteName: "Pandit Yash Bairagi Ji",
    images: [
      {
        url: "/images/logo.jpg",
        width: 800,
        height: 800,
        alt: "Pandit Yash Bairagi Ji Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localSeoSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Pandit Yash Bairagi Ji - Vedic Rituals & Puja Services",
    image: "https://ujjain-mahakal-2-five.vercel.app/images/logo.jpg",
    telephone: "+91-7489913348",
    email: "shyambaba11104@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ujjain",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    areaServed: "Ujjain",
  };

  return (
    <html lang="hi" className={`${poppins.variable} ${notoDevanagari.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-[#FAF3E3] font-[var(--font-hindi),var(--font-poppins),sans-serif] text-stone-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSeoSchema) }}
        />
        <LanguageProvider>
          <Navbar />
          <main className="w-full min-w-0 overflow-x-hidden">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}