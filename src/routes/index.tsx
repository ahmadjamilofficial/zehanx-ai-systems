import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/zehanx-experience";

const TITLE = "ZehanX Tech — Operational Intelligence, Data Systems & Software";
const DESCRIPTION = "ZehanX Tech engineers enterprise software, data foundations, operational dashboards, agentic systems and custom commercial applications.";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "enterprise software, operational intelligence, data engineering, data pipelines, dashboards, agentic systems, machine learning, custom software, Pakistan" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ZehanX Tech" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://zehanxtech.vercel.app" },
      { property: "og:image", content: "https://zehanxtech.vercel.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://zehanxtech.vercel.app/og-image.jpg" },
      { name: "twitter:site", content: "@ZehanxTech" }
    ],
    links: [{ rel: "canonical", href: "https://zehanxtech.vercel.app" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "ZehanX Tech",
        alternateName: "ZehanX Technologies",
        url: "https://zehanxtech.vercel.app",
        description: DESCRIPTION,
        email: "zehanxtech@gmail.com",
        telephone: "+92-333-8188722",
        sameAs: ["https://x.com/ZehanxTech"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "zehanxtech@gmail.com",
          telephone: "+92-333-8188722",
          availableLanguage: ["English"]
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "ZehanX Systems",
          itemListElement: [
            "Meridian — decision intelligence",
            "Atlas — data foundations",
            "Sentinel — authorised site and asset awareness",
            "Signal — human-submitted report analysis",
            "Axiom — governed agentic workflows",
            "Relay — data pipelines",
            "Prism — dashboards and data representation"
          ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }))
        }
      })
    }]
  })
});
