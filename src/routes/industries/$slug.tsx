import { createFileRoute } from "@tanstack/react-router";
import { IndustryDetailPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/industries/$slug")({
  head: ({ params }) => {
    const label = params.slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
    return seoHead({ title: label + " Software & AI Solutions | ZehanX Tech", description: "Explore custom software, data engineering and applied AI systems shaped around " + label.toLowerCase() + " workflows and operational needs.", path: "/industries/" + params.slug });
  },
  component: IndustryPage
});
function IndustryPage() {
  const { slug } = Route.useParams();
  return <IndustryDetailPage slug={slug} />;
}
