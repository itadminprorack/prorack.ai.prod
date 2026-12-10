# Product and keyword coverage: 10 December 2026

Goal: be found for every product, synonym and buyer question related to ProRack, not only the brand name. Search Console showed that non-brand searches ("mezzanine floor manufacturers in hyderabad", "multi tier mezzanine", "collapsible rack pallets", "heavy duty industrial storage racks", "guided aisle pallet racking") land on few pages or none, because only 8 of the 56 catalogue systems had their own page.

## New pages (11)

| Page | Main searches it targets |
| --- | --- |
| `double-deep-racking.html` | double deep racking, double-deep pallet racking, two-deep racking |
| `push-back-racking.html` | push back racking, pushback pallet racking, LIFO racking |
| `pallet-shuttle-racking.html` | radio shuttle racking, pallet shuttle, RF shuttle, satellite racking |
| `mobile-racking.html` | mobile racking, mobile compactor, compactor storage, mobile shelving |
| `asrs-racking.html` | ASRS, AS/RS, automated storage and retrieval system, unit load / mini load, VLM |
| `rack-clad-buildings.html` | rack-clad building, rack-supported building, clad-rack warehouse |
| `cold-storage-racking.html` | cold storage racking, cold room racks, freezer racking |
| `shelving-systems.html` | long span shelving, boltless shelving, heavy-duty shelving, industrial storage racks, bin racks |
| `specialised-storage-racks.html` | coil racks, sheet metal racks, tyre racks, die and mould racks, drum racks, cable drum racks |
| `stackable-nesting-racks.html` | stackable racks, nesting racks, collapsible rack pallets, post pallets, stillages |
| `best-storage-solutions-india.html` | best storage solutions in India, best racking company, top-rated racking supplier, racking cost in India, racks manufacturer in Hyderabad |

Each product page has a direct answer, an "Also called" line of synonyms, indicative specifications, how it works, when to choose it, alternatives, three FAQs with FAQPage markup, and a quotation button that preselects the product on the enquiry form. No prices, capacities or project claims were invented; figures are limited to what the site already publishes or standard engineering ranges marked as indicative.

## Changes to existing pages

- The 8 existing system pages gained an "Also called" line (for example "adjustable pallet racking (APR)", "guided aisle", "gravity flow", "steel mezzanine") and one link to a related new page.
- Design-code rows now match the product: EN 15512 applies to pallet racking only, so mezzanine floors, multi-tier shelving, cantilever racking, shelving, specialised racks and stackable racks now cite IS 800 and IS 1893 (a subset of the codes already published). Rack-clad buildings add IS 875 for wind.
- Photos that are illustrations rather than the exact system now say so in the caption.
- `solutions.html`: 44 catalogue entries now link to their page; the buyer's guide is listed with the other guides.
- `contact.html`: 8 new "Storage system" options for the new pages.
- Every page: "Pro Racks" added to the brand's alternate names (Search Console shows searches for "pro racks hyderabad"); the footer links the buyer's guide and says "View All Systems" instead of "View All 8 Systems".
- `sitemap.xml` (34 URLs), `llms.txt` and `llms-full.txt` list the new pages.

## Needs the owner

- **Confirm product facts** on the 10 new product pages with sales or engineering before publishing.
- **Regions served:** tell us the states and cities where ProRack has completed projects. One honest "Where we work" section can then target regional searches. We will not create one page per city, because search engines treat that as doorway spam.
- **Google reviews:** "best rated" and "top rated" results are ranked mainly on real Google Business Profile reviews. Ask satisfied customers to leave a review. Review stars cannot be added to the site's own code; Google ignores or penalises self-published ratings.
- **Real photos** of each product would replace the illustrative images.

## After publishing

1. `npm run indexnow` (or post only the new and changed URLs).
2. Bing Webmaster Tools: URL Submission for the 11 new pages.
3. Google Search Console: URL Inspection, then Request indexing for the 11 new pages, starting with the buyer's guide.

# Bing Webmaster Tools review: 10 December 2026

Site `https://prorack.ai/` is already verified in Bing Webmaster Tools (signed in with the IT admin Google account). Bing results also feed ChatGPT search and Microsoft Copilot.

## What Bing Webmaster Tools shows

| Report | Result | Meaning |
| --- | --- | --- |
| Search performance (since 23 Nov) | 28 clicks, 53 impressions, 52.8% CTR; homepage 39 impressions, company page 10, platform page 4 | Bing traffic is almost all brand searches. |
| Brand queries | "prorack ai" avg position 2.8, "prorack" 4.3, "prorack storage solutions" 2.3, "prorack racking india" 1.0, "prorack.ai" 1.0 | Found for the brand, but not yet first for "prorack" or "prorack ai". |
| Sitemaps | `sitemap.xml` read 5 Dec, Success, 22 URLs; resubmitted 10 Dec (now 23 URLs) | Working. |
| Indexing (URL Inspection) | Homepage and selective pallet racking indexed with no SEO/GEO issues; mezzanine floors, multi-tier shelving, both comparison guides and the new guide are "Discovered but not crawled" | Bing knows the pages but has not fetched them yet. Live URL test on mezzanine floors: "URL can be indexed by Bing", no SEO/GEO issues, 2 markup types found. Nothing on the site blocks Bing. |
| URL Submission | 16 URLs submitted 22–24 Nov; all 23 sitemap URLs submitted 10 Dec (100 per day quota) | Asks Bing to crawl the missing pages. |
| Backlinks | No data | Bing sees no links from other sites. This is the main reason pages wait to be crawled and the brand is not yet first. |
| Block URLs, crawl control | No blocks; default crawl rate | Correct. |
| AI Performance (beta) | No data yet | Copilot citations will appear here once pages are indexed. |
| Site Scan | Full scan of up to 100 pages started 10 Dec | Results are emailed to the IT admin mailbox. |
| Keyword research | "warehouse racking": 1.7K Bing impressions in 3 months worldwide, 18 from India | Bing search volume in India is small; Bing matters mainly because it feeds ChatGPT and Copilot. |

## Changes made from this data

- Titles over Bing's 70-character limit shortened, keeping every keyword: pallet racking guide (74 to 66 characters), rack-supported vs free-standing guide (71 to 69).
- Descriptions over Bing's 160-character limit shortened: architecture page (165 to 150), machines page (163 to 150).
- Every indexable page now has one H1, alt text on every image, a language, a canonical link, `index, follow` with full snippets, and is under 70 KB.

## Bing steps after each publish

1. Run `npm run indexnow` (Bing, Yandex and other IndexNow engines get the changed URLs within minutes).
2. In Bing Webmaster Tools, URL Inspection: inspect any new page and select Request indexing.
3. Check Site Explorer and AI Performance monthly.

## What only the owner can do for Bing (largest impact)

1. **Bing Places for Business**: import the Google Business Profile (same name, address, phone, prorack.ai). Bing local results and Copilot use it.
2. **Backlinks**: IndiaMART, TradeIndia, JustDial, LinkedIn company page, industry associations and customer case studies, each linking to https://prorack.ai. Bing currently sees none.
3. **LinkedIn and YouTube activity**: Bing uses social signals more openly than Google.

# Google Search Console review: 9 December 2026

Property `sc-domain:prorack.ai` (Domain property, verified owner: the IT admin Google account), data to 7 December 2026.

## What Search Console shows

| Report | Result | Meaning |
| --- | --- | --- |
| AI controls | Search generative AI: **Include** | Already eligible for AI Overviews and AI Mode. No change needed. |
| Generative AI features (beta) | 200 impressions, 7 clicks since 21 November; homepage 146, company page 46 | AI Overviews already cite prorack.ai, mostly for brand questions. |
| Sitemaps | `sitemap.xml` submitted 22 Nov, read 5 Dec, Success, 22 pages found | Working. |
| Page indexing | 23 indexed, 5 not indexed | Every real page is indexed. The 5 are correct exclusions: `contact.html?system=rack-clad`, `?system=asrs` and `?service=smartfit` (canonical to `contact.html`), and `www.prorack.ai/` and `/index.html` (redirect to the homepage). |
| Performance, 3 months | 119 clicks, 783 impressions, 15.2% CTR, average position 10.3 | Healthy for a site that is 3 weeks old in Google. |
| Product snippets | **14 invalid**: "Either offers, review or aggregateRating should be specified" | The 8 system pages and the solutions catalogue used Product markup without prices or reviews. Fixed below. |
| Breadcrumbs | 17 valid | Working. |
| HTTPS | 19 HTTPS, 0 non-HTTPS | Working. |
| Core Web Vitals | No data yet | Not enough Chrome visits yet. Lab test (PageSpeed Insights, mobile homepage, 9 Dec): Performance 98, Accessibility 99, Best Practices 100, SEO 100, LCP 1.9 s, CLS 0. |
| Manual actions, security issues | None | Clean. |
| Links | Still processing | Check again in a few days. |

Top searches (3 months): "prorack storage solutions" 134 impressions, 39 clicks, position 5.6; "prorack" 31 / 12 / 3.2;
"prorack hyderabad" 14 / 4 / 1.6; "prorack storage solutions hyderabad" 19 / 0 / 3.5; "prorack storage solutions india
private limited" 11 / 0 / 2.6; "mezzanine floor manufacturers in hyderabad" 25 / 0 / 45; "rack supported mezzanine vs
self supporting mezzanine" 12 / 0 / 30; "pallet rack mezzanine vs freestanding mezzanine" 12 / 0 / 21; "multi tier
mezzanine floor" 7 / 0 / 16. Google showed `mezzanine-vs-multi-tier-shelving.html` (92 impressions, position 31) for the
mezzanine comparison searches because no page answered them directly.

Live Google results from India on 9 December: prorack.ai is #2 for "prorack" and "prorack storage solutions", behind
prorackstorage.com (an unrelated company). It is not in the top 8 for "warehouse racking manufacturer in hyderabad"
(Maps listings, IndiaMART and JustDial lead) or "storage solutions" (IKEA, Godrej, Flipkart lead). The knowledge panel
for "prorack storage solutions" shows PRO RACKS HYDERABAD, a different shop, because ProRack has no Google Business Profile.

### Live Google baseline before this branch goes live (google.com, India, English, 9 December 2026)

Re-run these searches two and four weeks after the push and compare.

| Search | prorack.ai position | Ahead of prorack.ai |
| --- | --- | --- |
| prorack ai | 1 | |
| pro rack | 1 | |
| prorack hyderabad | 1 | |
| prorack mezzanine floor | 1 (3 of the top 4) | |
| prorack pallet racking | 1 | |
| prorack contact number | 1 and 2 | |
| roshan sudhir prorack | 1 | |
| prorack | 2 | prorackstorage.com (unrelated company) |
| prorack storage solutions | 2 | prorackstorage.com |
| prorack storage solutions india private limited | 2 | prorackstorage.com |
| warehouse racking manufacturer in hyderabad | not in top 10 | Maps listings, rackingsolutions.in, sahayracks.org, IndiaMART, prksteel.com |
| pallet racking manufacturer in hyderabad | not in top 10 | rackingsolutions.in, prksteel.com, sahayracks.org, JustDial |
| mezzanine floor manufacturers in hyderabad | not in top 10 | IndiaMART, donracks.com, kanishks.com, JustDial |
| rack supported mezzanine vs free standing mezzanine | not in top 10 | US and UK racking sites; the new guide is not live yet |
| storage solutions | not in top 10 | IKEA, Godrej, Flipkart, Muji (home storage) |
| storage solutions hyderabad | not in top 10 | Self-storage rental firms (renting space, not racking) |

## Changes made from this data

| Finding | Change |
| --- | --- |
| 14 invalid Product snippets | Product markup replaced with Service markup (`provider`, `serviceType`, `brand`, `areaServed`) on the 8 system pages and in the solutions catalogue list. Google only accepts Product markup with a price, reviews or ratings, and ProRack quotes per project. No prices or reviews were invented. |
| "prorack storage solutions" is the most-searched name, at position 5.6 | Homepage title is now "ProRack Storage Solutions \| Warehouse Racking Manufacturer, Hyderabad"; the description starts with the legal name "ProRack Storage Solutions India Pvt Ltd (ProRack AI)". Google shows the site name "ProRack AI" above the title from the WebSite markup. |
| Mezzanine comparison searches land on the wrong page at positions 20 to 35 | New buying guide `rack-supported-vs-free-standing-mezzanine.html`: answer first, comparison table, how to choose, five FAQs (pallet rack, self-supporting, structural and steel mezzanine are named as the same things). Linked from the mezzanine page, the mezzanine vs multi-tier guide, the solutions guide line, every footer, the sitemap and `llms.txt`. Uses only facts already published on the site. |
| "multi tier mezzanine (floor)" at positions 16 to 85 | Multi-tier shelving page: new FAQ "Is multi-tier shelving the same as a multi-tier mezzanine?" and description names it a shelving-supported, multi-tier mezzanine. |
| Mezzanine page | FAQ now names the alternative terms (self-supporting, structural steel, pallet rack mezzanine). |
| Generators | `generate-system-pages.mjs` and `generate-guide-pages.mjs` take a per-page `updated` date, so only changed pages get a new date. |

## Search Console steps after this branch is pushed live

1. **Sitemaps**: resubmit `https://prorack.ai/sitemap.xml`.
2. **URL Inspection, Request indexing** (in this order): `/`, `/rack-supported-vs-free-standing-mezzanine.html`, `/mezzanine-floors.html`, `/multi-tier-shelving.html`, `/mezzanine-vs-multi-tier-shelving.html`, `/company.html`, `/solutions.html`.
3. **Product snippets report, Validate fix**: Google recrawls the 14 items and clears the error once they no longer carry Product markup.
4. Run `npm run indexnow` for Bing and other IndexNow engines.
5. Two weeks later: Performance, filter Query contains "mezzanine" and "storage solutions" and compare positions with the numbers above.

## Monthly Search Console routine (about 20 minutes)

1. **Performance, last 28 days vs previous 28 days**: clicks, impressions, average position for brand queries (`prorack`) and non-brand queries (filter Query, Custom regex, does not match `pro ?racks?`).
2. **Queries with impressions but position 8 to 30**: these are the next page or FAQ to write. Long questions: filter Query, Custom regex `^(how|what|which|why|is|can|does|should)\b`.
3. **Generative AI features report**: which pages AI Overviews cite and whether clicks grow.
4. **Page indexing**: any new "Not indexed" reason other than the expected canonical and redirect URLs.
5. **Enhancements**: Breadcrumbs and any new structured data report stay at 0 invalid.
6. **Links** (once processed): which sites link to prorack.ai. Directory listings and supplier pages should start appearing.
7. **Messages**: act on any new issue email the same week.

## What Search Console cannot do (needs the owner)

1. **Google Business Profile** for ProRack Storage Solutions India Pvt Ltd at the Kothur factory address. It decides the map pack for "racking manufacturer in Hyderabad" and the brand knowledge panel, which today shows another business.
2. **IndiaMART, JustDial, TradeIndia** listings with the same name, address, phone and a link to prorack.ai: they hold the top organic places for local racking searches.
3. **Links from real partners and projects**: customers, steel suppliers, SmartFit Solutions and ProMec Integration linking to prorack.ai.
4. **Generic words** such as "storage" or "storage solutions" are mostly home-storage searches led by IKEA, Flipkart and Godrej; no site can be promised #1 there. The realistic targets are #1 for every ProRack name search and top places for racking, mezzanine and shelving buyer searches.

---

# Brand search, GEO and AEO update: 9 December 2026

Source material: the 78 most recent videos on The Edward Show channel (youtube.com/@buildinpublic, 6 November to 8 December 2026),
read through Agent Reach, plus Google's 1 December 2026 post "How to be heard within the AI search conversation" and its
guide to optimizing for generative AI features. The site already met most of that advice (static HTML, no AI-style em dashes,
answer-first product pages, comparison guides, matching FAQ text and markup), so this change only fills the gaps.

## Code changes

| Advice | Change |
| --- | --- |
| A detailed About page is the page AI Overviews and AI Mode cite most; title and H1 should read "About + brand" | Company page H1 is now "About ProRack". New visible "ProRack at a glance" table (`company.html#at-a-glance`): brand names and spelling, legal entity, CIN, GSTIN, group, heritage, what we do, address, leadership, design codes, service area, official website and profile, contact, and what ProRack is not connected with. Every fact was already published on the site. |
| Brand fact pages and explicit "we are / we are not" statements improve how accurately AI describes a brand | Same table; `llms.txt` links to it and notes the "Pro Rack" spelling. |
| AI tools and people guess `/about` | `/about`, `/about/`, `/about.html` and `/about-us` 301 to `/company.html` (server-app.mjs, with tests). |
| Keyword (and brand) at the start of the title, H1 and first sentence | Homepage H1 now starts "ProRack AI / Warehouse racking manufacturer in Hyderabad" (the existing eyebrow line moved inside the H1; looks the same). H1s on Solutions, Contact, Engineering and Execution now lead with the topic; the old taglines stay as the second line. |
| Google Favorites (replaces Preferred Sources) makes a site more likely to appear as a supporting link in AI Mode and AI Overviews for people who favourite it | Footer link on every page to `https://www.google.com/preferences/favorites?q=prorack.ai` (Google's no-JavaScript deeplink). |
| Consistent entity names | Organization `alternateName` adds "Pro Rack" on every page. |
| Freshness | `dateModified` and sitemap `lastmod` set to 2026-12-09 on the six edited pages. |

Not done on purpose: no new schema types (Ahrefs found adding schema did not raise AI citations), no mass location or
keyword-variant pages (Google's scaled content abuse policy), no invented prices, reviews, dates or project counts.

## Actions only the site owner can do (largest impact on brand searches)

1. **prorackglobal.com and prorackstoragesolutions.com**: both show Coming Soon (or do not respond). Owner decision, 9 December: both sites launch in a few weeks, so no redirect for now; searches showing prorack.ai meanwhile is fine.
2. **Google Search Console**: done on 9 December, see the review above (AI features already set to Include; sitemap already submitted).
3. **ChatGPT Business Hub**: claim ProRack at chatgpt.com/business-hub. It only credits mentions that link to prorack.ai.
4. **Cloudflare**: prorack.ai DNS is on Cloudflare; turn on "Search for Agents" (free toggle).
5. **Google Business Profile and Bing Webmaster Tools**: same legal name, address, phone and prorack.ai URL.
6. **Real photographs**: the homepage hero is labelled an AI-generated concept. Real factory, project and team photos are the strongest first-hand content for Google, Lens and AI Mode. Google warns that AI-generated headshots or invented people are deceptive.
7. **YouTube and LinkedIn**: post short factory and project videos with detailed, proofread descriptions (up to about 3,500 characters, linking to prorack.ai); a Peec AI study found AI retrievals rose 359% after descriptions were lengthened. Post on LinkedIn regularly, starting posts with the phrases you want to be known for. Add each official profile to `sameAs` once it exists.
8. **Listings with links**: IndiaMART, TradeIndia, JustDial and industry directories, each linking to prorack.ai with the same name and address.
9. **Buyer-intent pages next**: a racking price or cost-guide page is the most valuable missing page, but it needs real price ranges from the sales team.
10. **Review the "Digital Intelligence" pages** (platform, copilot, machines, operations, architecture, roadmap): they describe internal software rather than racking. If they are not offered to customers, consider moving them to a subfolder or removing them so they do not dilute the site's racking focus.

Limits: no ranking can be guaranteed, and Google decides which results show for a query. Brand searches for "ProRack" are
also shared with unrelated ProRack products, so the disambiguation work matters.

---

# Search visibility review: 25 November 2026

## Verified first-party findings

- Search Console URL Inspection says the homepage is indexed, crawl and indexing are allowed, the last recorded fetch succeeded on 22 November, and Google selected the declared https://prorack.ai/ canonical.
- A live URL test on 25 November passed: URL available to Google and page can be indexed.
- The three-month Performance view currently has only 21-22 November chart data: 36 impressions, 8 clicks, 22.2% CTR and average position 5.3. Visible queries are mostly branded. This is not the position for the generic Hyderabad manufacturer query and is not evidence of a penalty.
- The pasted third-party list is a research shortlist, not an audited ranking. Its omission of ProRack cannot establish a Google rank.
- The live www and HTTP addresses redirect successfully to the HTTPS apex. The prior www/Netlify failure is no longer reproducible.
- Browser and OAI-SearchBot user-agent probes receive 200. Simulated Googlebot/Bingbot requests from an unverified IP receive 403, but Google's actual live test succeeds. Do not disable bot protection based on spoofed user-agent tests.
- prorackglobal.com and prorackstoragesolutions.com currently show Coming Soon. Updating or redirecting those separately managed sites requires an explicit domain-specific plan; this change does not alter them.
- Hostinger's deployment page identifies itadminprorack/prorack.ai.prod as the production fork, currently at 651c7b1. Pushing only Devth97/prorack-ai does not establish a production deploy.

## Targeted homepage change

Make the legal company name, manufacturing role and full factory location visible in the existing approach section instead of leaving identity largely to metadata and FAQs. Add two useful buyer questions (local manufacturing and how to compare suppliers) with matching visible text and JSON-LD. Update only the homepage's modification date. No fabricated rankings, reviews, prices, certifications, project counts or acquisition claims are introduced.

## Remaining evidence and owner actions

- After publishing, request homepage indexing once, submit the deployed sitemap URLs through IndexNow, and record acceptance separately from indexing/ranking.
- Evaluate non-branded queries over subsequent Search Console reporting periods; current metrics are a baseline, not an improvement claim.
- Review the verified Business Profile and company listings for the same legal name, Dukes Industrial Park address, phone and prorack.ai URL. Do not overwrite account profiles without checking their current verified business details.
- Search Console also reports 13 Product snippet items missing offers/review/aggregateRating. This affects rich-result eligibility, not ordinary indexing. Do not invent a price or review to clear the report; review the intended structured-data strategy separately.

References: [Google AI search guidance](https://developers.google.com/search/docs/appearance/ai-features), [Hostinger crawler verification](https://www.hostinger.com/support/hostinger-cdn-search-engine-crawlers-and-seo/).

---

# ProRack SEO / AEO / GEO update: 22 November 2026

Goal: make https://prorack.ai the one clearly identified "ProRack" warehouse racking
entity for Google, Bing and AI answer engines (ChatGPT, Claude, Perplexity, Gemini,
Copilot), and retire signals pointing at the deleted Netlify deployment.

## Live-site findings (before this change)

| Finding | Effect |
| --- | --- |
| `www.prorack.ai` is a Cloudflare CNAME to `velvety-ganache-baf4e1.netlify.app` (the deleted Netlify site) | www returns a Netlify 404; search engines still associate the brand with Netlify. **DNS fix required, see below.** |
| Missing pages returned JSON 404 | Poor crawler and visitor experience |
| `/solutions`, `/solutions.html`, `/index.html` and `/` all returned 200 | Duplicate URLs split ranking signals |
| No `/favicon.ico` | No brand icon in Google results |
| Company page declared a different Organization name under the same `@id` as the homepage | Inconsistent entity for Knowledge Graph / LLMs |
| "ProRack" is shared with Pelican cases, WillScot, Proslat, vehicle racks and server cabinets | Brand query is ambiguous; needs explicit disambiguation |

## Code changes

- **server-app.mjs**: www to apex 301; `/index.html` to `/`; extensionless and trailing-slash URLs 301 to the canonical `.html`;
  real HTML 404 page (`404.html`, noindex); HSTS; serves favicon, manifest, `llms-full.txt`, IndexNow key and `BingSiteAuth.xml`; media cached for a day.
- **All pages**: favicon set, apple-touch icon, web manifest, theme colour, `max-image-preview:large` robots directive,
  `og:site_name`, `og:locale=en_IN`, `og:image:alt`, geo meta and a link to `llms.txt`.
- **JSON-LD**: one identical `Organization` entity on every page (legal name, alternate names, disambiguating description,
  logo ImageObject, address, areas served, `knowsAbout`, parent group, LinkedIn `sameAs`), plus `LocalBusiness`, `WebSite`
  and a `WebPage` / `AboutPage` / `ContactPage` node linked to them. Leadership `Person` entities on the company page.
- **Answer-engine content**: visible Q&A "What is ProRack AI?" and "Is ProRack AI related to other ProRack products?" on the
  homepage; four company questions on the company page; FAQ schema generated to match the visible text exactly.
- **llms.txt**: brand identity and disambiguation section, full leadership, hours. Build now also writes **llms-full.txt** (all page text).
- **robots.txt**: adds Claude-SearchBot, GoogleOther, Amazonbot, DuckAssistBot, MistralAI-User, CCBot, Applebot, DuckDuckBot.
- **sitemap.xml**: image sitemap entries, refreshed `lastmod`.
- **IndexNow**: key file in the root plus `npm run indexnow` to notify Bing/Yandex after each deploy.
- Checks: `npm test` (redirect + 404 tests), `npm run check` (identical Organization on every page, favicon/manifest/404 present).

## Dedicated storage system pages (23 November 2026)

Research showed each of the 8 systems had only ~90 words on one shared catalog page. Each now has its own
indexable page, generated by `scripts/generate-system-pages.mjs` (edit the data there, run the script, then
`npm run check`):

`selective-pallet-racking.html`, `wide-aisle-racking.html`, `vna-racking.html`, `drive-in-racking.html`,
`multi-tier-shelving.html`, `cantilever-racking.html`, `flow-racking.html`, `mezzanine-floors.html`.

Each page has an answer-first definition, a specifications table in visible HTML (only figures already
published in the catalog, labelled indicative), how it works, when to choose it, links to alternatives,
quotation checklist, three FAQs with matching FAQ markup, a dated "last updated" line, Product + Breadcrumb
JSON-LD, and the shared company identity. Catalog cards, footers, the sitemap (now 20 URLs) and `llms.txt`
link to them. No prices or new capacity claims were added; review the copy with the engineering team.

## Chrome modern-web-guidance pass

Applied the performance, HTML and security rules from
[GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) (Apache-2.0 / CC-BY 4.0):

- **LCP**: the hero photo on all 11 inner pages is a CSS background, which the browser finds only after
  `editorial.css` loads. Each page now preloads its hero with `fetchpriority="high"` (measured locally:
  fetch starts at ~50 ms instead of after the stylesheet). The homepage hero was already preloaded.
- **Social image**: the 2.4 MB PNG used for `og:image` and schema is replaced by a 181 KB 1200x630 JPEG with
  `og:image:width`/`height`, so link previews (WhatsApp, LinkedIn, Slack, AI tools) load reliably.
- **Security headers**: `Content-Security-Policy: frame-ancestors 'none'; object-src 'none'; base-uri 'self'`,
  `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Permissions-Policy` that keeps only the microphone
  (RackBot voice). HSTS deliberately omits `includeSubDomains` because `mail.prorack.ai` is a separate server.
- **404**: `Cache-Control: no-cache` instead of `no-store` (keeps back/forward cache working).
- Already compliant, unchanged: one `h1` per page, `lang`, viewport, width/height on every image, `loading="lazy"`
  only below the fold (checked in the browser), `defer` on the app script, skip link, no unused web fonts.

## Actions only the site owner can do (biggest ranking impact)

1. **Cloudflare DNS**: change `www` from the Netlify CNAME to `prorack.ai` (CNAME, proxied) or Hostinger's address, and add
   `www.prorack.ai` as an alias in Hostinger. Delete any other record pointing to `*.netlify.app`.
2. **Google Search Console**: add a *Domain* property for `prorack.ai` (DNS TXT in Cloudflare), submit `https://prorack.ai/sitemap.xml`,
   use URL Inspection to request indexing of `/`, `/solutions.html`, `/company.html`, `/contact.html`.
3. **Bing Webmaster Tools**: import from Search Console, submit the sitemap, then run `npm run indexnow`. Bing feeds ChatGPT search and Copilot.
4. **Google Business Profile**: create / verify "ProRack Storage Solutions India Pvt. Ltd." at the verified Dukes Industrial Park address with
   website `https://prorack.ai`, the same phone and hours. This is the main driver for local "racking manufacturer Hyderabad" results.
5. **Consistent citations (NAP)**: same name, address, phone and URL on LinkedIn, IndiaMART, TradeIndia, JustDial, Crunchbase,
   and the prorackglobal.com group site linking to prorack.ai. Add every verified profile URL to `sameAs` in the JSON-LD.
6. **Old Netlify URLs**: they disappear from Google as it recrawls and sees them gone; this cannot be forced for a site you no longer control.

---

# ProRack SEO changes — 14 October 2026

Scope: audit all 12 static pages, improve the existing site, and publish only to
the `prorackai.netlify.app` preview. Keep the `prorack.ai` holding page unchanged.
The preferred domain remains `https://prorack.ai` at the user's request.

## Implemented

| Observed issue | Change |
| --- | --- |
| Homepage canonical ended in `/index.html`, but sitemap and social URL used `/` | Use `/` consistently |
| Homepage title and introduction did not clearly identify the product and location | Name warehouse racking manufacturing and Hyderabad |
| Homepage navigation depended on JavaScript | Include the same static navigation fallback used by other pages |
| Homepage lacked direct buyer questions | Add three expandable answers and links to solutions and enquiries |
| Engineering and solutions FAQ schema described different answers from the page | Match the visible questions and answers exactly |
| Execution contained FAQ schema without visible FAQ content | Remove the unmatched markup |
| Homepage hours said Monday–Friday until 18:00; contact page says Monday–Saturday until 18:30 | Match the published contact page |
| Business coordinates conflicted across pages and were not verified | Remove precise coordinates; retain the consistent postal address |
| Organization and LocalBusiness used the same ID on different pages | Use a consistent LocalBusiness ID |
| Managing Director was labeled founder without supporting visible evidence | Remove the founder relationship; preserve visible leadership information |
| Custom racking schema claimed InStock without published prices | Remove the unsupported offers; keep the eight-product catalog |
| AI summary instructed answer engines to cite the company | Replace promotional instructions with scope and factual limitations; add the missing Copilot link |
| Sitemap dates did not reflect edited pages | Update only the six revised HTML pages |

## Validation

- `npm run check`: existing route, asset, fragment and enquiry-form checks plus
  the new SEO checks for all 12 pages.
- `npm run build`: rebuild the production files and `dist.zip`.
- `node scripts/check-seo.mjs dist`: verify the published build's canonical and
  sitemap URLs, social images, JSON-LD, business address/hours, and eight FAQ
  answers that match the HTML.
- `node scripts/check-build-cache.mjs`: verify generated asset references.
- Chrome: open the local homepage and expand its first buyer question.
- Ruflo diff risk review: low risk before deployment.

## Sources and limits

Applied the prioritization and evidence principles from
[OpenSEO's audit workflow](https://github.com/every-app/open-seo/blob/main/plugins/openseo/skills/seo-audit/SKILL.md)
and the technical, entity-clarity and direct-answer checklist from
[SNLabat's SEO/GEO/AEO skill](https://github.com/SNLabat/SEO-GEO-AEO-Skill/blob/main/SKILL.md).
These were used as reference workflows; OpenSEO was not installed or connected.
No paid keyword, ranking, backlink or first-party Search Console data was used.
No ranking or traffic increase is claimed.

The main domain currently serves an under-construction page, verified in Chrome.
Publishing changes on the preview does not update that domain. Search impact on
the main domain must wait until the full site is intentionally launched there.

FAQ markup is kept accurate for consumers that use it. It is not a promise of a
Google FAQ rich result. Google's current documentation records that feature's
removal and explains that `llms.txt` is not needed for Google Search:
[Search documentation updates](https://developers.google.com/search/updates).

Not assessed: Core Web Vitals field measurements, search indexing, query volumes,
backlinks, conversion data, and independent verification of existing engineering
claims. The existing contact details and technical claims remain owner-supplied.
