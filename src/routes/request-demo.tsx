import { createFileRoute } from "@tanstack/react-router";
import { DemoRequestPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/request-demo")({
  component: DemoRequestPage,
  head: () => seoHead({ title: "Request an AI, Data or Software Demo | ZehanX Tech", description: "Request a focused demonstration of ZehanX Tech platforms, data systems, governed agentic workflows, analytics and commercial software.", path: "/request-demo" })
});
