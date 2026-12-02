# GEO audit: causewaysoft.com

Audited 2 December 2026, from the source on `feature/motion` and the last local build in `dist/` (19 November 2026).

## What GEO is

**Generative Engine Optimisation (GEO)** is the work of getting your business found, quoted and recommended in AI-written answers: ChatGPT (with search), Google AI Overviews and AI Mode, Perplexity, Microsoft Copilot, Claude and similar tools.

SEO tries to rank a link. GEO tries to get the AI to **pick your page as a source and name you in its answer**. A question like _"Who can build a custom web app for my business in Belfast?"_ gets one paragraph back, and only a handful of businesses are named in it.

Most of these assistants work the same way. They run a web search (their own index, Bing or Google), fetch a few pages, pull passages from them, and write an answer with citations. So GEO depends on four things:

| Lever | Question the AI is effectively asking | What helps |
| --- | --- | --- |
| **Access** | Can I fetch and read this page? | Crawler access, static HTML, being indexed by Google and Bing |
| **Extractability** | Can I lift a clear, self-contained answer from it? | Plain-language summaries, good heading structure, FAQs, facts and numbers, structured data |
| **Entity clarity** | Do I know exactly who this business is? | Consistent name, founder, location and services across the site and the web; `Organization`/`Person` schema with `sameAs` links |
| **Corroboration** | Do other sources agree this business is good and relevant? | Reviews, directory listings, Google Business Profile, mentions, case studies, links |

Good SEO is most of the foundation. What GEO adds is a stronger focus on answer-shaped content, entity data and third-party mentions.

## Verdict

**The site can be optimised for GEO, and it is already well placed technically.** It is a static Astro site, so every page's content is in the HTML without JavaScript, and the `robots.txt` lets AI search bots in while keeping training crawlers out.

What is missing:

1. **Entity data.** There is no Organization, LocalBusiness or Person schema, and the founder is "Mateusz Cichy" on the home page but "Matthew" on blog posts.
2. **Answer-shaped content.** There is little that answers the questions buyers actually ask an AI, such as cost, timelines, process or comparisons.
3. **Off-site corroboration.** This is the biggest lever and it isn't in the codebase. AI answers that recommend local providers lean heavily on reviews and directory listings.

## Audit findings

### What's working

- **Static, server-rendered HTML.** Headings, copy and FAQs are all in the HTML response. AI fetchers mostly don't run JavaScript, so this matters a lot.
- **Training and retrieval are kept apart in `robots.txt`** ([public/robots.txt](../public/robots.txt)). Training crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended…) are blocked. Agents that fetch pages to answer a user (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User, Googlebot, Bingbot) fall under `User-agent: *` and are allowed. Blocking Google-Extended does **not** remove the site from AI Overviews, which use Googlebot.
- **Each page has its own title, description, canonical and Open Graph tags** (built output checked).
- **FAQPage JSON-LD on both service pages** ([FaqList.astro](../src/components/home/FaqList.astro)). The Q&A is in the visible HTML as well, which is what matters most.
- **Clear positioning.** "Independent software studio in Belfast", two named services, and a named founder with credentials. That is exactly the kind of fact an AI repeats.
- **An XML sitemap and RSS feed** are generated.

### Gaps, by impact

| # | Finding | Where | Impact |
| --- | --- | --- | --- |
| 1 | **No Organization / ProfessionalService / Person / WebSite schema anywhere.** The only JSON-LD is FAQPage. AI systems and Google's Knowledge Graph have no structured statement of who CausewaySoft is, where it is, who runs it or which profiles belong to it (`sameAs`: LinkedIn and others). | [Layout.astro](../src/layouts/Layout.astro) | High |
| 2 | **Inconsistent author entity.** Blog posts are by `author: Matthew`; the home page founder is "Mateusz Cichy". There is no author page and no link between the two. This weakens E-E-A-T and entity matching. | `src/data/post/*` frontmatter, [BlogPostPage.astro](../src/components/home/BlogPostPage.astro) | High |
| 3 | **Email and phone only appear with JavaScript on.** The contact page shows "Shown when JavaScript is on". Crawlers and AI fetchers therefore see no contact details (no NAP: name, address, phone). This is a deliberate anti-spam measure, so it is a trade-off (see task B4). | [contact.astro:146-150](../src/pages/contact.astro) | Medium–High |
| 4 | **No answer-first summary on the home page.** The H1 is "Software, built like the Giant's Causeway." and the lede is short fragments. That works well as brand copy, but an AI looking for "what does this company do, for whom, where" has to piece it together. There is no plain, quotable paragraph. | [HomeHero.astro](../src/components/home/HomeHero.astro), [index.astro](../src/pages/index.astro) | Medium |
| 5 | **Little content that matches buyer questions.** The four blog posts (last one 19 Feb 2026) are: one Astro tutorial (aimed at developers, not buyers), one grants post, and two on accessibility and the Children's Code. Nothing answers "how much does a website/web app cost in NI", "how long does an MVP take", "website vs web app", "Shopify vs custom" or "how to choose a developer in Belfast". These are the prompts that make AI answers name local providers. | `src/data/post/` | High |
| 6 | **Little proof.** Two portfolio projects, no testimonials, no client quotes, no measured outcomes, no price guidance. AIs prefer to cite specific, checkable facts such as "MVP in 8 weeks" or "Lighthouse 100" or "from £X". | [index.astro](../src/pages/index.astro), service pages | Medium–High |
| 7 | **Heading hierarchy skips levels.** On the service pages the H1 is followed directly by H3s, with no H2 in between. Clean H1→H2→H3 outlines make it easier to split a page into passages and pull answers from them. | [websites.astro:253-300](../src/pages/services/websites.astro), [web-applications.astro:210-243](../src/pages/services/web-applications.astro) | Medium |
| 8 | **No About page.** The founder story only exists as a section of the home page. A dedicated `/about` page, with a `Person` entity linked to the company, is what assistants fetch for "who is behind X". | — | Medium |
| 9 | **No Service, BlogPosting or BreadcrumbList schema.** Blog posts have no `datePublished`/`dateModified`/`author` in structured data, and no visible "updated" date. Freshness is a strong citation signal. | [BlogPostPage.astro](../src/components/home/BlogPostPage.astro) | Medium |
| 10 | **Sitemap housekeeping.** `robots.txt` has no `Sitemap:` line. The sitemap lists 14 `/blog/tag/*` pages that are set to `noindex` (a mixed signal), and it has no `lastmod` values. | [robots.txt](../public/robots.txt), [astro.config.ts](../astro.config.ts) | Low–Medium |
| 11 | **Crawler policy edge cases.** `Amazonbot` is blocked, which also removes the site from Alexa and Amazon's assistant answers (a small audience for a B2B studio, so low priority). `noai, noimageai` is a non-standard robots value. It is harmless but sits next to a second `robots` meta tag. | [robots.txt](../public/robots.txt), [CommonMeta.astro](../src/components/common/CommonMeta.astro) | Low |
| 12 | **No `llms.txt`.** This is an emerging convention: a Markdown index of the site for LLMs. There is little evidence yet that the major assistants use it, but it costs almost nothing. | `public/` | Low |
| 13 | **No measurement.** Nothing tracks AI referrals or whether CausewaySoft shows up in AI answers. `googleSiteVerificationId` is `false` in config (Search Console may be verified by DNS instead, so check this). | [config.yaml](../src/config.yaml) | Medium (you can't improve what you can't see) |
| 14 | **Off-site footprint unknown or thin.** The only profile linked is LinkedIn. This could not be audited from the codebase: Google Business Profile, Bing Places, Clutch, GoodFirms, DesignRush, Invest NI and local business directories, and reviews. For "best X in Belfast" prompts this usually matters more than anything on the site itself. | off-site | High |

## Task breakdown

Effort: **S** ≈ under 2 h, **M** ≈ half a day to a day, **L** ≈ several days or ongoing.

### Phase A: Technical foundations (in code, about 1–2 days)

| Task | Effort | Detail |
| --- | --- | --- |
| A1. Site-wide entity JSON-LD | M | New `src/components/common/SchemaOrg.astro` in `Layout.astro`, outputting an `@graph` with `Organization` + `ProfessionalService` (name, url, logo, description, `areaServed`: Belfast / Northern Ireland / UK, `address` at locality level, `founder`, `sameAs`: LinkedIn plus every profile from C1), `Person` for Mateusz Cichy (jobTitle, `alumniOf` Queen's University Belfast, `worksFor`, `sameAs` personal LinkedIn), and `WebSite`. Use stable `@id`s (`https://causewaysoft.com/#org`, `/#founder`). |
| A2. `Service` schema on service pages | S | One `Service` per page with `provider` → `#org`, `serviceType`, `areaServed`, and `hasOfferCatalog` listing the sub-services already in the page data. |
| A3. `BlogPosting` + `BreadcrumbList` on posts | S | headline, `datePublished`, `dateModified` (from `updateDate`), `author` → `#founder`, image. Show an "Updated" date when one is set. |
| A4. Fix the author entity | S | Change post frontmatter `author` to "Mateusz Cichy" (or a short alias that resolves to the same person) and link the byline to `/about`. |
| A5. Heading outline on service pages | S | Add real H2s for each section (they can keep their current look), so the outline is H1 → H2 → H3. |
| A6. Sitemap and robots housekeeping | S | Add `Sitemap: https://causewaysoft.com/sitemap-index.xml` to `robots.txt`. Filter `/blog/tag/` out of `sitemap()`. Add `lastmod`. |
| A7. Review crawler policy | S | Decide on Amazonbot. Keep the training blocks if that is your stance (they don't hurt GEO). Document the reasoning in `robots.txt`. Merge the two robots meta tags. |
| A8. `llms.txt` | S | `public/llms.txt`: a one-paragraph summary, services, founder, location, and links to the key pages, with optional Markdown versions of them. |

### Phase B: On-site content for AI answers (about 1–2 weeks)

| Task | Effort | Detail |
| --- | --- | --- |
| B1. Answer-first summary on key pages | S | Add a literal 40–60 word paragraph near the top of the home and service pages, e.g. "CausewaySoft is an independent software studio in Belfast, Northern Ireland, run by engineer Mateusz Cichy. It designs and builds business websites, e-commerce sites and custom web applications (SaaS MVPs, PWAs, internal tools, AI features) for businesses across the UK and Ireland." It can sit below the brand hero, so the hero stays as it is. |
| B2. `/about` page | M | Founder story, credentials, how you work, location, the `Person` entity, links to profiles. Link it from the header/footer and from bylines. |
| B3. Price and timeline guidance | M | "From £X" ranges or typical budget bands, plus typical timelines per service, on the service pages and in the FAQs. This is the single most-asked buyer question, and AI answers cite specific figures. |
| B4. Contact details crawlers can read | S | Either show a plain phone number or address (accepting some spam), or at least put `email`/`telephone`/`contactPoint` in the JSON-LD. Spam harvesters read that too, so it is your call. At minimum, make "Belfast, Northern Ireland" plus a booking link part of the entity. |
| B5. Deeper case studies | M per study | Turn the two projects into pages: client, problem, what was built, stack, timeline, a measurable result, and a client quote. Add new work as it ships. |
| B6. Testimonials | S (once collected) | Short attributed quotes on the home and service pages. If you have real reviews, `Review` markup can be added under the services. Don't self-mark-up ratings. |
| B7. Buyer-question articles | L (ongoing, ~2/month) | Examples: "How much does a website cost in Northern Ireland in 2027?", "Website vs web app: which does your business need?", "How long does it take to build an MVP?", "Custom software vs off-the-shelf SaaS for small businesses", "Funding for a web project in NI (Invest NI / DTFF)" (update the existing post), "What 'AI-enhanced website' actually means". Put the answer first, use H2s phrased as questions, end with a short FAQ, and link internally to the service page. |
| B8. Refresh existing posts | S each | Add `updateDate` and check the facts. Reframe the Astro tutorial or link it to the web-apps service. Update the grants post's dates and eligibility, since timely funding content is often cited. |

### Phase C: Off-site corroboration (ongoing, highest leverage for local prompts)

| Task | Effort | Detail |
| --- | --- | --- |
| C1. Claim and complete profiles | M | Google Business Profile, Bing Places (Bing feeds ChatGPT and Copilot), Apple Business Connect, Clutch, GoodFirms, DesignRush, the LinkedIn company page, and NI or Belfast business directories (Belfast Chamber, Invest NI supplier listings if eligible). Use the same name, description, location and URL everywhere. Add each to `sameAs`. |
| C2. Reviews | L (ongoing) | Ask every past and future client for a Google review and a Clutch review. Review volume and wording ("built our web app in Belfast…") feed straight into local AI recommendations. |
| C3. Mentions and links | L (ongoing) | Guest posts or interviews in NI tech or business press, podcasts, "built by CausewaySoft" credits on client sites, case-study links from clients, and talks or meetups. Unlinked mentions still count for entity corroboration. |
| C4. Founder footprint | S | Make the personal LinkedIn headline and about section match the site (name, role, CausewaySoft, Belfast). Publish occasional posts linking back to the articles. |

### Phase D: Measurement (set up once, review monthly)

| Task | Effort | Detail |
| --- | --- | --- |
| D1. Search Console + Bing Webmaster Tools | S | Verify both and submit the sitemap. Bing matters disproportionately for GEO. |
| D2. AI referral tracking in GA4 | S | A channel group or exploration for referrers `chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `gemini.google.com`, `claude.ai`, and similar. |
| D3. Prompt panel | S setup, S/month | A fixed list of about 15 prompts (e.g. "web developer Belfast", "who can build a SaaS MVP in Northern Ireland", "custom web app developer NI"), run monthly in ChatGPT, Perplexity, Google AI Mode and Copilot. Record whether CausewaySoft is mentioned or cited and which sources are. Competitors' cited sources tell you where to get listed. |

## Suggested order

1. **This week (in code):** A1, A4, A6, A5, B1, then D1–D2. These are cheap and turn on the entity signals.
2. **Next 2–4 weeks:** C1, B2, B3, B4, A2, A3, A8, and start C2 (reviews).
3. **Ongoing:** B7 articles (~2/month), B5 case studies as work ships, C2/C3, and the D3 monthly prompt check.

## Caveats

- GEO is young and the assistants change how they pick sources often. Anything sold as a GEO-specific trick (keyword-stuffed "AI pages", hidden text aimed at LLMs) is risky and short-lived. The tasks above are also good SEO and good for human buyers.
- Your choice to block AI *training* is compatible with GEO. Unblocking GPTBot, ClaudeBot or Google-Extended isn't needed to appear in AI search answers.
- This audit checked the built output from 19 November. Run `npm run build` and spot-check `dist/` after changes.
