import { createFileRoute } from "@tanstack/react-router";
import { IndustryDetailPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/industries/$slug")({
  head: ({ params }) => ({ meta: [{ title: params.slug + " solutions | ZehanX Tech" }, { name: "description", content: "Software, data and operational systems designed around your industry's workflows." }] }),
  component: IndustryPage
});
function IndustryPage() {
  const { slug } = Route.useParams();
  return <IndustryDetailPage slug={slug} />;
}
