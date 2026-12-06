import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy")({ head:()=>seoHead({title:"Privacy Policy | ZehanX Tech",description:"Read how ZehanX Tech handles information submitted through project enquiries, contact channels and this website.",path:"/privacy"}), component: Privacy });
