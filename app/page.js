import { peopleTrained, teachingProof, trainingOffers, trainingPath } from '../lib/training';
import { siteUrl } from '../lib/site-url';
import JsonLd from '../components/JsonLd';
import { homepageIdentity } from '../lib/structured-data';
import { getContent } from '../lib/content';
import { renderClientStories } from '../lib/clientStories';
import { getPublishedCases } from '../lib/store';
// Dashboard saves invalidate this route immediately; refresh in the background otherwise.
export const revalidate = 300;

const title = 'AI Automation, Custom Software & Growth Marketing Agency | CodeSquad';
const description = 'CodeSquad designs and builds AI automation, custom software, SEO/GEO/AEO, and performance marketing systems for growing businesses — engineered into your stack, measured on revenue.';
const canonicalUrl = siteUrl('/');
const previewImage = {
  url: siteUrl('/home-hero-poster.jpg'),
  width: 1920,
  height: 1080,
  alt: 'CodeSquad homepage banner: working at a computer',
};

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: 'CodeSquad',
    type: 'website',
    images: [previewImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [previewImage],
  },
};
const steps = [
  ['Assess', 'We review where your team uses Claude or AI today and find a recurring task worth improving.'],
  ['Plan', 'We agree on one workflow to tackle, who will use it, and what a good result looks like.'],
  ['Build with Your Team', 'We turn that task into a working Claude workflow together, using examples from your business.'],
  ['Train & Hand Over', 'Your team practices running the workflow, checking results, and handling exceptions. They leave with a guide they can use on their own.'],
];

export default async function Home() {
  const cases = await getPublishedCases();
  return <>
    <JsonLd data={homepageIdentity} />
    <main id="top">
      <section className="co-hero co-hero--home">
        <div dangerouslySetInnerHTML={{ __html: getContent('home') }} />
        <section className="co-trust home-trust" aria-label="CodeSquad clients and credentials">
          <ul className="wrap"><li>Trusted by 20+ companies</li><li>{teachingProof}</li></ul>
          <div dangerouslySetInnerHTML={{ __html: getContent('home-clients') }} />
        </section>
      </section>
      <section className="sec home-training" id="training" aria-labelledby="training-heading">
        <div className="wrap home-training-layout">
          <div className="home-training-intro">
            <h2 className="display" id="training-heading">Training &amp; Consulting</h2>
            <p className="home-training-pitch"><strong>Train your team to use Claude and AI at work.</strong> Bring a recurring task to a hands-on workshop. We help your team turn it into a repeatable workflow they can run and review.</p>
          </div>
          <dl className="home-training-offers">
            {trainingOffers.map(({ title, description }) => (
              <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
            ))}
          </dl>
          <a className="home-training-link" href={trainingPath}>Explore Training &amp; Consulting <span aria-hidden="true">&rarr;</span></a>
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: renderClientStories(cases) }} />
      <div dangerouslySetInnerHTML={{ __html: getContent('home-capabilities') }} />
      <section className="sec" id="process" aria-labelledby="process-heading">
        <div className="wrap">
          <div className="sec-head center reveal">
            <span className="eyebrow">How it works</span>
            <h2 className="display" id="process-heading">How it works</h2>
          </div>
          <div className="jtimeline" data-journey>
            <div className="jspine" aria-hidden="true"><div className="jfill" /><div className="jbeam" /></div>
            {steps.map(([title, description], i) => (
              <div key={title} className={`jrow ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="jnode" />
                <div className="jcard">
                  <span className="jstep">Step {String(i + 1).padStart(2, '0')}</span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec creambg home-founder" id="founder" aria-labelledby="home-founder-name">
        <div className="wrap home-founder-layout">
          <header className="home-founder-heading">
            <p className="eyebrow">AI Trainer &amp; CodeSquad Founder</p>
            <h2 className="display" id="home-founder-name">Shahzaib Hamid</h2>
          </header>
          <div className="home-founder-portrait">
            <img src="/founder.jpeg" alt="Shahzaib Hamid" width="800" height="800" loading="lazy" />
          </div>
          <div className="home-founder-story">
            <p className="home-founder-bio">Shahzaib founded CodeSquad in 2021. He leads the engineering team that builds AI and automation systems for clients and trains their teams to run them. At DigiSkills, he teaches AI Assisted Software Development (Vibe Coding), helping beginners build, test, and deploy web apps with AI.</p>
            <ul className="home-founder-facts" aria-label="Training and team">
              <li><strong>{peopleTrained}</strong> people trained</li>
            </ul>
            <a href="/founder" className="home-founder-link">More about Shahzaib <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </section>
      <section className="sec home-assessment" id="contact" aria-labelledby="home-assessment-title">
        <div className="wrap">
          <h2 id="home-assessment-title">Get a free assessment</h2>
          <p>Tell us what you want to build or improve. We will review your answers and get in touch to discuss next steps.</p>
          <a className="btn btn-blue" href="/inquiry">Start your assessment</a>
        </div>
      </section>
    </main>
  </>;
}
