import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/pricing")({
 component: PricingPage,
 head: () => seoHead({ title: "Custom Software & AI Development Pricing | ZehanX Tech", description: "Explore indicative project pricing for custom websites, software applications, AI systems, data engineering and automation from ZehanX Tech.", path: "/pricing" })
});
