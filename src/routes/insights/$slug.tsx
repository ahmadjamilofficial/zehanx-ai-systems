import { createFileRoute } from "@tanstack/react-router";
import { InsightDetailPage } from "@/components/site/zehanx-experience";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/insights/$slug")({
 head: ({ params }) => {
   const label = params.slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
   return seoHead({ title: label + " | ZehanX Tech Insights", description: "Read ZehanX Tech's perspective on " + label.toLowerCase() + ", with practical context for software, data and applied AI decisions.", path: "/insights/" + params.slug });
 },
 component: InsightPage
});
function InsightPage(){const {slug}=Route.useParams();return <InsightDetailPage slug={slug}/>;}
