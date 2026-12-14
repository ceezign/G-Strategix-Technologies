import { MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

/** Small floating button, sized so it does not cover content on phones. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with G-Strategix on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
