import { site } from "@/data/site";

/** Builds a wa.me link with a prefilled, URL-encoded message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Hello G-Strategix, I would like to enquire about your technology services.";
