import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => seoHead({ title: "Industries We Support | ZehanX Tech", description: "Industry-focused software, AI solutions, data platforms and operational applications designed around real business workflows.", path: "/industries" })
});
