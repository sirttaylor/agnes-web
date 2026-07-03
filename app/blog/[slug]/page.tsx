import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { theme, wrap, sectionPad } from "@/lib/theme";
import { AgnesOpenButton } from "@/components/agnes-open-button";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Dolly's Day Program`,
    description: post.excerpt,
  };
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const idx = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const related = [
    BLOG_POSTS[(idx + 1) % BLOG_POSTS.length],
    BLOG_POSTS[(idx + 2) % BLOG_POSTS.length],
  ];

  const blocks = post.content.split("\n\n");

  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 720 }}>
          <Link
            href="/blog"
            style={{ fontSize: 14, fontWeight: 600, color: theme.green }}
          >
            ← All articles
          </Link>
          <div
            style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              margin: "20px 0 18px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                background: theme.green,
                color: "white",
                fontSize: 12,
                fontWeight: 700,
                padding: "5px 14px",
                borderRadius: 999,
              }}
            >
              {post.category}
            </span>
            <span style={{ fontSize: 13, color: theme.muted }}>
              {post.readingTime}
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(2rem, 4.6vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              lineHeight: 1.15,
              margin: "0 0 20px",
            }}
          >
            {post.title}
          </h1>
          <div style={{ fontSize: 14, color: theme.muted }}>
            By Dolly&apos;s Day Program · {formatDate(post.publishedAt)}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <article style={{ maxWidth: 680, margin: "0 auto" }}>
          {blocks.map((block, i) => {
            if (block.startsWith("### ")) {
              return (
                <h2
                  key={i}
                  style={{
                    fontSize: "clamp(1.35rem, 3vw, 1.7rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: theme.dark,
                    margin: "36px 0 14px",
                  }}
                >
                  {block.replace("### ", "")}
                </h2>
              );
            }
            return (
              <p
                key={i}
                style={{
                  fontSize: 18,
                  color: "#333",
                  lineHeight: 1.75,
                  margin: "0 0 20px",
                }}
              >
                {block}
              </p>
            );
          })}
        </article>
      </section>

      {/* CTAs */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div
          style={{
            ...wrap,
            maxWidth: 820,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          <div
            style={{
              background: theme.white,
              border: `1px solid ${theme.border}`,
              borderRadius: 20,
              padding: 32,
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 14 }}>💬</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: theme.dark, margin: "0 0 10px" }}>
              Have questions? Ask Agnes.
            </h3>
            <p style={{ fontSize: 15, color: theme.muted, lineHeight: 1.6, margin: "0 0 20px" }}>
              Agnes can answer your questions about DBHDD services, waivers, and
              day programs — right now.
            </p>
            <AgnesOpenButton
              style={{
                background: theme.green,
                color: "white",
                padding: "13px 24px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Chat with Agnes
            </AgnesOpenButton>
          </div>

          <div
            style={{
              background: theme.darkGreen,
              borderRadius: 20,
              padding: 32,
              color: "white",
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 14 }}>🌿</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 10px" }}>
              Ready to visit Dolly&apos;s Day Program?
            </h3>
            <p style={{ fontSize: 15, color: "#D6E3D9", lineHeight: 1.6, margin: "0 0 20px" }}>
              Schedule a tour and see how we support adults with IDD in our
              community.
            </p>
            <Link
              href="/program#contact?interest=visit"
              style={{
                display: "inline-block",
                background: "white",
                color: theme.darkGreen,
                padding: "13px 24px",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section style={{ background: theme.white, padding: "0 clamp(20px, 6vw, 80px) clamp(56px, 9vw, 104px)" }}>
        <div style={{ ...wrap, maxWidth: 820 }}>
          <h2
            style={{
              fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 0 24px",
            }}
          >
            Keep reading
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="lift-card"
                style={{
                  display: "block",
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background: theme.softGreen,
                    color: theme.green,
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "4px 12px",
                    borderRadius: 999,
                    marginBottom: 12,
                  }}
                >
                  {r.category}
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, lineHeight: 1.3, margin: 0 }}>
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
