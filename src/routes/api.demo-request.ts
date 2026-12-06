import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { sendGmailMessages } from "@/lib/email/gmail";

const Body = z.object({
  product: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().min(2).max(140),
  role: z.string().trim().max(100).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  useCase: z.string().trim().min(20).max(1800),
  timeline: z.string().trim().min(2).max(100),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
});

const hits = new Map<string, { count: number; reset: number }>();
function rateLimit(ip: string) {
  const now = Date.now();
  const current = hits.get(ip);
  if (!current || current.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] || char);
}

export const Route = createFileRoute("/api/demo-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        if (!rateLimit(ip)) {
          return Response.json({ error: "Too many requests. Please wait a minute and try again." }, { status: 429 });
        }

        let details: z.infer<typeof Body>;
        try {
          details = Body.parse(await request.json());
        } catch {
          return Response.json({ error: "Please check the required fields and try again." }, { status: 400 });
        }
        if (details.website) return Response.json({ received: true });

        const inbox = "zehanxtech@gmail.com";
        const lines = [
          "NEW PRODUCT DEMO REQUEST — ZEHANX TECH",
          "",
          ["Name", details.name], ["Email", details.email], ["Organisation", details.company],
          ["Role", details.role || "Not supplied"], ["Phone", details.phone || "Not supplied"],
          ["Product / system", details.product], ["Evaluation timeline", details.timeline],
          ["What they want to explore", details.useCase],
          ["Consent", "Privacy policy accepted"],
        ].map((entry) => Array.isArray(entry) ? entry.join(": ") : entry);

        const htmlRows = lines.slice(2).map((line) => {
          const split = line.indexOf(": ");
          const label = split >= 0 ? line.slice(0, split) : "Details";
          const value = split >= 0 ? line.slice(split + 2) : line;
          return "<tr><th style='padding:12px;text-align:left;vertical-align:top;color:#999;border-bottom:1px solid #333;font-size:11px;text-transform:uppercase;width:30%'>" + escapeHtml(label) + "</th><td style='padding:12px;border-bottom:1px solid #333;font-size:14px;line-height:1.7;white-space:pre-wrap'>" + escapeHtml(value) + "</td></tr>";
        }).join("");

        try {
          await sendGmailMessages([{
            to: inbox,
            replyTo: details.email,
            subject: "Demo request — " + details.product + " / " + details.company,
            text: lines.join("\n"),
            html: "<!doctype html><html><body style='margin:0;padding:28px 12px;background:#080808;color:#f5f5f5;font-family:Arial,sans-serif'><table role='presentation' width='100%' style='max-width:680px;margin:auto;border:1px solid #333;background:#111'><tr><td style='padding:25px 28px;border-bottom:2px solid #b91c1c'><div style='font-size:11px;letter-spacing:3px;color:#ef4444;font-weight:bold'>ZEHANX TECH</div><h1 style='font-size:23px;margin:12px 0 0;color:#fff'>New product demo request</h1></td></tr><tr><td style='padding:28px'><table role='presentation' width='100%' style='border-collapse:collapse'>" + htmlRows + "</table></td></tr></table></body></html>",
          }]);
        } catch (error) {
          console.error("Demo request email failed:", error instanceof Error ? error.message : "Unknown error");
          return Response.json({ error: "We couldn't send your request just now. Please try again or email zehanxtech@gmail.com." }, { status: 503 });
        }

        let confirmationSent = false;
        try {
          await sendGmailMessages([{
            to: details.email,
            subject: "We received your demo request — ZehanX Tech",
            text: "Hi " + details.name + ",\n\nWe received your request to explore " + details.product + ". Our team will review the information and contact you to coordinate a suitable demonstration.\n\nThank you,\nZehanX Tech",
            html: "<!doctype html><html><body style='margin:0;padding:28px 12px;background:#080808;color:#f5f5f5;font-family:Arial,sans-serif'><table role='presentation' width='100%' style='max-width:620px;margin:auto;border:1px solid #333;background:#111'><tr><td style='padding:28px'><div style='font-size:11px;letter-spacing:3px;color:#ef4444;font-weight:bold'>ZEHANX TECH</div><h1 style='font-size:23px;color:#fff'>Your demo request is with us.</h1><p style='font-size:14px;line-height:1.8;color:#bbb'>Hi " + escapeHtml(details.name) + ", thank you for your interest in " + escapeHtml(details.product) + ". Our team will review your request and contact you to coordinate a suitable demonstration.</p></td></tr></table></body></html>",
          }]);
          confirmationSent = true;
        } catch (error) {
          console.error("Demo request confirmation email failed:", error instanceof Error ? error.message : "Unknown error");
        }

        return Response.json({ received: true, confirmationSent });
      },
    },
  },
});
