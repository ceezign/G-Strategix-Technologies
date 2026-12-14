import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/whatsapp";

type Props = { title?: string; text?: string; button?: string; message?: string; href?: string };

export function CTASection({
  title = "Let's talk about what you need.",
  text = "Tell us what you are looking for and we'll help you work out the next step.",
  button = "Discuss a Project",
  message = defaultWhatsappMessage,
  href = "/contact",
}: Props) {
  return (
    <section className="bg-cyan text-navy-950">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-extrabold leading-tight">{title}</h2>
          <p className="mt-2 text-lg">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={href} variant="secondary">{button}</ButtonLink>
          <ButtonLink href={whatsappLink(message)} external variant="ghost" className="bg-white/90">Chat on WhatsApp</ButtonLink>
        </div>
      </div>
    </section>
  );
}
