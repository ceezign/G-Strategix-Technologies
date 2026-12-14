"use client";
import { useEffect, useRef, useState } from "react";
import type { ZodTypeAny } from "zod";

export type Status = "idle" | "loading" | "success" | "not_configured" | "error";

export function useEnquiry(schema: ZodTypeAny, kind: "contact" | "partner") {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  useEffect(() => { startedAt.current = Date.now(); }, []);

  /** Returns validated data, or null after setting field errors. */
  function validate(values: Record<string, unknown>, extra?: (v: Record<string, unknown>) => Record<string, string>) {
    const parsed = schema.safeParse({ ...values, kind, startedAt: startedAt.current });
    const e: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!e[key]) e[key] = issue.message;
      }
    }
    const more = extra ? extra(values) : {};
    for (const [k, m] of Object.entries(more)) if (!e[k]) e[k] = m;
    if (parsed.success && Object.keys(e).length === 0) { setErrors({}); return parsed.data as Record<string, unknown>; }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(first)?.focus();
    return null;
  }

  async function submit(values: Record<string, unknown>, extra?: (v: Record<string, unknown>) => Record<string, string>) {
    const data = validate(values, extra);
    if (!data) return false;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, kind, startedAt: startedAt.current }) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("success"); return true; }
      if (res.status === 503 && body.code === "not_configured") { setStatus("not_configured"); return false; }
      if (res.status === 400 && body.fieldErrors) { setErrors(body.fieldErrors); setStatus("idle"); return false; }
      setServerMessage(res.status === 429 ? "Too many attempts. Please wait a few minutes and try again, or use WhatsApp." : "Something went wrong sending your message.");
      setStatus("error");
    } catch {
      setServerMessage("We could not reach the server. Check your connection or use WhatsApp.");
      setStatus("error");
    }
    return false;
  }

  return { errors, status, serverMessage, validate, submit, setStatus };
}
