insert into medspa_case_studies (slug, name, cat, filter, tagline, img, body, published, ord)
values ('eight-orbit-urban-farms', 'Eight Orbits Urban Forms', 'Motion Graphics, UGC & Automation', 'Architecture & Urban Design', '50+ enquiries generated, with follow-up in 60 seconds', '/eight-orbit-hero.jpg',
$body$<article class="cs-study">
  <header class="cs-study-hero">
    <div class="cs-container">
      <a class="cs-study-back" href="/case-studies">&larr; All case studies</a>
      <p class="cs-study-label">Architecture &amp; Urban Design</p>
      <h1>Eight Orbits Urban Forms</h1>
      <p class="cs-study-kicker">From static project presentations to 50+ enquiries for Eight Orbits Urban Forms.</p>
      <p class="cs-study-intro">Eight Orbits Urban Forms needed a way to show the scale and character of its designs beyond a static presentation. Its team also handled enquiries by hand. CodeSquad produced videos for presentations and social channels and connected incoming enquiries to the team’s CRM and email follow-up.</p>
      <figure class="cs-study-inline-media">
        <img src="/eight-orbit-hero.jpg" alt="Drone above rows of crops" width="1920" height="1072" />
      </figure>
    </div>
  </header>
  <section class="cs-study-metrics" aria-label="Project results">
    <div class="cs-container cs-study-metrics__grid">
      <div><strong>3+</strong><span>videos delivered</span></div>
      <div><strong>10 hours</strong><span>saved per week</span></div>
      <div><strong>50+</strong><span>enquiries generated</span></div>
      <div><strong>60 sec</strong><span>follow-up response time</span></div>
    </div>
  </section>
  <section class="cs-study-section">
    <div class="cs-container">
      <div class="cs-study-heading"><h2>What CodeSquad delivered</h2></div>
      <div class="cs-study-capabilities">
        <div><h3>Motion graphics</h3><p>CodeSquad animated project highlights, titles and icons for presentations and social posts. The motion gave viewers a guided look at each project’s scale and design details.</p></div>
        <div><h3>UGC content</h3><p>Creator-style videos introduced the projects in a conversational format. They gave social audiences a more personal introduction to the studio’s work.</p></div>
        <div><h3>Workflow automation</h3><p>CodeSquad automated posting across platforms and connected lead capture to the CRM. When an enquiry came in, the workflow updated the record and sent a follow-up email.</p></div>
      </div>
    </div>
  </section>
  <section class="cs-study-section creambg">
    <div class="cs-container cs-study-split">
      <div class="cs-study-heading"><h2>From project brief to follow-up</h2></div>
      <ol class="cs-study-cv__steps">
        <li><b>Brief the project</b></li>
        <li><b>Produce motion graphics and UGC</b></li>
        <li><b>Publish across platforms</b></li>
        <li><b>Capture the enquiry in the CRM</b></li>
        <li><b>Send the follow-up email</b></li>
      </ol>
    </div>
  </section>
</article>
$body$, true, 8)
on conflict (slug) do update set
  name = excluded.name, cat = excluded.cat, filter = excluded.filter,
  tagline = excluded.tagline, img = excluded.img, body = excluded.body,
  published = excluded.published, updated_at = now();
