import { createFileRoute } from "@tanstack/react-router";
import { DemoRequestPage } from "@/components/site/zehanx-experience";

export const Route = createFileRoute("/request-demo")({
  component: DemoRequestPage,
  head: () => ({
    meta: [
      { title: "Request a Product Demo | ZehanX Tech" },
      { name: "description", content: "Request a focused demonstration of ZehanX Tech platforms, data systems, agentic workflows and commercial software." },
      { property: "og:title", content: "Request a Product Demo | ZehanX Tech" },
      { property: "og:url", content: "https://zehanxtech.vercel.app/request-demo" },
    ],
    links: [{ rel: "canonical", href: "https://zehanxtech.vercel.app/request-demo" }],
  }),
});
