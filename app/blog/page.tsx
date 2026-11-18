import Image from "next/image";
import Link from "next/link";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { getAllBlogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Nigeria Asylum Evidence Blog | NigeriaExpert",
  description:
    "Articles for immigration solicitors on Nigeria country evidence, expert opinion, and instructing a Nigeria country expert.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const crumbs = [{ label: "Home", href: "/" }, { label: "Blog" }];

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "NigeriaExpert Blog",
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
      image: post.image ? `${SITE_URL}${post.image}` : undefined,
    })),
  };

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} path="/blog" extra={blogLd} />
      <section className="border-b border-border px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-clay">Blog</p>
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-ink">
            Nigeria country evidence notes
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-mute">
            Practical articles on country information, expert opinion, and instructing Nigeria country experts.
          </p>

          {posts.length === 0 ? (
            <p className="mt-10 text-mute">Articles will appear here shortly.</p>
          ) : (
            <ul className="mt-10 space-y-8">
              {posts.map((post) => (
                <li key={post.slug} className="overflow-hidden border border-border bg-paper">
                  {post.image ? (
                    <Link href={`/blog/${post.slug}`} className="relative block h-56 w-full">
                      <Image
                        src={post.image}
                        alt={post.imageAlt || post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 48rem"
                        className="object-cover"
                      />
                    </Link>
                  ) : null}
                  <div className="p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-clay">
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
                    <h2 className="font-display mt-3 text-2xl font-semibold text-ink">
                      <Link href={`/blog/${post.slug}`} className="hover:text-hibiscus">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 leading-relaxed text-mute">{post.description}</p>
                    <p className="mt-5">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-sm font-medium text-hibiscus hover:underline"
                      >
                        Read article
                      </Link>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <section className="pb-16">
        <div className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6">
          <h2 className="font-display text-2xl font-semibold">About these articles</h2>
          <p className="leading-relaxed text-mute">
            Written for solicitors, caseworkers and counsel handling Nigerian asylum and immigration matters. The articles explain how country evidence is weighed and where an expert report can add to published material. They are general guidance, not legal advice for a particular case.
          </p>
          <p className="leading-relaxed text-mute">
            For an opinion on the facts of a particular case an expert report is needed, and the contact page explains what to send.
          </p>
        </div>
      </section>
    </>
  );
}
