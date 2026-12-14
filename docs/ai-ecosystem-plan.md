# CodeSquad AI Ecosystem page — implementation plan

> **Revised:** the 5-layer framing below was replaced. The shipped page sells the same offer as the reference: a done-for-you AI operating system on Claude (shared workspace + business context + ready-to-run workflows + training). It uses our own Map → Build → Adopt phases, a light cream editorial theme, and these sections: hero with an example workspace, approach (navy band), what's included (9 items), score a workflow, who it's for, ways to work with us, client work, FAQ. Content lives in `lib/aiEcosystem.js`.

Reference studied: cogentlabs.co/ai-os-build-out (Dec 2026). We borrow the *page type* (a productized "AI operating system" offer page), not its wording, framework names, numbers or layout signatures.

## 1. What the reference page does (structure only)

| # | Section | Purpose |
|---|---------|---------|
| 1 | Hero with rotating model names (Claude / ChatGPT / Gemini…) | Position as "AI OS, done for you" |
| 2 | Three-step philosophy (their named framework) | Say the build is a commodity; value is before and after |
| 3 | Workflow complexity scale (Low / Medium / High) + 5 scoring factors | Show scoping is objective |
| 4 | 12 numbered deliverables, sticky-scroll, grouped under the 3 steps | Make the service tangible |
| 5 | Fit / not-a-fit lists | Qualify leads |
| 6 | Results: one headline hours-saved number, before/after, "walk away with" list | Outcome |
| 7 | Three packages, no public price, guarantees (month-to-month, you own everything) | Reduce risk |
| 8 | Three client result tiles + one testimonial | Proof |
| 9 | FAQ accordion (objections) | Handle objections |
| 10 | Free scorecard CTA | Low-commitment next step |

Visual language: warm cream background, navy blocks, serif display + sans body, scroll-triggered fade-ins, sticky left column with progress counter.

**Do not reuse:** their three-step framework names, the "scored on five things" model, the 12-item list, "fit / not a fit" copy, the hours-saved claim, their package names, the rotating-model-name hero, or any FAQ wording.

## 2. Our angle — why CodeSquad's version is different

Cogent sells a smarter *shared chat workspace*. CodeSquad can sell something they can't: **AI that is trained into your people *and* wired into your software.** We already deliver every piece separately:

- **Claude Certified Trainer, 20,000+ people trained** → the adoption problem is our home turf (`lib/training.js`).
- **Custom software, CRM & dashboards** → AI does not stop at the chat window; it writes into the CRM and reports on a dashboard.
- **AI automation, marketing intelligence, SEO/AEO/GEO** → workflows that run without someone opening a chat.
- **Real case studies** (Harmony Med Spa, TriState Auto, ENERGYbits, iPromo, SettleIn…) → proof with no invented stats.

**Positioning line (draft, ours):** *"An AI ecosystem, not another AI tool: your team trained on it, your systems connected to it, your results measured by it."*

**Core concept: the 5-layer ecosystem** (replaces their 3-step framework):

| Layer | What it means | Powered by (internal link) |
|---|---|---|
| 1. People | Team trained hands-on on its own tasks | /services/training-consulting |
| 2. Knowledge | Business context packaged as shared Claude Projects / Skills | training + consulting |
| 3. Workflows | Recurring work turned into repeatable, owned AI workflows | /services/ai-automation |
| 4. Systems | AI connected to CRM, inbox, docs, site | /services/crm-integration, /services/websites-software |
| 5. Insight | Dashboards showing usage and business outcome | /services/marketing-intelligence |

**Delivery rhythm (ours): Map → Train → Connect → Measure.** This replaces their three steps.

## 3. Page outline (route: `/ai-ecosystem`)

1. **Hero.** Headline + subline + a *layered stack visual*: five stacked translucent plates that assemble on load. This is our signature in place of the rotating word. CTAs: "Get a Free Assessment" → `/inquiry`, "Explore the 5 layers" → anchor.
2. **Why AI rollouts stall.** Three cards in our own words: seats bought but no training; the know-how lives in one person's head (ties to our assessment's handoff question); AI disconnected from CRM and data.
3. **The 5 layers (centerpiece, interactive).** Click or scroll through the layers. Each one shows what we set up, what your team gets, and the linked service. Desktop: stack on the left, detail panel on the right. Mobile: accordion.
4. **How we roll it out.** Map → Train → Connect → Measure, a horizontal timeline with what happens and who's involved in each phase.
5. **Workflow readiness check (interactive mini-tool).** Pick a recurring task and answer 4 quick toggles (how often, how many people, where the data lives, how clear the rules are). It recommends where to start: *Claude Project*, *Automated workflow* or *Custom build*, then CTA into `/inquiry`. This is something the reference doesn't have, and it produces leads.
6. **The ecosystem in action.** 3–4 real case studies mapped to the layers they used, pulled from existing client-story data. Only use metrics already published in our case studies.
7. **What you own at the end.** Our deliverables: trained team, shared prompt/skill library, workflow playbooks, integrations, outcome dashboard, handover runbook. Everything stays on your accounts.
8. **Ways to engage.** 2–3 options. **Needs your decision** on names, scope and whether to show prices (see §6).
9. **Who leads it.** Shahzaib + `TrainingCertifications` + 20,000+ trained.
10. **FAQ.** Our own objections (data safety, which AI tools, do we need developers, what if staff change, how is this different from a course). FAQPage JSON-LD.
11. **Final CTA.** Assessment as the main button. VibeCode Academy as a secondary link for solo learners.

## 4. Technical implementation

The project runs Next 14.2.33 (App Router, JS). Per AGENTS.md, check `node_modules/next/dist/docs/` before coding.

| Step | Files |
|---|---|
| Page + metadata + canonical | `app/ai-ecosystem/page.js` (server component, static) |
| Content data (layers, phases, deliverables, FAQ, check logic) | `lib/aiEcosystem.js` |
| Interactive layer explorer | `components/ai-ecosystem/EcosystemLayers.js` (`'use client'`) |
| Readiness check | `components/ai-ecosystem/ReadinessCheck.js` (`'use client'`) |
| Hero stack visual | `components/ai-ecosystem/EcosystemStack.js` (CSS/SVG, no new dependencies) |
| Case-study proof | reuse `lib/clientStories.js` / `lib/data/case-studies.json` |
| Styles | namespaced `.aie-*` block in `app/globals.css` using existing tokens (`#1e3a5f` navy, cream sections, Fraunces display as in `HomeTraining.js`) |
| Scroll reveal | reuse existing `.reveal` + IntersectionObserver in `components/Scripts.js`; honour `prefers-reduced-motion` |
| Navigation | `components/Header.js` Services dropdown + `components/Footer.js` |
| Homepage teaser (optional) | small band in `app/page.js` linking to the page |
| SEO / discovery | add entry in `lib/discovery.js` + `lib/data/discovery-copy.json` (feeds sitemap, llms.txt); Service + FAQPage JSON-LD via `lib/structured-data.js` / `components/JsonLd.js` |

Build order: data file → static page with all sections → CSS → the two client components → nav/SEO wiring → preview check (desktop + mobile, console clean, reduced motion).

## 5. Originality guardrails

- All copy is written fresh from CodeSquad's services and data. No sentence is paraphrased from the reference.
- Different framework (5 layers + Map/Train/Connect/Measure), different hero device, different interactive (readiness check rather than a static rating table).
- Only real, already-published CodeSquad metrics. No borrowed "X hours saved" claim.
- Brand colors and type come from our site, not a cream/navy copy of theirs. Cream is used only where our site already uses it.

## 6. Decisions needed before build

1. **Route and name:** `/ai-ecosystem` ("AI Ecosystem", recommended) or `/services/ai-operating-system`.
2. **Engagement options:** package names, what's in each, and whether to show starting prices.
3. **Proof:** which 3–4 case studies to feature, and which of their metrics are approved for this page.
4. **Readiness check output:** go straight to `/inquiry`, or prefill the existing assessment (`lib/assessment.js`) with the answers.
