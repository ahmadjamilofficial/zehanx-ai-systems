import { createFileRoute } from "@tanstack/react-router";
import { InsightDetailPage } from "@/components/site/zehanx-experience";
export const Route = createFileRoute("/insights/$slug")({
 head: ({ params }) => ({ meta: [{ title: params.slug + " | ZehanX Tech Insights" }, { name: "description", content: "An editorial outline from ZehanX Tech. Draft pending research and review." }] }),
 component: InsightPage
});
function InsightPage(){const {slug}=Route.useParams();return <InsightDetailPage slug={slug}/>;}
