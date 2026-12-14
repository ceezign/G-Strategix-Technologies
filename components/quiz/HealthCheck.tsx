"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { quizQuestions, answerOptions, categoryTips, type Category } from "@/data/quiz";
import { ButtonBase, ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

const bands = (pct: number) =>
  pct <= 40 ? { label: "High risk", color: "#DC2626" } : pct <= 70 ? { label: "Needs attention", color: "#D97706" } : { label: "Strong", color: "#16A34A" };

export function HealthCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const total = quizQuestions.length;
  const done = step >= total;

  const result = useMemo(() => {
    if (!done) return null;
    const score = answers.reduce((a, b) => a + b, 0);
    const pct = Math.round((score / (total * 2)) * 100);
    const cats: Record<string, { got: number; max: number }> = {};
    quizQuestions.forEach((q, i) => {
      cats[q.category] ??= { got: 0, max: 0 };
      cats[q.category].got += answers[i] ?? 0;
      cats[q.category].max += 2;
    });
    const weak = Object.entries(cats).filter(([, v]) => v.got / v.max < 0.75).map(([k]) => k as Category);
    return { pct, cats, weak };
  }, [done, answers, total]);

  function choose(value: number) {
    setAnswers((a) => { const n = [...a]; n[step] = value; return n; });
    setStep((s) => s + 1);
  }
  function back() { setStep((s) => Math.max(0, s - 1)); }
  function reset() { setAnswers([]); setStep(0); }

  if (!done) {
    const q = quizQuestions[step];
    return (
      <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
        <div className="mb-6" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} aria-label="Quiz progress">
          <div className="mb-2 flex justify-between text-xs font-semibold text-muted"><span>Question {step + 1} of {total}</span><span>{q.category}</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-cyan transition-all" style={{ width: `${(step / total) * 100}%` }} /></div>
        </div>
        <h2 className="text-xl font-bold text-navy-900 sm:text-2xl" id="q-text">{q.text}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3" role="group" aria-labelledby="q-text">
          {answerOptions.map((o) => (
            <button key={o.label} type="button" onClick={() => choose(o.value)} className={`min-h-[56px] rounded-xl border-2 px-4 py-3 text-lg font-semibold transition hover:border-cyan hover:bg-surface ${answers[step] === o.value ? "border-cyan bg-surface" : "border-line"} text-navy-900`}>{o.label}</button>
          ))}
        </div>
        {step > 0 && <button type="button" onClick={back} className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-muted hover:text-navy-900"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back</button>}
      </div>
    );
  }

  const { pct, cats, weak } = result!;
  const band = bands(pct);
  const circ = 2 * Math.PI * 54;
  const message = `Hello G-Strategix, I took the Tech Health Check and scored ${pct}% (${band.label}).${weak.length ? ` Weak areas: ${weak.join(", ")}.` : ""} I would like help.`;
  const divisionsToShow = Array.from(new Set(weak.map((w) => categoryTips[w].division)));

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-line bg-white p-8 shadow-card sm:flex-row">
        <div className="relative h-36 w-36 shrink-0" role="img" aria-label={`Score ${pct} percent: ${band.label}`}>
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#E2E8F0" strokeWidth="10" />
            <circle cx="60" cy="60" r="54" fill="none" stroke={band.color} strokeWidth="10" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-extrabold text-navy-900">{pct}%</span></div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: band.color }}>{band.label}</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">Your indicative score</h2>
          <p className="mt-2 text-muted">This is a quick self-check, not a technical audit. It shows where to look first. Your answers are not stored.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(cats).map(([name, v]) => {
          const p = Math.round((v.got / v.max) * 100);
          return (
            <div key={name} className="rounded-xl border border-line bg-white p-5">
              <div className="flex justify-between font-semibold text-navy-900"><span>{name}</span><span>{p}%</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full" style={{ width: `${p}%`, background: bands(p).color }} /></div>
              {p < 75 && <p className="mt-3 text-sm text-muted">{categoryTips[name as Category].tip}</p>}
            </div>
          );
        })}
      </div>

      {divisionsToShow.length > 0 && (<p className="rounded-xl bg-surface p-5 text-navy-900"><span className="font-semibold">Where we could help: </span>{divisionsToShow.join(", ")}.</p>)}

      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={whatsappLink(message)} external>Send my results to G-Strategix on WhatsApp</ButtonLink>
        <ButtonBase type="button" variant="ghost" onClick={reset}><RotateCcw className="h-4 w-4" aria-hidden="true" /> Retake the check</ButtonBase>
      </div>
    </div>
  );
}
