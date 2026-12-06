import { createFileRoute } from "@tanstack/react-router";
import { WorkPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/work")({
 component: WorkPage,
 head: () => seoHead({ title: "Software, Data & AI Capabilities | ZehanX Tech", description: "Explore ZehanX Tech capabilities across custom software, web applications, machine learning, data engineering, automation and operational dashboards.", path: "/work" })
});
