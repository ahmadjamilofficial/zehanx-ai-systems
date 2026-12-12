import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { Reveal } from "./reveal";
import { Logo } from "./navbar";
import { CAL_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL_URL, PHONE_SMS_URL, WHATSAPP_URL, X_URL } from "@/lib/site";

function QuickMessageForm() {
  const [details, setDetails] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const update = (key: keyof typeof details, value: string) =>
    setDetails((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/project-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "contact", ...details, consent: true }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your message could not be sent. Please try again.");
      setSubmitted(true);
      setDetails({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div id="send-message" className="mt-16 border border-line bg-card/30 p-5 sm:p-8 md:mt-20 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">07 / Direct message</p>
          <h3 className="mt-5 text-3xl font-medium uppercase tracking-wide md:text-4xl" style={{ lineHeight: 1.02 }}>
            HAVE A QUESTION?
            <br />
            <span className="font-pixel text-[1.08em] font-normal">SEND IT DIRECTLY.</span>
          </h3>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Not ready for a full project brief? Send us a short message. Tell us what you have in mind and the ZehanX team will reply by email.
          </p>
          <p className="mt-6 font-pixel text-[10px] tracking-widest text-muted-foreground">DIRECT TO {EMAIL.toUpperCase()}</p>
        </div>

        <div>
          {submitted ? (
            <div role="status" className="flex min-h-64 flex-col justify-center border border-accent/40 bg-accent/5 p-6">
              <CheckCircle2 size={28} className="text-accent" />
              <p className="mt-5 font-pixel text-xs tracking-widest text-accent">MESSAGE RECEIVED</p>
              <h4 className="mt-3 text-2xl font-medium uppercase">Thank you for reaching out.</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Your message has been sent to our team. We'll get back to you by email as soon as possible.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-6 w-fit text-xs underline underline-offset-4 transition-colors hover:text-foreground">SEND ANOTHER MESSAGE</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs text-muted-foreground">Your name *</span>
                  <input required minLength={2} maxLength={100} autoComplete="name" value={details.name} onChange={(event) => update("name", event.target.value)} placeholder="Full name" className="w-full border border-line bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground/50" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs text-muted-foreground">Email address *</span>
                  <input required type="email" maxLength={200} autoComplete="email" value={details.email} onChange={(event) => update("email", event.target.value)} placeholder="you@company.com" className="w-full border border-line bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground/50" />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-xs text-muted-foreground">Subject *</span>
                <input required minLength={3} maxLength={120} value={details.subject} onChange={(event) => update("subject", event.target.value)} placeholder="What would you like to discuss?" className="w-full border border-line bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground/50" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-muted-foreground">Your message *</span>
                <textarea required minLength={10} maxLength={3000} rows={6} value={details.message} onChange={(event) => update("message", event.target.value)} placeholder="Write a little about your question, idea or challenge…" className="w-full resize-y border border-line bg-background px-4 py-3 text-sm leading-6 text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground/50" />
                <span className="mt-2 block text-right text-[11px] text-muted-foreground">{details.message.length}/3000</span>
              </label>
              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={details.website} onChange={(event) => update("website", event.target.value)} /></label>
              </div>
              {error && <p role="alert" className="border border-red-500/30 bg-red-500/5 p-3 text-xs leading-5 text-red-300">{error}</p>}
              <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[11px] leading-relaxed text-muted-foreground">By sending this message, you agree that we may use your details to respond. See our <a href="/privacy" className="text-foreground underline underline-offset-2">Privacy Policy</a>.</p>
                <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-3 bg-primary px-6 py-4 text-xs font-semibold tracking-widest text-primary-foreground transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50">
                  {busy ? "SENDING…" : "SEND MESSAGE"} <Send size={15} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="contact-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">06 / Talk</p>
        <h2 id="contact-heading" className="mt-6 text-4xl font-medium uppercase tracking-wide md:text-6xl xl:text-7xl" style={{ lineHeight: 0.95 }}>
          LET’S BUILD{" "}
          <span className="font-pixel text-[1.1em] font-normal">YOUR NEXT</span>{" "}
          PRODUCT
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Tell us what you want to build. We scope the work, agree on milestones and provide a clear fixed-price proposal before development begins.
        </p>
      </Reveal>
      <Reveal delay={140}>
        <a href="/plan-project" className="mt-8 inline-flex items-center gap-3 bg-primary px-6 py-3 text-xs font-semibold tracking-widest text-primary-foreground transition-opacity hover:opacity-85">PLAN YOUR PROJECT <ArrowUpRight size={15} /></a>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Reveal delay={80}>
          <a href={`mailto:${EMAIL}`} className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-foreground/30 md:p-8">
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">Email</p>
            <span className="mt-6 break-all text-lg font-medium md:text-xl">{EMAIL}</span>
            <span className="mt-auto pt-6 text-xs text-muted-foreground transition-colors group-hover:text-foreground">Write to us anytime</span>
          </a>
        </Reveal>
        <Reveal delay={140}>
          <div className="flex h-full flex-col border border-line p-6 md:p-8">
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">Call · SMS · WhatsApp</p>
            <span className="mt-6 text-lg font-medium md:text-xl">{PHONE_DISPLAY}</span>
            <span className="mt-auto pt-6 text-xs text-muted-foreground">Reach us by phone or message</span>
            <span className="mt-3 flex flex-wrap gap-4 text-xs">
              <a href={PHONE_TEL_URL} className="underline underline-offset-4">Call</a>
              <a href={PHONE_SMS_URL} className="underline underline-offset-4">SMS</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4">WhatsApp</a>
            </span>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <a href={X_URL} target="_blank" rel="noreferrer" className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-foreground/30 md:p-8">
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">X (Twitter)</p>
            <span className="mt-6 text-lg font-medium md:text-xl">@ZehanxTech</span>
            <span className="mt-auto pt-6 text-xs text-muted-foreground transition-colors group-hover:text-foreground">Follow for updates</span>
          </a>
        </Reveal>
        <Reveal delay={200}>
          <a href={CAL_URL} target="_blank" rel="noreferrer" className="group flex h-full flex-col border border-primary bg-primary p-6 text-primary-foreground transition-opacity hover:opacity-90 md:p-8">
            <p className="font-pixel text-xs uppercase tracking-widest opacity-80">Fastest</p>
            <span className="mt-6 flex items-center gap-3 text-lg font-semibold md:text-xl">BOOK A CALL <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
            <span className="mt-auto pt-6 text-xs opacity-80">cal.com/zehanx-technologies-official</span>
          </a>
        </Reveal>
      </div>
      <Reveal delay={220}><QuickMessageForm /></Reveal>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const groups = [
    { title: "SYSTEMS", links: [["Meridian","/services/meridian"],["Atlas","/services/atlas"],["Sentinel","/services/sentinel"],["Signal","/services/signal"],["Axiom","/services/axiom"],["Relay","/services/relay"],["Prism","/services/prism"],["Forge","/services/forge"]] },
    { title: "CAPABILITIES", links: [["Decision intelligence","/services/meridian"],["Data foundations & databases","/services/atlas"],["Site & asset awareness","/services/sentinel"],["Human-insight analysis","/services/signal"],["Agentic workflows","/services/axiom"],["Pipelines & integrations","/services/relay"],["Dashboards & analytics","/services/prism"],["Custom software","/services/forge"]] },
    { title: "COMPANY", links: [["About ZehanX","/about"],["Our approach","/approach"],["Industries","/industries"],["Platforms","/platforms"],["Work","/work"],["Insights","/insights"],["Plan a project","/plan-project"],["Request a demo","/request-demo"]] },
    { title: "CONNECT", links: [["Contact","/contact"],["Book a meeting",CAL_URL],["Email us","mailto:" + EMAIL],["WhatsApp",WHATSAPP_URL],["X / Twitter",X_URL],["Privacy","/privacy"],["Security","/security"],["Terms","/terms"]] },
  ];
  return (
    <footer className="border-t border-line bg-background px-5 pb-8 pt-16 sm:px-6 md:px-10 md:pt-20 lg:px-14">
      <div className="grid grid-cols-1 gap-12 border-b border-line pb-14 lg:grid-cols-[1.4fr_2.6fr] lg:gap-16">
        <div>
          <a href="/" aria-label="ZehanX Tech home" className="inline-flex items-center gap-3 text-foreground transition-opacity hover:opacity-70">
            <Logo size={34} />
            <span className="font-pixel text-sm tracking-widest">ZEHANX TECH</span>
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Operational intelligence, data infrastructure and commercial software engineered for organisations working with complex systems and information.
          </p>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-muted-foreground">
            Authorised site and asset awareness. Human-submitted insight workflows. Governed automation with human review.
          </p>
          <a href="/plan-project" className="mt-8 inline-flex items-center gap-3 border border-accent bg-accent px-5 py-3 text-xs font-semibold tracking-widest text-accent-foreground transition-opacity hover:opacity-85">
            PLAN YOUR PROJECT <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 sm:gap-x-7">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-pixel text-xs tracking-widest text-foreground">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="break-words text-xs leading-relaxed text-muted-foreground transition-colors hover:text-foreground">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 pt-7 text-xs text-muted-foreground sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>© {year} ZehanX Tech. All rights reserved.</span>
          <span>Engineering from complex data to operational clarity.</span>
        </div>
        <a href={"mailto:" + EMAIL} className="break-all transition-colors hover:text-foreground">{EMAIL}</a>
      </div>
    </footer>
  );
}
