import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts,
  type ErrorComponentProps
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return <div className="min-h-screen flex items-center justify-center bg-background px-4 text-foreground"><div className="max-w-md text-center"><h1 className="text-7xl font-light">404</h1><h2 className="mt-4 text-xl">Page not found</h2><p className="mt-2 text-sm text-muted-foreground">The page you’re looking for doesn’t exist or has moved.</p><Link to="/" className="mt-6 inline-flex border border-border px-5 py-3 text-sm">Return home</Link></div></div>;
}
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return <div className="min-h-screen flex items-center justify-center bg-background px-4 text-foreground"><div className="max-w-md text-center"><h1 className="text-xl">This page didn’t load</h1><p className="mt-2 text-sm text-muted-foreground">Something went wrong. Try refreshing or return home.</p><div className="mt-6 flex justify-center gap-3"><button onClick={() => { router.invalidate(); reset(); }} className="border border-border px-5 py-3 text-sm">Try again</button><a href="/" className="border border-border px-5 py-3 text-sm">Home</a></div></div></div>;
}
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "ZehanX Tech — Operational Intelligence, Data Systems & Software" },
      { name: "description", content: "ZehanX Tech builds custom AI and machine learning systems, data pipelines, agentic workflows, dashboards and business software for organisations in Pakistan and worldwide." },
      { name: "author", content: "ZehanX Tech" },
      { name: "theme-color", content: "#000000" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "keywords", content: "AI development company, machine learning engineering, custom software development, data engineering, data pipelines, AI agents, business automation, dashboards, web applications, Pakistan" },
      { property: "og:site_name", content: "ZehanX Tech" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://zehanxtech.vercel.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@ZehanxTech" }
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" },
      { rel: "stylesheet", href: "https://db.onlinewebfonts.com/c/d08bafd725a4cfc309efb5a88e0b63a5?family=basis33" },
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}
function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>;
}
