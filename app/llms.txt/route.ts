import { LLMS_TEXT } from "@/lib/llms";
import { liveArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

// Re-built every hour so each new article is listed on its publish day.
export const revalidate = 3600;

export function GET() {
  const articles = liveArticles();
  const section = articles.length
    ? `## Coaching articles\n\nAnswers to the questions new youth soccer coaches ask, following US Soccer's small-sided standards:\n\n${articles
        .map((a) => `- [${a.title}](${SITE_URL}/guides/${a.slug}): ${a.description}`)
        .join("\n")}\n`
    : "";
  return new Response(LLMS_TEXT.replace("{{ARTICLES}}\n", section), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
