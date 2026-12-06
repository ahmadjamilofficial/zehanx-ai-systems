import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { ExitPrompt } from "@/components/site/exit-prompt";
import { About, Marquee } from "@/components/site/about";
import { Process, Products, Services } from "@/components/site/services";
import { Industries, Work } from "@/components/site/work";
import { Contact, Footer } from "@/components/site/contact";
import { EMAIL, X_URL } from "@/lib/site";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { attachSoundTriggers } from "@/lib/sounds";

const SITE_TITLE = "ZehanX Tech — Operational Intelligence, Data Systems & Software";
const SITE_DESCRIPTION = "ZehanX Tech engineers operational intelligence, authorised site surveillance and asset awareness, human-intelligence analysis workspaces, data foundations, agentic systems, data pipelines, dashboards and commercial software.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "keywords", content: "operational intelligence, authorised site surveillance, asset monitoring software, human-intelligence analysis workflows, data representation software, dashboards, databases, data engineering, data pipelines, agentic systems, custom software development, web applications, Pakistan" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:url", content: "https://zehanxtech.vercel.app" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ZehanX Tech" },
      { property: "og:image", content: "https://zehanxtech.vercel.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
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
        description: SITE_DESCRIPTION,
        email: EMAIL,
        telephone: "+92-333-8188722",
        sameAs: [X_URL],
        knowsAbout: [
          "Operational intelligence software", "Authorised facility and asset awareness",
          "Human-submitted report analysis", "Data foundations and database engineering",
          "Data representation and dashboards", "Agentic workflow systems",
          "ETL and ELT data pipelines", "Custom commercial software",
          "Websites, portals and e-commerce", "Machine learning and applied AI"
        ],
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
            "Prism — dashboards and data representation",
            "Forge — commercial software and applications"
          ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }))
        }
      })
    }]
  })
});

function Index() {
  useSmoothScroll();
  useEffect(() => attachSoundTriggers(), []);
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Products />
        <Process />
        <Work />
        <Industries />
        <Contact />
      </main>
      <Footer />
      <ExitPrompt />
    </div>
  );
}
