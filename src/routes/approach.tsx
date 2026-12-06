import { createFileRoute } from "@tanstack/react-router";
import { ApproachPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/approach")({
  component: ApproachPage,
  head: () => seoHead({ title: "Our Engineering Approach | ZehanX Tech", description: "Explore how ZehanX Tech scopes, designs, builds, tests and deploys custom software, AI systems, data pipelines and business applications.", path: "/approach" })
});
