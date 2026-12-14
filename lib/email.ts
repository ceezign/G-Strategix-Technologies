import type { z } from "zod";
import type { enquirySchema } from "@/lib/validation";

type Enquiry = z.infer<typeof enquirySchema>;

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

const LABELS: Record<string, string> = {
  fullName: "Name",
  company: "Company",
  phone: "Phone",
  email: "Email",
  service: "Service required",
  preferred: "Preferred contact",
  specialty: "Specialty",
  area: "Area",
  experience: "Years in the field",
  portfolio: "Past work",
  message: "Message",
};
const ORDER = ["fullName", "company", "phone", "email", "service", "specialty", "area", "experience", "portfolio", "preferred", "message"];

/** Builds a branded notification email (HTML and plain text) for the site owner. */
export function buildEmail(data: Enquiry) {
  const isPartner = data.kind === "partner";
  const rec = data as unknown as Record<string, unknown>;
  const name = String(rec.fullName ?? "");
  const subject = isPartner
    ? `New partner application: ${rec.specialty} - ${name}`
    : `New website enquiry: ${rec.service} from ${name}`;

  const rows = ORDER.filter((k) => rec[k]).map((k) => ({ label: LABELS[k], key: k, value: String(rec[k]) }));
  const preferred = !isPartner ? String(rec.preferred ?? "") : "";

  const cell = (k: string, v: string) => {
    if (k === "phone") return `<a href="tel:${esc(v)}" style="color:#14284B">${esc(v)}</a>`;
    if (k === "email") return `<a href="mailto:${esc(v)}" style="color:#14284B">${esc(v)}</a>`;
    if (k === "message") return `<div style="white-space:pre-wrap">${esc(v)}</div>`;
    return esc(v);
  };

  const tableRows = rows
    .map((r) => `<tr><td style="padding:10px 14px;width:150px;background:#F4F7FA;font:600 13px Arial,sans-serif;color:#5B6678;border-bottom:1px solid #E2E8F0;vertical-align:top">${esc(r.label)}</td><td style="padding:10px 14px;font:14px/1.5 Arial,sans-serif;color:#172033;border-bottom:1px solid #E2E8F0">${cell(r.key, r.value)}</td></tr>`)
    .join("");

  const banner = preferred
    ? `<div style="margin:0 0 18px;padding:12px 14px;background:#E6F9FE;border-left:4px solid #00C2F2;font:600 14px Arial,sans-serif;color:#14284B">Preferred contact method: ${esc(preferred)}</div>`
    : "";

  const html = `<!doctype html><html><body style="margin:0;background:#EEF2F7;padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden">
<tr><td style="background:#0B1F3F;padding:22px 24px">
<div style="font:800 20px Arial,sans-serif;letter-spacing:3px;color:#ffffff">G-STRATEGIX</div>
<div style="font:600 10px Arial,sans-serif;letter-spacing:4px;color:#00C2F2;margin-top:4px">GREATNESS STRATEGIX TECH</div>
</td></tr>
<tr><td style="padding:24px">
<h1 style="margin:0 0 6px;font:700 20px Arial,sans-serif;color:#14284B">${isPartner ? "New partner application" : "New website enquiry"}</h1>
<p style="margin:0 0 18px;font:14px Arial,sans-serif;color:#5B6678">Received through the G-Strategix website. Reply to this email to respond${rec.email ? " directly to the sender" : ""}.</p>
${banner}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E2E8F0;border-radius:8px;border-collapse:separate">${tableRows}</table>
</td></tr>
<tr><td style="background:#F4F7FA;padding:14px 24px;font:12px Arial,sans-serif;color:#5B6678">Greatness Strategix Tech | Greatness, Engineered. | Lagos, Nigeria</td></tr>
</table></body></html>`;

  const text = [
    isPartner ? "NEW PARTNER APPLICATION" : "NEW WEBSITE ENQUIRY",
    "G-Strategix | Greatness Strategix Tech",
    "",
    ...rows.map((r) => `${r.label}: ${r.value}`),
    "",
    "Received through the G-Strategix website.",
  ].join("\n");

  return { subject, html, text };
}
