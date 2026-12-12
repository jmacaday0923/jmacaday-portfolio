import { site } from "@/data/site";

export const dynamic = "force-static";

// A route instead of robots.ts, which has no support for Content-Signal.
export function GET() {
  return new Response(
    `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /

Sitemap: ${site.url}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
