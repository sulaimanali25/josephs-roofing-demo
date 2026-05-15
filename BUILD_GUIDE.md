# BUILD_GUIDE.md

Per-prospect iteration guide for the WaveSignal demo site.

This template is the **honest tradesman landing page** — a single-page, conversion-focused site shown to UK trade prospects (roofers, plumbers, electricians, builders) as proof of what a modern site looks like. One repo per prospect, one Vercel project per prospect.

---

## 1. System overview

**Stack**
- React 19 + TypeScript
- Vite + TanStack Start (single route, `/`)
- Tailwind CSS v4 (semantic CSS variables in `src/styles.css`)
- lucide-react icons
- Locally hosted images in `public/images/`
- Deployed as a pre-rendered static SPA on Vercel

**Where prospect data lives** — `src/config/prospect.ts`. One typed `ProspectConfig` object. Editing this file changes the entire page.

**Where the design lives — DO NOT edit per prospect**
- `src/routes/index.tsx` — section layout, JSX structure, Tailwind classes
- `src/routes/__root.tsx` — `<head>` shell, font loading, error/404 pages
- `src/styles.css` — colour palette (off-white `#FAFAF7`, charcoal `#1A1A1A`, terracotta `#C8511C`, slate grey `#3F4A52`), gradient background, noise texture
- `public/images/*` — documentary photographs (reuse for any UK roofer; swap for other trades)

Voice, copy patterns, CTA wording, form fields, and photographic aesthetic are proven. Don't redesign per prospect — only swap data.

---

## 2. Page anatomy

In top-to-bottom render order, with the config fields that drive each section:

1. **Sticky top bar** — Business name, "since YYYY" suffix, 5.0 Google badge, tappable phone.
   Driven by: `business.displayName`, `business.establishedYear`, `location.primaryCity`, `contact.phoneDisplay`, `contact.phoneE164`.

2. **Hero** — Split layout: eyebrow + headline + subhead + gold-stars trust row + 2 CTAs + 3 trust bullets on the left; documentary photo on the right.
   Driven by: `hero.*`, `reviews.starRatingLine`, `reviews.googleSearchUrl`, `contact.*`.

3. **Services grid** — Six cards, each with a 16:9 photo + title + description + "Free quote within 24 hours" footer.
   Driven by: `services.*`.

4. **How it works** — Three numbered steps with circular thumbnail photos.
   Driven by: `howItWorks.*`.

5. **Reviews** — Eyebrow aggregate line + heading + 5 verbatim Google reviews in a horizontal carousel (mobile) / 3-column grid (desktop). Each review has gold stars, the quote, reviewer name, suburb, Google badge.
   Driven by: `reviews.*`.

6. **Coverage area** — Two-column: prose describing the working area + suburb list on the left; SVG map with labelled points on the right. Faint atmospheric photo behind.
   Driven by: `coverage.*`, `location.*`.

7. **Lead capture form** — Heading + Name, Mobile, Postcode, Problem (textarea), 3 urgency radio options, submit. Slate-overlay photo background.
   Driven by: `leadForm.*`, `contact.*`.

8. **FAQ** — Six `<details>` disclosures.
   Driven by: `faq.*`.

9. **Final CTA strip** — Big serif sentence with the operator's first name + clickable phone. Sunset photo + terracotta multiply overlay.
   Driven by: `finalCta.*`, `business.operatorFirstName`, `contact.*`.

10. **Footer** — Three columns: business + legal blurb, service list (mirrors services grid), get-in-touch (phone + contact line + region line). Copyright row below.
    Driven by: `footer.*`, `business.displayName`, `services.items`, `contact.*`.

11. **Sticky mobile call button** — Floating terracotta pill at bottom-right on mobile only.
    Driven by: `stickyCallLabel`, `business.operatorFirstName`, `contact.*`.

---

## 3. The `ProspectConfig` schema

Walkthrough of every field in `src/config/prospect.ts`. Field path on the left, what it controls on the right.

### `business`
| Field | Where it appears | Format / example |
|---|---|---|
| `displayName` | Top bar, footer header, copyright | Short trading name, e.g. `"James Lucas Roofing"` |
| `legalName` | Footer legal blurb | Full registered name, e.g. `"James Lucas Building & Roofing Services Ltd"` |
| `operatorFirstName` | Hero primary CTA, final CTA, sticky button | `"James"` |
| `establishedYear` | Top bar "since YYYY", trust bullet "Established YYYY" | Number, e.g. `2002` |
| `companiesHouseNumber` | Footer legal blurb | `"04590095"` (look up at find-and-update.company-information.service.gov.uk) |
| `registeredAddress` | Footer legal blurb | `"19 Crimicar Lane, Fulwood, Sheffield S10 4FA"` |

### `contact`
| Field | Where | Format |
|---|---|---|
| `phoneDisplay` | Everywhere a phone number is rendered | UK-formatted with spaces, e.g. `"07764 940 522"` |
| `phoneE164` | All `tel:` href values | E.164 with `+44`, e.g. `"+447764940522"` |

### `location`
| Field | Where | Format |
|---|---|---|
| `primaryCity` | Top bar suffix, Reviews heading | `"Sheffield"` |
| `regionTagline` | Hero eyebrow, footer region line | Dot-separated, e.g. `"Sheffield · Derbyshire · Peak District"` |
| `baseLocation` | Coverage description (referenced in prose) | `"Fulwood"` |
| `suburbs` | Comma-joined line under coverage description | Array of 8–12 suburbs |
| `coverageDescription` | First paragraph of Coverage section | Full sentence prose |
| `noCalloutLine` | Bolded short line under coverage description | One sentence |
| `farAfieldNote` | Trailing sentence after no-callout line | One sentence |
| `mapAriaLabel` | SVG aria-label | `"Map of Sheffield and surrounding area"` |
| `mapPoints` | Labelled points plotted on the SVG map | Array of `{ x, y, label, primary?, italic? }` — see below |

**Coverage map coordinates** — The map SVG is a fixed 400×400 viewbox with a soft blob outline. Place primary city (`primary: true`) in the centre around `x:200, y:200`. Other towns radiate outward. Tweak coordinates visually with the dev server until labels don't overlap. Italicise region labels (e.g. national parks) with `italic: true`.

### `reviews`
| Field | Where | Notes |
|---|---|---|
| `aggregateLine` | Eyebrow above Reviews heading | Free-form; mention every platform the prospect has reviews on |
| `starRatingLine` | Hero next to gold stars | Short, e.g. `"Rated 5.0 across 22+ Google reviews"` |
| `heading` | Reviews section H2 | Mention primary city for SEO |
| `subhead` | Under Reviews heading | One sentence framing the consistency of the reviews |
| `googleSearchUrl` | Both "Read on Google" links | Full URL — Google search for the business name + city |
| `items` | The 5 review cards | Each `{ text, reviewerName, suburb }` |

**Reviews must be verbatim from real public sources.** Lift from Google, Yell, Cylex, Rated People, Trustpilot — wherever the prospect has them. Real first names + last initial. Real suburbs. No edits. No fabrication, ever. If the prospect has fewer than 5 public reviews, use however many they have — never invent.

### `hero`
| Field | Where |
|---|---|
| `eyebrow` | Small uppercase line above headline |
| `headline` | Big serif H1 |
| `subhead` | Paragraph under headline |
| `ctaPrimary` | Primary terracotta CTA — convention: `"Call {firstName} — {phone}"` written out (no tokens) |
| `ctaSecondary` | Bordered secondary CTA that scrolls to `#callback` |
| `trustBullets` | Three short trust bullets — first item renders bare, rest get a `· ` separator prefix |
| `image` | Hero photo path under `/public` |
| `imageAlt` | Hero photo alt text |

### `services`
| Field | Where |
|---|---|
| `heading` | Section H2 |
| `subhead` | Section subhead — mention years in trade + style |
| `quoteNote` | Footer note on every card, e.g. `"Free quote within 24 hours."` |
| `items` | Exactly 6 cards. Each `{ title, desc, img, alt }` |

For a non-roofing trade, replace `items` entirely with relevant services (boiler service, fuse-board upgrade, kitchen install, etc.) and swap `img` paths to new images.

### `howItWorks`
| Field | Where |
|---|---|
| `heading` | Section H2 |
| `steps` | Exactly 3 steps. Each `{ number, img, alt, title, body }` |

The 3-step structure ("you call → I diagnose with photos → I do the work and prove it's done") is the proven pattern for any tradesman. Keep the rhythm; swap the trade-specific verbs.

### `coverage`
| Field | Where |
|---|---|
| `heading` | Section H2 |
| `image` | Atmospheric background photo (sits behind a 88% off-white overlay) |
| `imageAlt` | Background photo alt text |

Coverage prose, suburbs list, and map points live under `location` because they're spatial data, not section copy.

### `leadForm`
| Field | Where / format |
|---|---|
| `heading` | Form H2 — invites them to describe the problem |
| `subhead` | One-line note about all fields being required |
| `submitLabel` | Submit button text |
| `successHeading` | Shown after submission |
| `successBody` | Body shown after submission |
| `replyNote` | Note under submit button. Use `{phone}` token where the linked phone should appear. |
| `urgencyOptions` | Three radio options. **The first option must match the trade** (e.g. `"It's leaking right now"` for roofers, `"There's water everywhere"` for plumbers, `"No power at all"` for electricians) |
| `problemPlaceholder` | Textarea placeholder — a plausible example complaint |
| `image` | Background photo path |
| `imageAlt` | Background photo alt text |

The form has no backend wired. See "Known limitations" at the end of this guide.

### `faq`
| Field | Where |
|---|---|
| `heading` | Section H2 |
| `items` | Six `{ question, answer }` pairs |

The proven six questions to keep are: turnaround, quotes free or not, insurance, small jobs vs big, written prices, coverage area. Trade-specific answers, same structural questions.

### `finalCta`
| Field | Where / format |
|---|---|
| `headline` | Big serif sentence. Use `{firstName}` and `{phone}` tokens. Phone segment auto-becomes a clickable link. |
| `subline` | Short paragraph under headline |
| `image` | Sunset/golden-hour photo path |
| `imageAlt` | Photo alt text |

### `footer`
| Field | Where |
|---|---|
| `legalBlurb` | Under business name. Companies House number + registered address. |
| `contactLine` | One-liner in the Get-in-touch column, e.g. `"Ring or text — both fine."` |
| `regionLine` | Region line in Get-in-touch column |
| `copyrightLine` | Bottom row — copyright + insurance + guarantee statement |

### `stickyCallLabel`
Format string for the floating mobile call button. Use `{firstName}` and `{phone}` tokens. Example: `"Call {firstName} — {phone}"`.

### `meta`
| Field | Where |
|---|---|
| `title` | Browser tab + search engine listing title |
| `description` | SEO meta description |
| `ogTitle` | Open Graph title (rich link previews) |
| `ogDescription` | Open Graph description |

---

## 4. Per-prospect iteration workflow

Step-by-step recipe for spinning up a new prospect site:

### 4.1. Verify prospect fit
The prospect must either have **no website at all** or a **visibly outdated brochureware site**. Confirm by Googling the business name and clicking through. If they already have a modern, conversion-focused site, skip them — the demo loses its impact.

### 4.2. Gather data
Open the prospect's public profiles and harvest every field listed in `ProspectConfig`. Sources, in order of priority:

1. **Google Business Profile** — phone, address, services, reviews (this is the gold mine — copy the top 5 reviews verbatim with real first-name + last-initial + suburb)
2. **Yell, Cylex, Rated People, Trustpilot** — fallback for reviews if Google is thin
3. **Companies House** (find-and-update.company-information.service.gov.uk) — legal name, company number, registered office, year incorporated
4. **The prospect's existing website** if any — services, photo references, voice clues
5. **Local knowledge / Google Maps** — suburbs they cover, base location

> **Reviews must be verbatim from real public sources with real reviewer names and suburbs. No fabricated reviews under any circumstances.** If a review uses British spelling, keep it. If it's typo'd, keep it. Authenticity is the whole point.

### 4.3. Duplicate the repo
On GitHub:
1. Open this repo's page → `Use this template` → `Create a new repository` (or fork → rename)
2. Name it `<prospect-slug>-demo`, e.g. `smith-roofing-demo`, `bristol-plumbers-demo`
3. Keep the repo public (Vercel free tier likes public repos best)

### 4.4. Clone and edit
```sh
git clone git@github.com:<you>/<prospect-slug>-demo.git
cd <prospect-slug>-demo
npm install
```
Edit **only** `src/config/prospect.ts`. Fill in every field from the data you gathered in step 4.2.

For a UK roofer prospect: leave `/public/images/` alone — the existing photo set is reusable.

For a different trade or visibly non-British setting where slate roof imagery would look odd, swap the relevant images. See section 6 below.

### 4.5. Verify locally
```sh
npm run dev
```
Open the local URL. Work through the pre-send QA checklist (section 5). Don't skip the global search step.

### 4.6. Push to GitHub
```sh
git add src/config/prospect.ts public/images/
git commit -m "config: <prospect business name>"
git push origin main
```

### 4.7. Deploy to Vercel
The fastest path mirrors what was done for `james-lucas-roofing-services.vercel.app`:

1. `npm run build` (produces `dist/client/` + a Cloudflare worker SSR bundle)
2. In a separate terminal: `npx wrangler dev --config dist/server/wrangler.json --port 8787` (no Cloudflare auth needed for `dev`)
3. `curl -s http://localhost:8787/ -o dist/client/index.html` (pre-renders the page to a static HTML)
4. Kill `wrangler dev`
5. `cp vercel.json dist/client/vercel.json`
6. `cd dist/client && vercel deploy --yes --prod`
7. Vercel will prompt to create a new project. Name it `<prospect-slug>`.
8. The resulting `https://<prospect-slug>.vercel.app` URL is what you send in the SMS.

> If the prospect closes and you want to retire the `*.vercel.app` URL in favour of their real domain, attach a custom domain to the Vercel project via the dashboard.

---

## 5. Pre-send QA checklist

Before sending the SMS with the demo URL, verify on the deployed site:

- [ ] **Hero phone number is tappable on mobile** and matches the prospect's actual number. Open the live URL on your phone, tap the number, confirm the dialler opens with the right digits.
- [ ] **Coverage area** mentions their real region and suburbs — not Sheffield/Fulwood/Peak District unless they're literally in those.
- [ ] **Every review is verbatim** from a real public source with a real reviewer name. Click through to the source (Google profile, Yell page) and cross-check.
- [ ] **No leftover Sheffield-specific strings.** Global search the deployed page source for `"Sheffield"`, `"James"`, `"Lucas"`, `"Fulwood"`, `"Crimicar"`, `"07764"`. Should all return zero matches if you've fully swapped the config.
- [ ] **Mobile renders cleanly at 380px width.** Open Chrome DevTools, set the device to iPhone SE (375px) or similar. Scroll the whole page. No horizontal scroll. No overlapping text. Form is usable.
- [ ] **Sticky mobile call button appears and works** at viewports under 768px. Tapping it opens the dialler.
- [ ] **Page loads in under two seconds on 4G.** Use Chrome DevTools → Network tab → Slow 4G throttle. Time to first contentful paint should be under 2s.
- [ ] **All images render.** Open the page, scroll top to bottom. No broken icons, no greyboxes, no Vercel placeholders. Open DevTools Network tab, filter to Img — every request should be 200.

---

## 6. What NOT to change per prospect

These are proven. Don't redesign them per prospect.

- **Voice** — first-person, plain-spoken, slightly old-school British tradesman. ("Job's job." "Sorted properly." "Ring me.")
- **Colour palette** — off-white background `#FAFAF7`, charcoal text `#1A1A1A`, terracotta CTA `#C8511C`, slate-grey secondary `#3F4A52`. Defined in `src/styles.css` as CSS variables.
- **Section structure** — top bar → hero → services → how it works → reviews → coverage → form → FAQ → final CTA → footer. The order is intentional (build credibility, then show the work, then close).
- **CTA wording pattern** — `"Call {firstName} — {phone}"` for primary, `"Request a callback"` for secondary. These compete on every site for conversion testing and this pair wins.
- **Form fields** — Name, Mobile, Postcode, Problem (textarea), 3 urgency radios. Don't add fields (kills conversion). Don't remove fields (the postcode + urgency are the speed-to-lead routing inputs).
- **Photographic style** — documentary, candid, slightly imperfect. No men-in-hard-hats-thumbs-up. No AI-generated images. No overly polished commercial photography. No Americana.

---

## 7. When to change images

**Same trade, same country (UK roofer)** — reuse the existing `/public/images/` set. Slate roofs, brick chimneys, Victorian terraces all read correctly across the UK.

**Different trade or visibly different setting** — swap images. Download new ones following the same documentary aesthetic rules:

- Pexels (https://pexels.com) and Unsplash (https://unsplash.com) are the primary sources — free for commercial use, no attribution required. Pexels often has better documentary UK content.
- Search for trade-specific subjects: `plumber repairing tap`, `electrician fuse box`, `british kitchen install`. Add `british` or `uk` to nudge results toward realistic UK contexts.
- Same aesthetic rules apply: no thumbs-up tradesmen, no AI generations, no slick commercial photography, no Americana. Prefer candid working shots, real architectural details, slightly imperfect framing.
- Filename convention is `<section>-<short-noun>.jpg`. Match what's in the existing config:
  - `hero-<noun>.jpg` (vertical-friendly composition)
  - `service-repairs.jpg`, `service-reroof.jpg`, etc. (16:9 friendly)
  - `step-1-phone.jpg`, `step-2-diagnose.jpg`, `step-3-finished.jpg` (square-friendly for circular crops)
  - `coverage-rooftops.jpg`, `form-bg-slate.jpg`, `cta-bg-roof-sunset.jpg` (large landscape backgrounds)
- Target ~1600px wide, JPEG, quality 80. The Pexels URL pattern: `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80`
- Drop into `public/images/`. Update the matching `img` and `alt` fields in `prospect.ts`.

---

## 8. Known limitations

- **Lead capture form has no backend.** The submit handler in `src/routes/index.tsx` flips a local `submitted` flag and shows the success screen. There's a `// TODO: connect to webhook` comment there. For practice-loop prospects this is fine — the SMS-then-call is the actual conversion mechanism, not the form. **If a prospect closes and pays, wire the form to a Speed-to-Lead webhook before going live.** The webhook should fire to your n8n flow with `{ name, phone, postcode, problem, urgency, prospectSlug }` and trigger the SMS + Slack notification.

- **Favicon is not set.** The browser tab shows a generic icon and the deployed site logs a 404 for `/favicon.ico`. Not visible to the prospect at a glance but worth wiring up properly if a prospect signs.

- **No analytics.** No GA, no Plausible, no Vercel Analytics enabled. If you want to measure scroll depth / form starts / call-button taps before the SMS-then-call, add one.

- **Pre-rendered, not SSR.** The deploy is a snapshot of one render of `/`. The lead form still works (it's client-side React state) but there's no dynamic content. Good enough for a single-page demo; would need real SSR for anything multi-route.
