import { createFileRoute } from "@tanstack/react-router";
import { ProjectPlanner } from "@/components/site/project-planner";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/plan-project")({
  component: PlanProjectPage,
  head: () => seoHead({ title: "Plan a Software or AI Project | ZehanX Tech", description: "Share your project requirements with ZehanX Tech. Scope custom software, AI and machine learning systems, data pipelines, automation and applications.", path: "/plan-project" })
});
function PlanProjectPage() {
  return <div className="h-screen min-h-0 overflow-hidden bg-background text-foreground" style={{ height: "100dvh" }}><ProjectPlanner /></div>;
}
