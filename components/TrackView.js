'use client';
import { useEffect } from 'react';

// Pushes one dataLayer event when the page is viewed, for GTM (e.g. LinkedIn retargeting).
export default function TrackView({ event }) {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event });
  }, [event]);
  return null;
}
