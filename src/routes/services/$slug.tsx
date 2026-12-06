import { createFileRoute } from "@tanstack/react-router";
import { PlatformDetailPage, PLATFORMS } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const item = PLATFORMS.find((p) => p.slug === params.slug);
    const title = item ? item.name + " | ZehanX Tech" : "Custom Software & AI Services | ZehanX Tech";
    const description = item ? item.description : "Explore ZehanX Tech custom software, applied AI, machine learning, data engineering and automation services.";
    return seoHead({ title, description, path: "/services/" + params.slug });
  },
  component: ServicePage
});
function ServicePage() {
  const { slug } = Route.useParams();
  return <PlatformDetailPage slug={slug} />;
}
