"use client";

import { useState } from "react";

type S = { id: string; title: string };

// Vertical YouTube Shorts. Only the picture loads until the visitor presses play.
function ShortCard({ s }: { s: S }) {
  const [on, setOn] = useState(false);
  return (
    <li className="short-card">
      <div className="short-frame">
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${s.id}?autoplay=1&rel=0&playsinline=1`}
            title={s.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button className="short-poster" onClick={() => setOn(true)} aria-label={`Play: ${s.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${s.id}/oar2.jpg`}
              alt=""
              loading="lazy"
              onError={(ev) => {
                const img = ev.currentTarget;
                if (!img.src.endsWith("hqdefault.jpg")) img.src = `https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`;
              }}
            />
            <span className="vp-play" aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="short-title">{s.title}</p>
      <a className="short-link" href={`https://www.youtube.com/shorts/${s.id}`} target="_blank" rel="noopener noreferrer">
        Watch on YouTube
      </a>
    </li>
  );
}

export default function ShortsRow({ shorts }: { shorts: S[] }) {
  return (
    <ul className="shorts-row">
      {shorts.map((s) => (
        <ShortCard key={s.id} s={s} />
      ))}
    </ul>
  );
}
