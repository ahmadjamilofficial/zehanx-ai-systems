import { useState } from "react";
import { ArrowUpRight, Check, FileText, Workflow } from "lucide-react";
import { Reveal } from "./reveal";

const SAMPLE_FIELDS = [
  { label: "Supplier", value: "Northstar Office Supplies" },
  { label: "Invoice reference", value: "NS-2026-0418" },
  { label: "Invoice date", value: "18 Apr 2026" },
  { label: "Total", value: "PKR 184,500" },
];

const PILOT_DELIVERABLES = [
  "One clearly defined business workflow",
  "A working, reviewable prototype",
  "One agreed data source or integration",
  "A short evaluation, handover and next-step plan",
];

export function Pilot() {
  const [showRecord, setShowRecord] = useState(false);

  return (
    <section
      id="pilot"
      className="scroll-mt-20 border-y border-line px-5 py-20 sm:px-6 md:px-10 md:py-28 lg:px-14"
      aria-labelledby="pilot-heading"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
              A practical way to start / 01
            </p>
            <h2 id="pilot-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl" style={{ lineHeight: 1.02 }}>
              START SMALL.
              <br />
              <span className="font-pixel text-[1.12em]">PROVE VALUE.</span>
              <br />
              SCALE WITH CONFIDENCE.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
              You do not need to commission a full platform to solve one frustrating workflow. ZehanX works with growing businesses and larger teams to identify a useful first problem, build a focused solution and measure whether it deserves to scale.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 border border-line bg-card p-6 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-pixel text-xs tracking-widest text-muted-foreground">THE ENTRY OFFER</p>
                  <h3 className="mt-3 text-2xl font-semibold">2-week workflow pilot</h3>
                </div>
                <span className="border border-line px-3 py-2 font-pixel text-xs">FIXED SCOPE</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A paid, time-boxed engagement focused on one workflow. Scope, acceptance criteria, delivery dates and a fixed fee are agreed in writing before kickoff.
              </p>
              <ul className="mt-6 space-y-3">
                {PILOT_DELIVERABLES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="/plan-project" className="mt-7 inline-flex items-center gap-3 bg-primary px-5 py-3 text-xs font-semibold tracking-widest text-primary-foreground transition-opacity hover:opacity-85">
                SCOPE YOUR PILOT <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="border border-line bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <Workflow size={17} />
                <span className="font-pixel text-xs tracking-widest">WORKFLOW PREVIEW / DOC-01</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Illustrative sample</span>
            </div>
            <div className="p-5 md:p-7">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Example: invoice intake. A document arrives, key fields are organised and a person reviews the result before it enters the business system.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={!showRecord}
                  onClick={() => setShowRecord(false)}
                  className={`border px-4 py-3 text-left text-xs font-semibold transition-colors ${!showRecord ? "border-foreground bg-foreground text-background" : "border-line text-muted-foreground hover:text-foreground"}`}
                >
                  <FileText size={16} className="mb-2" />
                  01 / DOCUMENT
                </button>
                <button
                  type="button"
                  aria-pressed={showRecord}
                  onClick={() => setShowRecord(true)}
                  className={`border px-4 py-3 text-left text-xs font-semibold transition-colors ${showRecord ? "border-foreground bg-foreground text-background" : "border-line text-muted-foreground hover:text-foreground"}`}
                >
                  <Check size={16} className="mb-2" />
                  02 / STRUCTURED RECORD
                </button>
              </div>

              {!showRecord ? (
                <div className="mt-5 border border-dashed border-line bg-background p-6 md:p-8">
                  <div className="mx-auto max-w-xs border border-line bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-line pb-4">
                      <span className="font-pixel text-xs tracking-widest">SAMPLE INVOICE</span>
                      <FileText size={18} />
                    </div>
                    <p className="mt-5 text-lg font-semibold">NORTHSTAR</p>
                    <p className="mt-1 text-xs text-muted-foreground">Office Supplies</p>
                    <div className="my-5 space-y-2 text-xs text-muted-foreground">
                      <div className="flex justify-between"><span>Reference</span><span>NS-2026-0418</span></div>
                      <div className="flex justify-between"><span>Date</span><span>18 Apr 2026</span></div>
                    </div>
                    <div className="border-t border-line pt-4">
                      <div className="flex justify-between text-sm font-semibold"><span>Total due</span><span>PKR 184,500</span></div>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-xs text-muted-foreground">Sample document • fictional supplier and values</p>
                </div>
              ) : (
                <div className="mt-5 border border-line bg-background p-5 md:p-6" aria-live="polite">
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <div>
                      <p className="font-pixel text-xs tracking-widest text-muted-foreground">EXTRACTED FIELDS</p>
                      <p className="mt-1 text-sm font-semibold">Review before approval</p>
                    </div>
                    <span className="border border-line px-2 py-1 text-[10px] uppercase tracking-wider">Human check</span>
                  </div>
                  <dl className="mt-2">
                    {SAMPLE_FIELDS.map((field) => (
                      <div key={field.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-line py-3 text-xs">
                        <dt className="text-muted-foreground">{field.label}</dt>
                        <dd className="text-right font-medium">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                    <Check size={14} />
                    Structured for review — not automatically approved
                  </div>
                </div>
              )}
              <p className="mt-5 border-t border-line pt-4 text-[11px] leading-relaxed text-muted-foreground">
                This is a front-end concept preview using fictional sample data, not a live AI model or a claim of completed client deployment. A pilot is built and evaluated against your actual workflow and approved data.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
