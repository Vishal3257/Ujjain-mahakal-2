import { MessageCircle } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${siteData.phone.replace("+", "")}?text=${encodeURIComponent("Namaste Panditji, I want to enquire about a puja.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle fill="currentColor" />
    </a>
  );
}
