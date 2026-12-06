"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { getWhatsAppUrl } from "@/data/siteData";

export default function WhatsAppFloat() {
  const { t } = useLanguage();
  const waLink = getWhatsAppUrl(t.defaultWaMsg);

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.chatWa}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-500 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{t.chatWa}</span>
    </a>
  );
}