import { createFileRoute } from "@tanstack/react-router";
import { PlatformsPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/platforms")({
  component: PlatformsPage,
  head: () => seoHead({ title: "AI & Data Platforms | ZehanX Tech", description: "Explore ZehanX Tech platforms for decision intelligence, data foundations, authorised site and asset awareness, governed agents, pipelines and analytics.", path: "/platforms" })
});
