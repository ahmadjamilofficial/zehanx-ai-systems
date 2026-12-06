import { Reveal } from "./reveal";
import coreImg from "@/assets/about-core.jpg";

const MARQUEE_ITEMS = [
  "DECISION INTELLIGENCE",
  "DATA FOUNDATIONS",
  "DATABASE ENGINEERING",
  "SITE & ASSET AWARENESS",
  "HUMAN-INSIGHT ANALYSIS",
  "AGENTIC WORKFLOWS",
  "DATA PIPELINES",
  "DASHBOARDS & MAPS",
  "DATA REPRESENTATION",
  "COMMERCIAL SOFTWARE",
  "WEB & MOBILE APPS",
  "SYSTEM INTEGRATION",
];

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-pixel text-sm text-muted-foreground">
              {item}
            </span>
            <span className="text-accent">*</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const CAPABILITIES = [
  "Operational intelligence and decision workspaces",
  "Authorised site, facility and asset awareness",
  "Human-submitted report analysis with provenance",
  "Data foundations, databases and integrations",
  "Governed agents with human approval",
  "Pipelines, dashboards, maps and analytics",
  "Commercial websites, portals and applications",
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
              01 / What we do
            </p>
            <h2
              id="about-heading"
              className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl"
              style={{ lineHeight: 1.02 }}
            >
              OPERATIONAL INTELLIGENCE, DATA SYSTEMS AND SOFTWARE
              BUILT AROUND REAL-WORLD WORKFLOWS
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
              <p>
                ZehanX Tech engineers connected systems for organisations that need a clearer operational picture: decision intelligence, data foundations, authorised site surveillance and asset awareness, and human-intelligence analyst workspaces.
              </p>
              <p>
                We connect databases, APIs, field telemetry, reports and business tools into dependable workflows, dashboards and applications shaped around the way teams operate.
              </p>
              <p>
                Our work also spans governed agentic systems, data pipelines, interactive maps and analytics, plus commercial software, websites, portals and mobile applications.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-10 flex flex-wrap gap-3">
              {CAPABILITIES.map((point) => (
                <span
                  key={point}
                  className="border border-line px-4 py-3 font-pixel text-xs text-foreground/80"
                >
                  {point}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={150}>
          <img
            src={coreImg}
            alt="Abstract visualization of ZehanX Tech's ML data infrastructure and model development platform"
            loading="lazy"
            width={1200}
            height={1504}
            className="w-full border border-line object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
