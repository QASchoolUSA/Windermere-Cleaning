import { NextResponse } from "next/server";

const BODY = `# Origin robots — Allow AI/answer bots. CF Managed robots may override on the zone.
User-agent: *
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: https://windermerecleaning.com/sitemap.xml
Host: windermerecleaning.com

# Machine-readable site facts for AI answer engines
# https://windermerecleaning.com/llms.txt
`;

export function GET() {
  return new NextResponse(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
