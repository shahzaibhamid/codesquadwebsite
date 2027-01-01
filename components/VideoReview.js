'use client';
import { useState } from 'react';

// A client video review: shows the YouTube cover with a play button, and only loads the
// player when it is clicked, so the page stays light until someone wants to watch.
// Pass label={null} when the cover already has its own text. `hd` uses the 1280px cover, for videos shown large (only if the video has one on YouTube).
export default function VideoReview({ id, title, label = 'Watch the review', hd = false }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="cons-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }
  return (
    <button type="button" className="cons-video cons-video--poster" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/${hd ? 'maxresdefault' : 'hqdefault'}.jpg`} width={hd ? 1280 : 480} height={hd ? 720 : 360} alt="" loading="lazy" decoding="async" />
      <span className="cons-video-play" aria-hidden="true" />
      {label && <span className="cons-video-label">{label}</span>}
    </button>
  );
}
