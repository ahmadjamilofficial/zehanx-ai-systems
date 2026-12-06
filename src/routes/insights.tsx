import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/insights")({
 component: InsightsPage,
 head: () => seoHead({ title: "Insights on AI, Data & Software | ZehanX Tech", description: "Practical notes and perspectives on applied AI, software architecture, data engineering, automation and digital product development.", path: "/insights" })
});
