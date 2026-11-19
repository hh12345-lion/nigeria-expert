import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { getBlogBySlug, getBlogSlugs, getAllBlogPosts } from "@/lib/blog";
import { markdownToHtml } from "@/lib/markdown";
import { SITE_URL } from "@/lib/constants";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  const meta = createMetadata({
    // Shorter search title where the headline is too long to fit (the on-page headline is unchanged).
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
  if (!post.image) return meta;
  const images = [
    {
      url: `${SITE_URL}${post.image}`,
      width: 1200,
      height: 630,
      alt: post.imageAlt || post.title,
    },
  ];
  return {
    ...meta,
    openGraph: {
      ...(typeof meta.openGraph === "object" ? meta.openGraph : {}),
      type: "article",
      images,
    },
    twitter: {
      ...(typeof meta.twitter === "object" ? meta.twitter : {}),
      images: [`${SITE_URL}${post.image}`],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  // Cross-link posts so each has more than one internal link (previously only from /blog).
  const morePosts = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const html = markdownToHtml(post.content);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
  ];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    image: post.image ? `${SITE_URL}${post.image}` : undefined,
    author: { "@type": "Organization", name: "NigeriaExpert" },
    publisher: {
      "@type": "Organization",
      name: "NigeriaExpert",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
      },
    },
    mainEntityOfPage: url,
    url,
  };

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} path={`/blog/${post.slug}`} extra={articleLd} />
      {post.image ? (
        <div className="relative h-[min(26rem,52vw)] w-full border-b border-border">
          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <article className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-clay">
            <Link href="/blog" className="hover:underline">
              Blog
            </Link>
            <span className="mx-2 text-mute">/</span>
            <time dateTime={post.updated || post.date}>
              {new Date(post.updated || post.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span className="mx-2 text-mute">·</span>
            <span className="normal-case tracking-normal text-mute">{post.readingTime}</span>
          </p>
          <h1 className="font-display mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-mute">{post.description}</p>
          <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: html }} />
          {morePosts.length > 0 ? (
            <nav aria-labelledby="more-from-blog" className="blog-prose mt-12">
              <h2 id="more-from-blog">
                More from the blog
              </h2>
              <ul className="mt-4 space-y-3">
                {morePosts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="font-medium text-hibiscus hover:underline">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <p className="mt-12 border-t border-border pt-8 text-sm">
            <Link href="/blog" className="font-medium text-hibiscus hover:underline">
              Back to the blog
            </Link>
            <span className="mx-3 text-border">/</span>
            <Link href="/#enquire" className="font-medium text-hibiscus hover:underline">
              Request a report
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
