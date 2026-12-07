import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";
import { Logo } from "./navbar";
import { CAL_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL_URL, PHONE_SMS_URL, WHATSAPP_DISPLAY, WHATSAPP_URL, X_URL } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-line px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="contact-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          06 / Talk
        </p>
        <h2
          id="contact-heading"
          className="mt-6 text-4xl font-medium uppercase tracking-wide md:text-6xl xl:text-7xl"
          style={{ lineHeight: 0.95 }}
        >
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
          <a
            href={`mailto:${EMAIL}`}
            className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-foreground/30 md:p-8"
          >
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </p>
            <span className="mt-6 break-all text-lg font-medium md:text-xl">
              {EMAIL}
            </span>
            <span className="mt-auto pt-6 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
              Write to us anytime
            </span>
          </a>
        </Reveal>
        <Reveal delay={140}>
          <div className="flex h-full flex-col border border-line p-6 md:p-8">
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">
              Call · SMS · WhatsApp
            </p>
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
          <a
            href={X_URL}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-foreground/30 md:p-8"
          >
            <p className="font-pixel text-xs uppercase tracking-widest text-muted-foreground">
              X (Twitter)
            </p>
            <span className="mt-6 text-lg font-medium md:text-xl">
              @ZehanxTech
            </span>
            <span className="mt-auto pt-6 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
              Follow for updates
            </span>
          </a>
        </Reveal>
        <Reveal delay={200}>
          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col border border-primary bg-primary p-6 text-primary-foreground transition-opacity hover:opacity-90 md:p-8"
          >
            <p className="font-pixel text-xs uppercase tracking-widest opacity-80">
              Fastest
            </p>
            <span className="mt-6 flex items-center gap-3 text-lg font-semibold md:text-xl">
              BOOK A CALL
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>
            <span className="mt-auto pt-6 text-xs opacity-80">
              cal.com/zehanx-technologies-official
            </span>
          </a>
        </Reveal>
      </div>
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
                  <li key={label}>
                    <a href={href} className="break-words text-xs leading-relaxed text-muted-foreground transition-colors hover:text-foreground">{label}</a>
                  </li>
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
