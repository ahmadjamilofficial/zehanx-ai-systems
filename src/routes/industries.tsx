import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/industries")({
  component: IndustriesPage,
  head: () => ({ meta: [{ title: "Industries | ZehanX Tech" }, { name: "description", content: "Software, data systems and operational applications designed around industry-specific workflows." }] })
});
