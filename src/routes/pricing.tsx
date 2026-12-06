import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/pricing")({
 component: PricingPage,
 head: () => ({ meta: [{ title: "Pricing | ZehanX Tech" }, { name: "description", content: "Indicative starting ranges for ZehanX Tech commercial software and custom systems." }] })
});
