import { createFileRoute } from "@tanstack/react-router";
import { PlatformsPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/platforms")({
  component: PlatformsPage,
  head: () => ({ meta: [{ title: "Platforms | ZehanX Tech" }, { name: "description", content: "Explore ZehanX Tech's connected systems for decision intelligence, data foundations, operational awareness, agentic workflows and analytics." }] })
});
