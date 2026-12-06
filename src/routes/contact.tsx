import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({ meta: [{ title: "Contact ZehanX Tech | Schedule a Briefing" }, { name: "description", content: "Contact ZehanX Tech by email, WhatsApp text or schedule a project briefing." }] })
});
