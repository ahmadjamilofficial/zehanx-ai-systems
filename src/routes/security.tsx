import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/security")({
  head: () => seoHead({ title: "Security & Data Handling | ZehanX Tech", description: "Learn about information handling and security considerations for enquiries submitted to ZehanX Tech.", path: "/security" }),
  component: Security
});

function Security(){return <main className="mx-auto min-h-screen max-w-3xl px-6 py-28 text-foreground"><a href="/" className="text-sm text-muted-foreground underline">← Home</a><p className="mt-10 font-pixel text-xs tracking-widest text-accent">TRUST / SECURITY</p><h1 className="mt-4 text-4xl font-semibold">Security &amp; Data Handling</h1><p className="mt-5 text-sm leading-relaxed text-muted-foreground">This page describes the website enquiry flow at a high level. It is not a certification or a claim of independent security assessment.</p><h2 className="mt-10 text-xl font-semibold">Idea Studio</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">AI requests are sent server-side to the configured Rewind API. The Rewind key is read from the server environment and is not exposed to browsers. Submitted leads are stored only when the database integration is configured.</p><p className="mt-10 text-xs text-muted-foreground">TODO: security review, subprocessors, backups, access controls, incident contact and retention policy.</p></main>}
