import { createFileRoute } from "@tanstack/react-router";
import { WorkPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/work")({
 component: WorkPage,
 head: () => ({ meta: [{ title: "Work & Capabilities | ZehanX Tech" }, { name: "description", content: "Explore the software, data systems and applied AI capabilities ZehanX Tech builds." }] })
});
