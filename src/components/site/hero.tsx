import { ArrowUpRight } from "lucide-react";
import { CAL_URL, EMAIL } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[88svh] w-full items-center overflow-hidden bg-[#080909] px-5 pb-20 pt-32 text-white sm:px-8 md:px-12 lg:px-16"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 78% 45%, rgba(255,255,255,.055), transparent 42%), linear-gradient(180deg, #080909 0%, #0b0c0c 100%)",
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="mb-8 text-[10px] font-medium uppercase tracking-[0.24em] text-white/50">
          ZehanX Tech · Software and applied intelligence
        </p>
        <h1
          id="hero-heading"
          className="max-w-5xl text-5xl font-normal leading-[1.02] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.8rem]"
        >
          Software for
          <br />
          <span className="text-white/55">complex work.</span>
        </h1>
        <div className="mt-9 grid max-w-4xl grid-cols-1 gap-8 border-t border-white/15 pt-7 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base">
            We build dependable business software, data infrastructure and applied AI systems—designed around the way your organisation actually works.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CAL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white px-5 py-3 text-[11px] font-medium tracking-[0.12em] text-black transition-opacity hover:opacity-80"
            >
              BOOK A CALL <ArrowUpRight size={15} />
            </a>
            <a
              href="/work"
              className="inline-flex items-center gap-3 border border-white/25 px-5 py-3 text-[11px] font-medium tracking-[0.12em] text-white/80 transition-colors hover:border-white/60 hover:text-white"
            >
              VIEW OUR WORK <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <p className="mt-8 text-xs text-white/40">
          <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-white/75">{EMAIL}</a>
          <span className="mx-3 text-white/20">/</span>
          Remote · Pakistan and international
        </p>
      </div>
    </section>
  );
}
