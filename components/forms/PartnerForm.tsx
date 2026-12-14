"use client";
import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { partnerSchema, specialties } from "@/lib/validation";
import { whatsappLink } from "@/lib/whatsapp";
import { Field, FormMessage, inputCls } from "./Field";
import { useEnquiry } from "./useEnquiry";
import { ButtonBase } from "@/components/ui/Button";

export function PartnerForm() {
  const [v, setV] = useState({ fullName: "", phone: "", email: "", specialty: "", area: "", experience: "", portfolio: "", message: "", website: "" });
  const { errors, status, serverMessage, validate, submit } = useEnquiry(partnerSchema, "partner");
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-error` : undefined });
  const wa = () => whatsappLink(`Hello G-Strategix, I would like to join your specialist partner network.\nName: ${v.fullName}\nSpecialty: ${v.specialty}\nArea: ${v.area}\nExperience: ${v.experience}\nWork samples: ${v.portfolio}\n${v.message}`);

  if (status === "success") return <FormMessage tone="success"><p className="font-semibold">Thank you. Your application has been sent.</p><p className="mt-1">We review applications as partner needs arise and will contact you if there is a fit.</p></FormMessage>;

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); submit(v); }} className="space-y-5">
      <div className="hidden" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Your name or company" error={err("fullName")}><input id="fullName" className={inputCls} value={v.fullName} onChange={set("fullName")} {...aria("fullName")} /></Field>
        <Field id="phone" label="Phone number" error={err("phone")}><input id="phone" type="tel" inputMode="tel" className={inputCls} value={v.phone} onChange={set("phone")} {...aria("phone")} /></Field>
        <Field id="email" label="Email" optional error={err("email")}><input id="email" type="email" className={inputCls} value={v.email} onChange={set("email")} {...aria("email")} /></Field>
        <Field id="specialty" label="Specialty" error={err("specialty")}>
          <select id="specialty" className={inputCls} value={v.specialty} onChange={set("specialty")} {...aria("specialty")}>
            <option value="">Choose a specialty</option>
            {specialties.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </Field>
        <Field id="area" label="Area you work in" error={err("area")}><input id="area" className={inputCls} value={v.area} onChange={set("area")} {...aria("area")} /></Field>
        <Field id="experience" label="Years in the field" optional error={err("experience")}><input id="experience" className={inputCls} value={v.experience} onChange={set("experience")} /></Field>
      </div>
      <Field id="portfolio" label="Link to past work" optional error={err("portfolio")}><input id="portfolio" className={inputCls} value={v.portfolio} onChange={set("portfolio")} /></Field>
      <Field id="message" label="Anything else we should know" optional error={err("message")}><textarea id="message" rows={4} className={inputCls} value={v.message} onChange={set("message")} /></Field>
      {status === "not_configured" && <FormMessage tone="info">Online delivery is not switched on yet, so this has not been sent. Use WhatsApp instead; your details are filled in.</FormMessage>}
      {status === "error" && <FormMessage tone="error">{serverMessage}</FormMessage>}
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonBase type="submit" variant="secondary" disabled={status === "loading"}>
          {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {status === "loading" ? "Sending..." : "Send application"}
        </ButtonBase>
        <ButtonBase type="button" variant="primary" onClick={() => { if (validate(v)) window.open(wa(), "_blank", "noopener,noreferrer"); }}>Apply via WhatsApp</ButtonBase>
      </div>
    </form>
  );
}
