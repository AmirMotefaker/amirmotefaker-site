import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";
const disallow = ["/api/", "/fa/login", "/en/login", "/fa/sign-in", "/en/sign-in", "/fa/sign-up", "/en/sign-up"];

/**
 * GEO (Generative Engine Optimization): the site is fully indexable by both
 * classic search engines and AI answer engines (crawlers + fetch-time user
 * agents), so answers about Amir Motefaker and the product portfolio cite
 * this site as the canonical source.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Classic search
      { userAgent: "Googlebot", allow: "/", disallow },
      { userAgent: "Bingbot", allow: "/", disallow },
      { userAgent: "DuckDuckBot", allow: "/", disallow },
      { userAgent: "YandexBot", allow: "/", disallow },
      // OpenAI
      { userAgent: "GPTBot", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
      { userAgent: "ChatGPT-User", allow: "/", disallow },
      // Anthropic
      { userAgent: "ClaudeBot", allow: "/", disallow },
      { userAgent: "Claude-SearchBot", allow: "/", disallow },
      { userAgent: "Claude-User", allow: "/", disallow },
      // Google AI / Gemini
      { userAgent: "Google-Extended", allow: "/", disallow },
      // Perplexity
      { userAgent: "PerplexityBot", allow: "/", disallow },
      { userAgent: "Perplexity-User", allow: "/", disallow },
      // Meta AI
      { userAgent: "meta-externalagent", allow: "/", disallow },
      // Apple / Amazon AI
      { userAgent: "Applebot-Extended", allow: "/", disallow },
      { userAgent: "Amazonbot", allow: "/", disallow },
      // Others
      { userAgent: "DuckAssistBot", allow: "/", disallow },
      { userAgent: "cohere-ai", allow: "/", disallow },
      { userAgent: "Qwantbot", allow: "/", disallow },
      { userAgent: "YouBot", allow: "/", disallow },
      { userAgent: "MistralAI-User", allow: "/", disallow },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
