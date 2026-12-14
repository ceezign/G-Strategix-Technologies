import { ButtonLink } from "@/components/ui/Button";
import { divisions } from "@/data/services";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-navy-950 text-white"><div className="container-page py-24">
      <p className="text-sm font-semibold tracking-widest text-cyan">ERROR 404</p>
      <h1 className="mt-3 text-4xl font-extrabold">This page could not be found.</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-300">The link may be old or mistyped. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/">Back to home</ButtonLink><ButtonLink href="/contact" variant="darkOutline">Contact us</ButtonLink></div>
      <ul className="mt-8 flex flex-wrap gap-4 text-slate-300">{divisions.map((d) => (<li key={d.slug}><Link className="underline underline-offset-4 hover:text-white" href={`/services/${d.slug}`}>{d.code}</Link></li>))}</ul>
    </div></section>
  );
}
