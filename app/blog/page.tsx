import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Blog | Dolly's Day Program & Agnes",
  description:
    "Warm, plain-language articles for Georgia families navigating IDD services, DBHDD waivers, transition planning, and adult day programs.",
};

export default function BlogIndex() {
  return (
    <main>
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 760 }}>
          <div style={eyebrow}>The blog</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            Guidance for the journey
          </h1>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2.3vw, 1.35rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Plain-language articles on waivers, transition, day programs, and
            navigating the DBHDD system in Georgia.
          </p>
        </div>
      </section>

      <section style={{ background: theme.white, ...sectionPad }}>
        <div
          style={{
            ...wrap,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 24,
          }}
        >
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="lift-card"
              style={{
                display: "flex",
                flexDirection: "column",
                background: theme.white,
                border: `1px solid ${theme.border}`,
                borderRadius: 18,
                padding: 28,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  background: theme.softGreen,
                  color: theme.green,
                  fontSize: 12,
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: 999,
                  marginBottom: 16,
                }}
              >
                {post.category}
              </span>
              <h2
                style={{
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: "-0.01em",
                  color: theme.dark,
                  lineHeight: 1.3,
                  margin: "0 0 12px",
                }}
              >
                {post.title}
              </h2>
              <p
                style={{
                  fontSize: 15,
                  color: theme.muted,
                  lineHeight: 1.6,
                  margin: "0 0 20px",
                  flex: 1,
                }}
              >
                {post.excerpt}
              </p>
              <span style={{ fontSize: 13, color: theme.muted }}>
                {post.readingTime}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
