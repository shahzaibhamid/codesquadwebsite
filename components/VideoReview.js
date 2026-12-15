'use client';
import { useState } from 'react';

// A client video review: shows the YouTube cover with a play button, and only loads the
// player when it is clicked, so the page stays light until someone wants to watch.
export default function VideoReview({ id, title }) {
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
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} width="480" height="360" alt="" loading="lazy" decoding="async" />
      <span className="cons-video-play" aria-hidden="true" />
      <span className="cons-video-label">Watch the review</span>
    </button>
  );
}
