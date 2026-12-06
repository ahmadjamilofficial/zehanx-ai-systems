import { Reveal } from "./reveal";
import workAgents from "@/assets/work-agents.jpg";
import workLlm from "@/assets/work-llm.jpg";
import workEnterprise from "@/assets/work-enterprise.jpg";

const PROJECTS = [
  { img: workEnterprise, alt: "Data infrastructure and connected database workflow visualisation", tag: "DATA FOUNDATIONS", title: "Connected Data Environments", desc: "Database architecture, API integrations, data modelling and quality controls that create a dependable foundation for applications, analytics and AI-assisted workflows." },
  { img: workLlm, alt: "Operational dashboard and decision intelligence visualisation", tag: "OPERATIONAL INTELLIGENCE", title: "Decision & Analytics Workspaces", desc: "Operational dashboards, maps, timelines and analytical views that connect records and events to the context teams need for informed decisions." },
  { img: workAgents, alt: "Governed agentic workflow and human approval visualisation", tag: "AGENTIC SYSTEMS", title: "Governed Workflow Automation", desc: "AI-assisted workflows that retrieve approved context, prepare structured outputs, use permitted tools and hand decisions to people through traceable approval steps." },
];

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-20 px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="work-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          05 / Work
        </p>
        <h2 id="work-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl">
          SELECTED <span className="font-pixel text-[1.15em]">BUILDS</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <article className="group border border-line transition-colors hover:border-foreground/30">
              <div className="overflow-hidden">
                <img
                  src={project.img}
                  alt={project.alt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6">
                <p className="font-pixel text-xs tracking-widest text-accent">
                  {project.tag}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-wide md:text-xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.desc}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const INDUSTRIES = [
  { slug: "finance", name: "FINANCE & BANKING", note: "Operational portals, reconciliation workflows, reporting and risk analytics" },
  { slug: "healthcare", name: "HEALTHCARE", note: "Patient-facing websites, secure workflow tools and document automation" },
  { slug: "retail", name: "RETAIL & E-COMMERCE", note: "E-commerce websites, inventory systems, recommendations and pricing workflows" },
  { slug: "manufacturing", name: "MANUFACTURING", note: "Operations dashboards, production workflows and predictive maintenance" },
  { slug: "logistics", name: "LOGISTICS & SUPPLY CHAIN", note: "Dispatch systems, fleet dashboards, integrations and demand forecasting" },
  { name: "TELECOM", note: "Customer portals, provisioning workflows, analytics and churn prediction" },
  { name: "ENERGY & UTILITIES", note: "Asset monitoring, field-service systems and predictive maintenance" },
  { slug: "education", name: "EDUCATION", note: "Learning platforms, assessment workflows and content tools" },
];

export function Industries() {
  return (
    <section
      id="industries"
      className="scroll-mt-20 border-t border-line px-5 py-24 sm:px-6 md:px-10 md:py-32 lg:px-14"
      aria-labelledby="industries-heading"
    >
      <Reveal>
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          06 / Industries
        </p>
        <h2 id="industries-heading" className="mt-6 text-3xl font-medium uppercase tracking-wide md:text-5xl">
          WHERE SYSTEMS <span className="font-pixel text-[1.15em]">OPERATE</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {INDUSTRIES.map((industry, i) => (
          <Reveal key={industry.name} delay={i * 50} className="bg-background">
            <div className="group flex h-full flex-col p-6 transition-colors hover:bg-card md:p-8">
              <h3 className="text-sm font-semibold tracking-wider transition-colors group-hover:text-accent">
                {industry.slug ? <a href={`/industries/${industry.slug}`}>{industry.name}</a> : industry.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {industry.note}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <p className="mt-8 text-sm text-muted-foreground">
          Need a system shaped around a different operating environment? We scope each engagement around your domain —{" "}
          <a
            href="#contact"
            className="text-accent transition-colors hover:text-accent/80"
          >
            talk to us
          </a>
          .
        </p>
      </Reveal>
    </section>
  );
}
