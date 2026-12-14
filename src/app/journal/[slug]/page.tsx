import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import path from "node:path";
import JournalList from "@/components/JournalList";
import { articles, bySlug, media, caption, isPublished } from "@/journal";

const SITE = "https://www.ravindergoel.com";
const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Posts dated in the future stay hidden until their day (Indian time). Pages are rebuilt
// at most an hour after midnight, so a queued post goes live on its date with no deploy.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return articles.filter((a) => isPublished(a)).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = bySlug(slug);
  if (!a || !isPublished(a)) return {};
  const img = existsSync(path.join(process.cwd(), "public/images/journal", `${a.slug}.jpg`)) ? `${SITE}/images/journal/${a.slug}.jpg` : `${SITE}/images/${media[a.slug].hero.src}`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.description, publishedTime: a.date, url: `${SITE}/journal/${a.slug}`, images: [{ url: img, width: 1600, height: 900 }] }, twitter: { card: "summary_large_image", images: [img] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = bySlug(slug);
  if (!a || !isPublished(a)) notFound();
  const m = media[a.slug];
  // A scene image dropped in public/images/journal/<slug>.jpg appears inside the article automatically.
  const scene = existsSync(path.join(process.cwd(), "public/images/journal", `${a.slug}.jpg`)) ? `/images/journal/${a.slug}.jpg` : null;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    inLanguage: "en-IN",
    mainEntityOfPage: `${SITE}/journal/${a.slug}`,
    image: `${SITE}${scene ?? `/images/${m.hero.src}`}`,
    author: { "@id": `${SITE}/#person`, "@type": "Person", name: "Ravinder Goel", url: SITE },
    publisher: { "@id": `${SITE}/#person` },
    about: { "@id": `${SITE}/#person` },
    citation: a.sources.map((s) => s.href),
  };

  return (
    <main>
      <article className="article">
        <header className="article-head">
          <p className="j-topic">
            <Link href="/journal">Blog</Link> / {a.topic}
          </p>
          <h1>{a.title}</h1>
          <p className="article-lede">{a.description}</p>
          <p className="j-meta">
            {fmt(a.date)}
            {a.updated && a.updated !== a.date ? ` · Updated ${fmt(a.updated)}` : ""} · {a.minutes} min read
          </p>
        </header>
        <figure className="article-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene ?? `/images/${m.hero.src}`} alt={a.title} width={1600} height={900} />
        </figure>
        <div className="article-body">
          {a.body.map((b, k) => (
            <section key={k}>
              {b.h ? <h2>{b.h}</h2> : null}
              {b.p.map((t, j) => (
                <p key={j}>{t}</p>
              ))}
                          </section>
          ))}
        </div>
        {a.faq?.length ? (
          <section className="article-body article-faq">
            <h2>Questions people ask</h2>
            {a.faq.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        ) : null}
        <aside className="article-sources">
          <h2>Sources</h2>
          <ul>
            {a.sources.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <h2>Related on this site</h2>
          <ul>
            {a.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>{r.label}</Link>
              </li>
            ))}
          </ul>
        </aside>
        <section className="article-more">
          <JournalList exclude={a.slug} limit={3} heading="Keep reading" />
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/journal` },
                { "@type": "ListItem", position: 3, name: a.title, item: `${SITE}/journal/${a.slug}` },
              ],
            }),
          }}
        />
        {a.faq?.length ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              }),
            }}
          />
        ) : null}
      </article>
    </main>
  );
}
