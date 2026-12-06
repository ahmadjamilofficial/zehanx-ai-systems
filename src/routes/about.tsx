import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/about")({
  component: CompanyPage,
  head: () => ({ meta: [{ title: "Company | ZehanX Tech" }, { name: "description", content: "Learn about ZehanX Tech and our approach to engineering dependable software and data systems." }] })
});
