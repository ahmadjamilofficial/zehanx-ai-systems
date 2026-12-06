import { createFileRoute } from "@tanstack/react-router";
import { CompanyPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/about")({
  component: CompanyPage,
  head: () => seoHead({ title: "About ZehanX Tech | AI, Data & Software Engineering", description: "Meet ZehanX Tech: a software and applied AI engineering company building dependable data systems, machine learning solutions and commercial software.", path: "/about" })
});
