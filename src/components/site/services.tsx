import { Reveal } from "./reveal";

const SERVICES = [
  { num: "01", slug: "meridian", title: "DECISION INTELLIGENCE", desc: "Operational workspaces that connect fragmented information to decisions teams need to make.", bullets: ["Unified operational picture and event views", "Maps, timelines and relationship views", "Decision logs, exceptions and human review"] },
  { num: "02", slug: "atlas", title: "DATA FOUNDATIONS & DATABASES", desc: "Connected data infrastructure for databases, documents, APIs and business systems.", bullets: ["Database architecture and integrations", "Data modelling, validation and lineage", "Governed access and reliable foundations"] },
  { num: "03", slug: "sentinel", title: "AUTHORISED SITE SURVEILLANCE & ASSET AWARENESS", desc: "Transparent monitoring for approved facilities, equipment and operational environments.", bullets: ["Facility and asset telemetry", "Equipment health and environmental events", "Purpose limitation, retention and audit controls"] },
  { num: "04", slug: "signal", title: "HUMAN-INTELLIGENCE ANALYSIS WORKSPACES", desc: "Analyst tools for organising authorised reports, interview notes and human-submitted observations.", bullets: ["Structured report intake and provenance", "Evidence references and analyst annotations", "Review history and purpose-based access"] },
  { num: "05", slug: "axiom", title: "GOVERNED AGENTIC SYSTEMS", desc: "AI agents connected to approved tools, repeatable processes and human approval gates.", bullets: ["Agent and tool orchestration", "Evaluations, execution traces and versioning", "Human checkpoints and rollback paths"] },
  { num: "06", slug: "relay", title: "DATA PIPELINES & INTEGRATION", desc: "Reliable ETL, ELT and API workflows connecting the systems an organisation already uses.", bullets: ["Batch and event-driven pipelines", "Transformations, retries and validation", "Monitoring, documentation and handover"] },
  { num: "07", slug: "prism", title: "DASHBOARDS & DATA REPRESENTATION", desc: "Clear analytical views that make complex datasets usable for operators and decision-makers.", bullets: ["Dashboards, maps, charts and timelines", "KPI definitions and drill-down reporting", "Responsive analyst and executive workspaces"] },
  { num: "08", slug: "forge", title: "COMMERCIAL SOFTWARE & APPLICATIONS", desc: "Purpose-built software, websites, portals and digital products shaped around your business.", bullets: ["Web and mobile applications", "Customer portals, internal tools and e-commerce", "Databases, APIs, deployment and support"] },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="services-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          02 / Services
        </p>
        <h2 id="services-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl">
          WHAT WE <span className="font-pixel text-[1.15em]">BUILD</span>
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          From operational intelligence and authorised site awareness to data infrastructure, agentic workflows and commercial software, we design, engineer and deploy complete systems.
        </p>
      </Reveal>
      <div className="mt-12">
        {SERVICES.map((service, i) => (
          <Reveal key={service.num} delay={i * 60}>
            <div className="group grid grid-cols-1 gap-3 border-t border-line py-8 transition-colors hover:bg-card md:grid-cols-[100px_1fr_1.2fr] md:items-baseline md:gap-8 md:px-4">
              <span className="font-pixel text-sm text-muted-foreground transition-colors group-hover:text-accent">
                {service.num}
              </span>
              <h3 className="text-xl font-semibold tracking-wide md:text-2xl"><a href={`/services/${service.slug}`} className="transition-colors hover:text-accent">{service.title}</a></h3>
              <div>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
                  {service.bullets.map((item) => <li key={item}>— {item}</li>)}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-line" />
      </div>
    </section>
  );
}


const PRODUCTS = [
  { slug: "meridian", code: "01", name: "MERIDIAN", category: "Decision intelligence", description: "A unified operational picture for decisions, events, exceptions and coordinated response." },
  { slug: "atlas", code: "02", name: "ATLAS", category: "Data foundations", description: "Databases, integrations, data modelling, lineage and governed access in one foundation." },
  { slug: "sentinel", code: "03", name: "SENTINEL", category: "Site & asset awareness", description: "Authorised facility, equipment and environmental monitoring with clear audit controls." },
  { slug: "signal", code: "04", name: "SIGNAL", category: "Human insight", description: "An analyst workspace for authorised reports, source provenance and human review." },
  { slug: "axiom", code: "05", name: "AXIOM", category: "Agentic systems", description: "Governed agents that use approved tools, traceable workflows and human checkpoints." },
  { slug: "relay", code: "06", name: "RELAY", category: "Data pipelines", description: "ETL, ELT and API pipelines that keep information moving reliably between systems." },
  { slug: "prism", code: "07", name: "PRISM", category: "Data representation", description: "Dashboards, maps, charts and analytical views that make complex information legible." },
  { slug: "forge", code: "08", name: "FORGE", category: "Commercial software", description: "Custom websites, portals, e-commerce, mobile apps and database-backed applications." },
];

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 border-y border-line px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14" aria-labelledby="products-heading">
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">03 / Product systems</p>
        <h2 id="products-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl">
          THE ZEHANX <span className="font-pixel text-[1.15em]">SYSTEMS</span>
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Eight connected product directions, designed to work independently or as parts of a larger operational environment.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 xl:grid-cols-4">
        {PRODUCTS.map((product, i) => (
          <Reveal key={product.slug} delay={i * 45} className="bg-background">
            <a href={`/services/${product.slug}`} className="group flex h-full min-h-[230px] flex-col p-6 transition-colors hover:bg-card md:p-7">
              <div className="flex items-center justify-between">
                <span className="font-pixel text-xs text-muted-foreground">{product.code} / 08</span>
                <span className="text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-wider">{product.name}</h3>
              <p className="mt-2 font-pixel text-[10px] uppercase tracking-widest text-accent">{product.category}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              <span className="mt-auto pt-6 text-xs tracking-widest text-foreground/80">EXPLORE SYSTEM <span aria-hidden="true">→</span></span>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <a href="/platforms" className="inline-flex border border-line px-5 py-3 text-xs tracking-widest transition-colors hover:border-accent hover:text-accent">VIEW ALL SYSTEMS <span className="ml-3">↗</span></a>
      </div>
    </section>
  );
}

const STEPS = [
  {
    num: "01",
    title: "DISCOVER",
    desc: "We map your goals, users, current process, data and constraints before proposing a solution.",
  },
  {
    num: "02",
    title: "ARCHITECT",
    desc: "We design the product architecture, user experience, integrations, milestones and deployment path.",
  },
  {
    num: "03",
    title: "BUILD & TRAIN",
    desc: "We build in agreed milestones, with one accountable lead and async recorded progress updates.",
  },
  {
    num: "04",
    title: "DEPLOY & SCALE",
    desc: "We deploy, document and hand over the system. Quotes are fixed after scoping; payment follows an agreed deposit and milestones.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-line px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="process-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          03 / Process
        </p>
        <h2 id="process-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl">
          HOW IT <span className="font-pixel text-[1.15em]">SHIPS</span>
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          One disciplined path for every engagement, from a focused proof of
          concept to a company-wide intelligence platform. You see working
          software at every stage — not slideware.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <Reveal key={step.num} delay={i * 80} className="bg-background">
            <div className="flex h-full flex-col p-6 transition-colors hover:bg-card md:p-8">
              <span className="font-pixel text-3xl text-accent">{step.num}</span>
              <h3 className="mt-6 text-lg font-semibold tracking-wide">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
