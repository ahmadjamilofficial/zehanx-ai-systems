export const SITE_ORIGIN = "https://zehanxtech.vercel.app";

export function seoHead({ title, description, path, noindex = false }: { title: string; description: string; path: string; noindex?: boolean }) {
  const url = SITE_ORIGIN + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ZehanX Tech" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: SITE_ORIGIN + "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@ZehanxTech" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SITE_ORIGIN + "/og-image.jpg" }
    ],
    links: [{ rel: "canonical", href: url }]
  };
}
