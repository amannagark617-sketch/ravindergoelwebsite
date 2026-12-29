import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { articles, isPublished, type Article } from "@/journal";

const FALLBACK = "/images/journal-fallback.jpg";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

function Card({ a, big }: { a: Article; big?: boolean }) {
  const hasScene = existsSync(path.join(process.cwd(), "public/images/journal", `${a.slug}.jpg`));
  // Until a post has its own picture, it shows a plain cool-toned card with the RG mark.
  const cover = hasScene ? `/images/journal/${a.slug}.jpg` : FALLBACK;
  return (
    <Link href={`/journal/${a.slug}`} className={"jcard" + (big ? " jcard-big" : "")}>
      <span className="jcard-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt="" loading={big ? "eager" : "lazy"}  />
      </span>
      <span className="jcard-body">
        <span className="j-topic">{a.topic}</span>
        <h2>{a.title}</h2>
        <p>{a.description}</p>
        <span className="j-meta">
          {fmt(a.date)} · {a.minutes} min read
        </span>
      </span>
    </Link>
  );
}

export default function JournalList({ exclude, limit, featured, heading }: { exclude?: string; limit?: number; featured?: boolean; heading?: string }) {
  const sorted = articles.filter((a) => isPublished(a)).sort((x, y) => (x.date < y.date ? -1 : 1));
  const at = exclude ? sorted.findIndex((a) => a.slug === exclude) : -1;
  // On an article page, list the articles that follow it, wrapping round to the start.
  const ordered = at >= 0 ? [...sorted.slice(at + 1), ...sorted.slice(0, at)] : sorted;
  const list = ordered.slice(0, limit ?? 99);

  if (!list.length) return null;
  const [first, ...rest] = list;
  return (
    <div className="jlist">
      {heading ? <h2 className="jlist-h">{heading}</h2> : null}
      {featured ? <Card a={first} big /> : <Card a={first} />}
      {rest.length > 0 && (
        <div className="jgrid">
          {rest.map((a) => (
            <Card key={a.slug} a={a} />
          ))}
        </div>
      )}
    </div>
  );
}
