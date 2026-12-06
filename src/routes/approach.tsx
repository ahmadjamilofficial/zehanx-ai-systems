import { createFileRoute } from "@tanstack/react-router";
import { ApproachPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/approach")({
  component: ApproachPage,
  head: () => ({ meta: [{ title: "Our Approach | ZehanX Tech" }, { name: "description", content: "Discover how ZehanX Tech scopes, architects, engineers and deploys software systems." }] })
});
