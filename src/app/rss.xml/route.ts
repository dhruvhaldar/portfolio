import { baseURL } from "@/app/resources/config";
import { blog, person } from "@/app/resources/content";
import { getPosts } from "@/app/utils/utils";

export const dynamic = "force-static";

function escapeXml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const origin = `https://${baseURL}`;
  const blogUrl = `${origin}/blog`;
  const posts = getPosts(["src", "app", "blog", "posts"], false);
  const items = posts.map(({ slug, metadata }) => {
    const url = `${blogUrl}/${encodeURIComponent(slug)}`;
    const date = new Date(metadata.publishedAt);
    if (Number.isNaN(date.getTime())) {
      throw new Error(`Invalid publishedAt date for blog post ${slug}`);
    }

    return `    <item>
      <title>${escapeXml(metadata.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${date.toUTCString()}</pubDate>
      <description>${escapeXml(metadata.summary)}</description>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(person.name)} — Blog</title>
    <link>${blogUrl}</link>
    <atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(blog.description)}</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
