import { toMarkdown } from "@/lib/toMarkdown";

export function GET() {
  return new Response(toMarkdown(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
