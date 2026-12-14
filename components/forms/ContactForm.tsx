"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { contactSchema, serviceOptions, contactMethods } from "@/lib/validation";
import { whatsappLink } from "@/lib/whatsapp";
import { Field, FormMessage, inputCls } from "./Field";
import { useEnquiry } from "./useEnquiry";
import { ButtonBase } from "@/components/ui/Button";

export function ContactForm() {
  const params = useSearchParams();
  const initialService = serviceOptions.find((s) => s === params.get("service")) ?? "";
  const [v, setV] = useState({
    fullName: "", company: "", phone: "", email: "",
    service: initialService as string, message: params.get("need") ?? "",
    preferred: "WhatsApp" as string, website: "",
  });
  const { errors, status, serverMessage, validate, submit } = useEnquiry(contactSchema, "contact");
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const emailRule = (x: Record<string, unknown>): Record<string, string> =>
    x.preferred === "Email" && !String(x.email ?? "").trim() ? { email: "Please enter your email address so we can reply by email." } : {};
  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });

  function waMessage() {
    return ["Hello G-Strategix,", `My name is ${v.fullName}${v.company ? ` from ${v.company}` : ""}.`, `Service: ${v.service}.`, v.message, `Phone: ${v.phone}. Preferred contact: ${v.preferred}.`].join("\n");
  }
  function openWhatsApp() {
    if (validate(v, emailRule)) window.open(whatsappLink(waMessage()), "_blank", "noopener,noreferrer");
  }

  if (status === "success") {
    return (
      <FormMessage tone="success">
        <p className="font-semibold">Thank you. Your enquiry has been sent.</p>
        <p className="mt-1">We have received it and will contact you using your preferred method ({v.preferred}){v.preferred === "Email" && v.email ? ` at ${v.email}` : ""}. For a faster reply, you can also message us on WhatsApp.</p>
      </FormMessage>
    );
  }

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); submit(v, emailRule); }} className="space-y-5" aria-describedby="form-status">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={err("fullName")}><input id="fullName" autoComplete="name" className={inputCls} value={v.fullName} onChange={set("fullName")} {...aria("fullName")} /></Field>
        <Field id="company" label="Company name" optional error={err("company")}><input id="company" autoComplete="organization" className={inputCls} value={v.company} onChange={set("company")} {...aria("company")} /></Field>
        <Field id="phone" label="Phone number" error={err("phone")} hint="Nigerian number, e.g. 0807 550 7490"><input id="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputCls} value={v.phone} onChange={set("phone")} {...aria("phone")} /></Field>
        <Field id="email" label="Email address" optional={v.preferred !== "Email"} error={err("email")} hint={v.preferred === "Email" ? "Required, because you chose to be contacted by email." : undefined}><input id="email" type="email" autoComplete="email" className={inputCls} value={v.email} onChange={set("email")} {...aria("email")} /></Field>
        <Field id="service" label="Service required" error={err("service")}>
          <select id="service" className={inputCls} value={v.service} onChange={set("service")} {...aria("service")}>
            <option value="">Choose a service</option>
            {serviceOptions.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </Field>
        <Field id="preferred" label="Preferred contact method" error={err("preferred")}>
          <select id="preferred" className={inputCls} value={v.preferred} onChange={set("preferred")}>
            {contactMethods.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </Field>
      </div>
      <Field id="message" label="Project or issue description" error={err("message")}>
        <textarea id="message" rows={5} className={inputCls} value={v.message} onChange={set("message")} {...aria("message")} />
      </Field>
      <p className="text-xs text-muted">By sending this form you agree that we may use your details to respond to your enquiry. See our <a className="underline" href="/privacy">privacy page</a>.</p>

      <div id="form-status" className="space-y-3">
        {status === "not_configured" && (<FormMessage tone="info">Online delivery is not switched on for this site yet, so your message has not been sent. Please send it through WhatsApp instead using the button below. Your details are filled in for you.</FormMessage>)}
        {status === "error" && <FormMessage tone="error">{serverMessage}</FormMessage>}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonBase type="submit" variant="secondary" disabled={status === "loading"}>
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {status === "loading" ? "Sending..." : "Send enquiry"}
        </ButtonBase>
        <ButtonBase type="button" variant="primary" onClick={openWhatsApp}><MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat with us on WhatsApp</ButtonBase>
      </div>
    </form>
  );
}
