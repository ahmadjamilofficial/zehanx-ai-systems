import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/security")({ head:()=>seoHead({title:"Security & Data Handling | ZehanX Tech",description:"Learn about information handling and security considerations for enquiries submitted to ZehanX Tech.",path:"/security"}), component: Security });
