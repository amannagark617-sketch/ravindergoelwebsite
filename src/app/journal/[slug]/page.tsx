import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import path from "node:path";
import JournalList from "@/components/JournalList";
import { articles, bySlug, caption, isPublished } from "@/journal";

const SITE = "https://www.ravindergoel.com";
// Heading text to a link anchor, so each section can be linked to directly.
const anchor = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

// Posts dated in the future stay hidden until their day (Indian time). Pages are rebuilt
// at most an hour after midnight, so a queued post goes live on its date with no deploy.
export const revalidate = 3600;

// A related link to a post that is still queued is left out until that post goes live.
const isLive = (href: string) => {
  const m = href.match(/^\/journal\/([^/#?]+)/);
  if (!m) return true;
  const b = bySlug(m[1]);
  return !!b && isPublished(b);
};

// Turns **bold** and [label](href) inside text into markup; internal links (starting with /) use Link.
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  text.split(/(\*\*[^*]+\*\*)/g).forEach((seg, i) => {
    if (seg.startsWith("**") && seg.endsWith("**")) out.push(<strong key={`b${i}`}>{links(seg.slice(2, -2))}</strong>);
    else if (seg) out.push(...links(seg));
  });
  return out;
}

function links(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    if (href.startsWith("/")) parts.push(isLive(href) ? <Link key={m.index} href={href}>{label}</Link> : label);
    else parts.push(<a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
// Live posts on the same topic, found by shared words in their titles and search phrases, so every
// guide is linked from the guides closest to it, not only from the ones written to link to it.
const STOP = new Set("a an and the of for in on to is it your you with how what which why vs or at by from do does can are be india indian little nap recliner recliners guide".split(" "));
const words = (x: { title: string; keywords?: string[] }) =>
  new Set(`${x.title} ${(x.keywords ?? []).join(" ")}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)));
function similar(a: (typeof articles)[number], skip: Set<string>, n = 3) {
  const mine = words(a);
  return articles
    .filter((b) => b.slug !== a.slug && isPublished(b) && !skip.has(`/journal/${b.slug}`))
    .map((b) => {
      const theirs = words(b);
      let shared = 0;
      theirs.forEach((w) => mine.has(w) && shared++);
      return { b, score: shared / Math.sqrt(theirs.size * mine.size || 1) };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || (x.b.date < y.b.date ? 1 : -1))
    .slice(0, n)
    .map((x) => ({ label: x.b.title, href: `/journal/${x.b.slug}` }));
}

export const dynamicParams = true;

export function generateStaticParams() {
  return articles.filter((a) => isPublished(a)).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = bySlug(slug);
  if (!a || !isPublished(a)) return {};
  const img = existsSync(path.join(process.cwd(), "public/images/journal", `${a.slug}.jpg`)) ? `${SITE}/images/journal/${a.slug}.jpg` : `${SITE}/images/journal-fallback.jpg`;
  return {
    // Long titles skip the " | Ravinder Goel" ending so Google shows the whole title.
    title: a.title.length > 44 ? { absolute: a.title } : a.title,
    description: a.description,
    alternates: { canonical: `/journal/${a.slug}` },
    ...(a.keywords?.length ? { keywords: a.keywords } : {}),
    authors: [{ name: "Ravinder Goel", url: `${SITE}/journey` }],
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      authors: [`${SITE}/journey`],
      section: a.topic,
      ...(a.keywords?.length ? { tags: a.keywords } : {}),
      url: `${SITE}/journal/${a.slug}`,
      images: [{ url: img, width: 1600, height: 900 }],
    },
    twitter: { card: "summary_large_image", images: [img] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = bySlug(slug);
  if (!a || !isPublished(a)) notFound();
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
    image: `${SITE}${scene ?? "/images/journal-fallback.jpg"}`,
    author: { "@id": `${SITE}/#person`, "@type": "Person", name: "Ravinder Goel", url: SITE, jobTitle: "Founder and CEO, Little Nap Recliners" },
    articleSection: a.topic,
    ...(a.keywords?.length ? { keywords: a.keywords.join(", ") } : {}),
    publisher: { "@id": `${SITE}/#person` },
    about: { "@id": `${SITE}/#person` },
    citation: a.sources.map((s) => s.href),
  };

  const toc = a.body.map((b) => b.h).filter((h): h is string => !!h);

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
            By <Link href="/journey">Ravinder Goel</Link>, Founder and CEO, Little Nap Recliners · {fmt(a.date)}
            {a.updated && a.updated !== a.date ? ` · Updated ${fmt(a.updated)}` : ""} · {a.minutes} min read
          </p>
        </header>
        <figure className="article-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={scene ?? "/images/journal-fallback.jpg"} alt={a.title} width={1600} height={900} />
        </figure>
        <div className="article-body">
          {a.quick ? (
            <aside className="quick-answer">
              <b>Quick answer</b>
              <p>{inline(a.quick)}</p>
            </aside>
          ) : null}
          {toc.length >= 4 ? (
            <nav className="article-toc" aria-label="In this article">
              <b>In this article</b>
              <ol>
                {toc.map((h) => (
                  <li key={h}>
                    <a href={`#${anchor(h)}`}>{h}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {a.body.map((b, k) => (
            <section key={k}>
              {b.h ? <h2 id={anchor(b.h)}>{b.h}</h2> : null}
              {b.h3 ? <h3>{b.h3}</h3> : null}
              {(b.p ?? []).map((t, j) => (
                <p key={j}>{inline(t)}</p>
              ))}
              {b.list ? (
                <ul>
                  {b.list.map((t, j) => (
                    <li key={j}>{inline(t)}</li>
                  ))}
                </ul>
              ) : null}
              {b.steps ? (
                <ol>
                  {b.steps.map((t, j) => (
                    <li key={j}>{inline(t)}</li>
                  ))}
                </ol>
              ) : null}
              {b.table ? (
                <div className="article-table">
                  <table>
                    {b.table.caption ? <caption>{b.table.caption}</caption> : null}
                    <thead>
                      <tr>
                        {b.table.head.map((h) => (
                          <th key={h} scope="col">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.table.rows.map((r, j) => (
                        <tr key={j}>
                          {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{inline(c)}</th> : <td key={i}>{inline(c)}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
          {a.topic === "Guides" ? (
            <aside className="article-cta">
              <h2>Try it before you buy</h2>
              <p>
                Little Nap Recliners has 19 showrooms across India. <Link href="/showrooms">Find the one nearest you</Link>, or call{" "}
                <a href="tel:+918882800600">+91 88828 00600</a>. If you can&apos;t visit, the team can show you recliners on a video call.
              </p>
            </aside>
          ) : null}
        </div>
        <aside className="article-author">
          <b>About the author</b>
          <p>
            <Link href="/journey">Ravinder Goel</Link> is the Founder and CEO of Little Nap Recliners, which he started in New Delhi in July 2011 with ₹5 lakh and a team of three. Today it makes recliners in two factories, sells them through 19 showrooms and seats more than 1,300 cinema screens. He is also Vice President of the North India Chapter of AFMT, the Association of Furniture Manufacturers &amp; Traders (India).
          </p>
        </aside>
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
            {[...a.related.filter((r) => isLive(r.href)), ...similar(a, new Set(a.related.map((r) => r.href)))].map((r) => (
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
