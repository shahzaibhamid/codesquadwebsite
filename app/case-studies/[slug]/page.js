import Image from 'next/image';
import { retargetCta } from '../../../lib/cta';
import { canOptimizeImage } from '../../../lib/image-config.mjs';
import { caseBody } from '../../../lib/reader-content';
import { notFound } from 'next/navigation';
import { getCases, getCase } from '../../../lib/store';
import VideoReview from '../../../components/VideoReview';
import { videoCases } from '../../../lib/aiEcosystem';

export const revalidate = 300;
export const dynamicParams = true;

export async function generateStaticParams() {
  const cases = await getCases();
  return cases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const p = await getCase(params.slug);
  if (!p?.body || p.published === false) return { title: 'Case Study | CodeSquad' };
  return { alternates: { canonical: `/case-studies/${encodeURIComponent(p.slug)}` }, title: `${p.name} — Case Study | CodeSquad`, description: p.tagline };
}

const CallArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
);

const CaseVideo = ({ video }) => (
  <section className="cs-study-video" aria-label={`${video.name} video`}>
    <div className="cs-container">
      <VideoReview id={video.videoId} title={video.videoTitle} label={null} hd />
    </div>
  </section>
);

// A designed body is one stored <article>. Open it up so the video can sit right under its hero.
function DesignedStudy({ html, video }) {
  const parts = video && html.match(/^\s*<article class="cs-study">([\s\S]*?<\/header>)([\s\S]*)<\/article>\s*$/);
  if (!parts) return <><div dangerouslySetInnerHTML={{ __html: html }} />{video ? <CaseVideo video={video} /> : null}</>;
  return (
    <article className="cs-study">
      <div className="cs-study-part" dangerouslySetInnerHTML={{ __html: parts[1] }} />
      <CaseVideo video={video} />
      <div className="cs-study-part" dangerouslySetInnerHTML={{ __html: parts[2] }} />
    </article>
  );
}

export default async function Page({ params }) {
  const item = await getCase(params.slug);
  const html = item?.body || '';
  if (!html || item.published === false) notFound();
  // Designed case studies store their full layout (<article class="cs-study">…). Bodies
  // copied from the old case_studies table are plain text sections, so wrap those in the
  // same hero + CTA layout instead of dropping them under the fixed header unstyled.
  const rendered = retargetCta(caseBody(html, item));
  const video = videoCases.find((c) => c.slug === item.slug);
  const isDesigned = /class="cs-study"/.test(html);
  return (
    <main id="top" className={`cs-body cs-reader cs-reader--study${item.slug === 'eight-orbit-urban-farms' ? ' orbit-study' : ''}`}>
      {isDesigned ? <DesignedStudy html={rendered} video={video} /> : (
        <div>
          <article className="cs-study">
            <header className="cs-study-hero cs-study-hero--cover cs-study-hero--dark">
              {item.img ? <Image fill sizes="100vw" unoptimized={!canOptimizeImage(item.img)} className="cs-study-hero__image" src={item.img} alt={`${item.name} case study cover`} /> : null}
              <div className="cs-study-hero__contrast" />
              <div className="cs-container">
                <a className="cs-study-back" href="/case-studies">← All case studies</a>
                <p className="cs-study-label">{item.cat ? `${item.cat} · Case study` : 'Case study'}</p>
                <h1>{item.name}</h1>
                {item.tagline ? <p className="cs-study-kicker">{item.tagline}</p> : null}
              </div>
            </header>
            {video ? <CaseVideo video={video} /> : null}
            <section className="cs-study-section">
              <div className="cs-container">
                <div className="cs-article" dangerouslySetInnerHTML={{ __html: rendered }} />
              </div>
            </section>
            <section className="cs-study-cta">
              <div className="cs-container">
                <p>Have an idea worth building?</p>
                <h2>Let’s turn your workflow into a system that scales.</h2>
                <div className="cs-study-cta__actions">
                  <a className="cs-btn cs-btn--primary" href="/inquiry">Book a free discussion <CallArrow /></a>
                </div>
              </div>
            </section>
          </article>
        </div>
      )}
    </main>
  );
}
