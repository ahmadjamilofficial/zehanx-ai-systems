import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/terms")({ head:()=>seoHead({title:"Terms of Use | ZehanX Tech",description:"Review the website terms and conditions governing use of the ZehanX Tech website and its enquiry tools.",path:"/terms"}), component: Terms });
