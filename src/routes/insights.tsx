import { createFileRoute } from "@tanstack/react-router";
import { InsightsPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/insights")({
 component: InsightsPage,
 head: () => ({ meta: [{ title: "Insights | ZehanX Tech" }, { name: "description", content: "Notes on software architecture, data systems and applied AI from ZehanX Tech." }] })
});
