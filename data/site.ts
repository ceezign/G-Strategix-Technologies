export const site = {
  name: "G-Strategix",
  legalName: "Greatness Strategix Tech",
  tagline: "Greatness, Engineered.",
  description:
    "G-Strategix (Greatness Strategix Tech) brings IT support, digital development, security solutions and technology supplies together through one coordinated partner in Nigeria.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // WhatsApp number (international format, no plus sign)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2348075507490",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0807 550 7490",
  phoneTel: "+2348075507490",
  phone2Display: "0803 421 5374",
  phone2Tel: "+2348034215374",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  location: "Lagos, Nigeria",
  // Defaults are your real profiles. Set an env variable to override, or set it to a space to hide one.
  social: {
    LinkedIn: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/company/g-strategy-technologies/",
    Instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/g_strategix_tech/",
    TikTok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "https://www.tiktok.com/@gstrategix_technologies",
    X: process.env.NEXT_PUBLIC_X_URL ?? "https://x.com/gtech_strategix",
    Facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
  } as Record<string, string>,
};
