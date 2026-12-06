import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => seoHead({ title: "Contact ZehanX Tech | Discuss an AI or Software Project", description: "Contact ZehanX Tech to discuss custom AI, machine learning, data engineering, automation, dashboards or software development.", path: "/contact" })
});
