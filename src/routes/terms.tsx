import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/terms")({
  head: () => seoHead({ title: "Terms of Use | ZehanX Tech", description: "Review the website terms and conditions governing use of the ZehanX Tech website and its enquiry tools.", path: "/terms" }),
  component: Terms
});

function Terms(){return <main className="mx-auto min-h-screen max-w-3xl px-6 py-28 text-foreground"><a href="/" className="text-sm text-muted-foreground underline">← Home</a><p className="mt-10 font-pixel text-xs tracking-widest text-accent">LEGAL / TERMS</p><h1 className="mt-4 text-4xl font-semibold">Terms of Use</h1><p className="mt-5 text-sm leading-relaxed text-muted-foreground">Draft for owner and legal review. Website content is general information and is not a binding offer or a guarantee of feasibility, price, timeline or results.</p><h2 className="mt-10 text-xl font-semibold">Project proposals</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">A project begins only after the parties agree in writing on scope, deliverables, fees, milestones, responsibilities, intellectual-property treatment and acceptance criteria.</p><p className="mt-10 text-xs text-muted-foreground">TODO: legal review and confirmation of governing law, entity details, payment, cancellation, warranty and liability clauses.</p></main>}
