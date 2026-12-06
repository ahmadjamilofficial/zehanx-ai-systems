import { createFileRoute } from "@tanstack/react-router";
import { PlatformDetailPage, PLATFORMS } from "@/components/site/zehanx-experience";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const item = PLATFORMS.find((p) => p.slug === params.slug);
    return { meta: [
      { title: (item ? item.name + " | ZehanX Tech" : "Software Services | ZehanX Tech") },
      { name: "description", content: item ? item.description : "Explore ZehanX Tech software and systems." }
    ] };
  },
  component: ServicePage
});
function ServicePage() {
  const { slug } = Route.useParams();
  return <PlatformDetailPage slug={slug} />;
}
