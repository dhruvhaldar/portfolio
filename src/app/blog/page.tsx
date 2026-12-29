import { Column, Flex, Heading } from "@/once-ui/components";
import { ResourceLink } from "@/components/ResourceLink";
import { FaRssSquare } from "react-icons/fa";
import { blog } from "@/app/resources";
import { Posts } from "@/components/blog/Posts";
import { baseURL, person } from "@/app/resources";
import { getPosts } from "@/app/utils/utils";
import { sanitizeJsonLd } from "@/app/utils/security";
import styles from './page.module.css';

export async function generateMetadata() {
  const title = blog.title;
  const description = blog.description;
  const ogImage = `https://${baseURL}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://${baseURL}/blog`,
      types: { "application/rss+xml": `https://${baseURL}/rss.xml` },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://${baseURL}/blog`,
      siteName: `${person.firstName}'s Portfolio`,
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function Blog() {
  const allPosts = getPosts(["src", "app", "blog", "posts"], false);
  const postCount = allPosts.length;

  return (
    <Column fillWidth paddingY="l" paddingX="l" gap="l" horizontal="center">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: sanitizeJsonLd({
            "@context": "https://schema.org",
            "@type": "Blog",
            headline: blog.title,
            description: blog.description,
            url: `https://${baseURL}/blog`,
            author: {
              "@type": "Person",
              name: person.name,
            },
            blogPost: allPosts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.metadata.title,
              description: post.metadata.summary,
              url: `https://${baseURL}/blog/${post.slug}`,
            })),
          }),
        }}
      />
      <Column maxWidth="m" fillWidth gap="l">
        <Column fillWidth gap="m" align="center">
          <Heading className={styles.headerTitle} variant="display-strong-xl" wrap="balance">
            {blog.title}
          </Heading>
          <Flex marginBottom="m" marginTop="xs" horizontal="center">
            <ResourceLink
              href="/rss.xml"
              type="application/rss+xml"
              icon={<FaRssSquare size={24} color="#F58220" aria-hidden="true" />}
            >
              Follow via RSS
            </ResourceLink>
          </Flex>
        </Column>

        <Column fillWidth gap="l">
          {/* Featured Post (Latest) */}
          <Posts range={[1, 1]} columns="1" thumbnail direction="row" />

          {/* Recent Posts (Next 2) */}
          {postCount > 1 && (
            <Posts range={[2, 3]} columns="2" thumbnail direction="column" />
          )}

          {postCount > 3 && (
            <>
              <Heading variant="heading-strong-xl" marginLeft="l" marginBottom="xs">
                Earlier posts
              </Heading>
              {/* Earlier Posts (Rest) */}
              <Posts range={[4]} columns="2" thumbnail direction="column" />
            </>
          )}
        </Column>
      </Column>
    </Column>
  );
}
