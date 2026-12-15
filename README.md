# arulhealth.org

The social-impact home for Arul Health. A single static page laid out after bostonjcc.org/who-we-are: a split hero (copy left, photo fading into a tint on the right), the three focus areas as alternating photo / copy rows with an offset color block behind each photo, a four-up "What we believe" row, the impact figures on a tinted band, the eight programs as a card grid, a "Why we exist" story row, a resources row, and the footer. Headings are Lora; body text is Google Sans Text. The header, footer and article sheets are unchanged from the earlier google.org-style design.

**Tagline:** Unlocking healthcare for everyone, everywhere.

## Stack

Plain HTML, CSS, and a few lines of JavaScript. No build step, no dependencies. Fonts are Google Sans / Google Sans Text from Google Fonts (Arial fallback).

```
index.html       the page
scholars.html    Arul Scholars (chapters & campus initiatives), served at /scholars via cleanUrls; linked from the header menu
styles.css       tokens + layout (measurements from a 1512px google.org capture)
script.js        mobile menu, article sheets
assets/          logo, favicon
assets/photos/   card and section photos
assets/photos/scholars/  event photos for the Scholars page
reach.html       Arul Reach, the partner network page, served at /reach: a short, high-level preview (hero, statement, three pillars, community logos, apply). reach.css holds its styles, reach.js draws the animated network behind the hero, and it reuses research.css / research.js. The full detail stays in the partner overview PDF. Apply buttons email rianna@arulhealth.org.
research/        the Research tab: index.html (mosaic of papers), one .html per paper, research.css, research.js; see "Research" below
firebase.json    Firebase Hosting config (site `arulhealth-org`; README, dotfiles and .github are not uploaded)
```

## Article sheets

Only two things on the home page send visitors to arulhealth.com, both in a new tab: **Try Arul** (header) opens `arulhealth.com/get-started`, and **View resources** (and the resources image) opens `arulhealth.com/blog`. Every other clickable item opens a full article in a bottom sheet. The articles are written as a record of work done (past tense, impact first); Project Life is named with its agreement; other partners, pharmaceutical sponsors and investors are not:

| Trigger | Article id |
|---|---|
| "Up next" chain only (the "Our work" grid was removed) | `clinical-trials`, `rides-and-lodging`, `financial-aid`, `denials-and-appeals`, `pediatric-cancer`, `metastatic-breast-cancer`, `peer-navigators`, `medical-records` |
| The three focus cards | `access-to-care`, `healthy-habits`, `stronger-communities` |
| "Up next" chain only | `get-started` (contact by email to support@arulhealth.com) |
| Footer: Help | `help` |
| "Up next" chain and `/#about` only ("Read our story", the story photo and the footer's "Our story" open `arulhealth.com/about` in a new tab) | `about` |

How it works:

- Each article is a `<template id="sheet-<id>">` at the bottom of `index.html`. Any element with `data-sheet="<id>"` opens it, including links inside other articles.
- The sheet is a native `<dialog>` (focus trap, Esc). It slides up to ~90% of the viewport and closes with the X, Esc, a click on the dimmed page, a swipe down on the grab bar, or the Back button.
- The open article is in the URL hash, so `arulhealth.org/#financial-aid` opens that article directly.
- Template order is the "Up next" order at the end of each article; `data-next` on an `<article>` overrides it.
- To add an article: add a template, then put `data-sheet="<id>"` on the trigger. No script change needed.

The articles were written on 2026-10-22 from the Arul Health knowledge vault. They name no partners or investors on purpose; add one only with that organization's sign-off.

## Research

`/research` is the research index: a mosaic of paper tiles (`.tile` in `research/index.html`), one per paper and nothing else. A paper on its own takes the full row; the first of several is the large `.tile-feature`. Tile art is drawn by `research.js` from `data-art` (`wave`, `people`, `rings`, `columns`, `ticks`).

Each paper is one HTML file in `research/`, served at `/research/<slug>`. The template has a dark hero, a sticky section bar with scrollspy and a reading-progress line, numbered figures, one sticky "scrolly" figure whose dot grid changes as the steps scroll past, and a method-and-limits section with a citation block.

- Every chart value is written in the HTML (`--v` on a bar or segment, `data-on` / `data-hot` on a scrolly step). `research.js` only animates; with JS off the page still shows every number.
- Chart colors are the `--c-*` tokens at the top of `research.css`. They were checked for color-blind separation; check any new ones the same way before adding them.
- To add a paper: copy `who-is-calling.html`, change the sections and figures, and add a tile to `research/index.html`.
- Paper 001 is `who-is-calling.html` (voice agents at healthcare's front door, the DIAL framework and the agentic healthcare proxy). A paper can use a call-transcript scrolly (`.lines` with `data-at` on each line) or the respondent dot grid (`data-dots`).

### "Patients are not paperwork"

`research/patients-are-not-paperwork.html` is a long-form piece with its own stylesheet and script (`research/pnp.css`, `research/pnp.js`). It does not use `research.css` or `research.js`.

Its link preview image (`og:image`, shown when the link is pasted into Slack, iMessage, LinkedIn or X) is `assets/pnp/share-card.jpg`, 1200x675. Images are cached for 30 days, so a replacement needs a new file name.

It is laid out as a form packet, and its look comes from the launch film and from real benefit forms: ruled form fields with a small printed label (the hero, each exhibit title, the case files), black redaction bars, what people wrote to Arul (paraphrased) set as bars of type, a checkbox with a red X, one highlighter colour, and heavy red serif for the big words. The sections are "exhibits" A to J, tracked by a solid black sticky bar.

- **Keep it readable and keep it its own.** Body text is never faded, tinted light or hidden for effect. No uppercase letter-spaced labels, nothing rotated or stamped, no torn edges, drop shadows, grain or gradients. The house rules are at the top of `pnp.css`.
- Every number and message is in the HTML. `pnp.js` grows the chart bars and lifts the redaction bars off three numbers as each figure is reached, fills the two unit grids from `data-cells`, checks the boxes on the checklist as its steps scroll past (`data-scrolly`, `data-at`), measures the checklist so the stylesheet can pin it at the middle of the screen (`--desk-h`), and types the search line on the end card. Motion is fail-safe: everything is visible by default and animates only once `pnp.js` marks a figure as reached.
- Each case file ends with an outcome row (a yes/no box and a typed line) and has one highlighted sentence saying how it ended.
- The figures come from Arul's own records and are stated for November 2026. The article gives shares, never a count of people, and says in words whom each share describes ("of the people who asked Arul for help"). Sign-up counts and the exact dates are confidential: do not add them here, in the page or in a commit message. Do not add a success rate, a national prevalence claim or the sum of program maximums; the source analysis rules each of those out.
- The back matter is privacy, a note on the pictures, and sources only.
- **Messages to Arul are paraphrased, never quoted.** Each bar of type (`.strip .said`) says in our words, in the third person, what a person wrote. It has no quotation marks and is not a `<blockquote>`, and the line under it begins "From a message to Arul" and says who sent it (age by decade, coverage). The lede and the Privacy note both tell the reader this. Do not put a person's own words back without their written permission.
- **Pictures** (`assets/pnp/`) are stills from old U.S. government films held by the National Archives, found through [Destockd](https://www.destockd.com/), which cuts the FedFlix collection into single shots. They carry no captions. The back matter says what they are and that they do not show the people described. Each still is cropped square, made greyscale at 800px, and saved with its metadata stripped. On wide screens they sit in the margin (`.ill-r`, `.ill-l`); `.ill-back` is the small repeat of the first picture where the article returns to that story.

  | File | Film | Shot on Destockd | Sources |
  |---|---|---|---|
  | `woman-at-desk.jpg` | "U.S.A", U.S. Information Agency, 1957 | `U.S.A` / `shot_009` | [Internet Archive](https://archive.org/details/306-2201), [National Archives 48657](https://catalog.archives.gov/id/48657) |
  | `paper-stacks.jpg` | "The President Accounts", Treasury Bureau of Accounts, 1939 | `The President Accounts` / `shot_326` | [Internet Archive](https://archive.org/details/FedFlix.President.Accounts), [National Archives 7476](https://catalog.archives.gov/id/7476) |
  | `switchboard.jpg` | "Welcome Home", Army Signal Corps with the Veterans Administration, 1945 | `WELCOME HOME` / `shot_115` | [Internet Archive](https://archive.org/details/111-m-1226-r2), [National Archives 35919](https://catalog.archives.gov/id/35919) |
  | `open-road.jpg` | "Library Stock Shot #681", U.S. Information Agency, 1950s | `LIBRARY STOCK SHOT #681` / `shot_004` | [Internet Archive](https://archive.org/details/306-lss-681-r1), [National Archives 58058](https://catalog.archives.gov/id/58058) |

  Before adding a picture, open the film's National Archives record and read its "Use" line. On December 13, 2026 the two Information Agency films were marked "possibly restricted" only under Public Law 101-246, the rule that held the agency's films back from release inside the U.S. for 12 years, and the other two were marked "undetermined". Stills from films marked "possibly restricted: copyright" were left out. The Archives does not confirm the copyright status of any item, and none of these records clears the rights of the people shown.
- **Privacy rules for this page:** nobody is named; ages are by decade; no town, state, employer, hospital, insurer or charity name; dates are intervals; messages are paraphrased, not quoted. Keep to these if a story is added or changed.

## Email list

The "Join our email list" band posts `{name, email, website, source}` as JSON to the Arul orchestrator's public
`POST /newsletter/subscribe` (the form's `data-endpoint`, `https://api.arulhealth.com`) and shows the result in place.
`website` is a field people never see; a bot that fills it is answered as if it worked and nothing is stored. The
endpoint is rate-limited per IP and stores the address in `newsletter_subscriber` in the Arul database. Staff copy
the whole list (these sign-ups plus patient, caregiver and staff addresses, minus unsubscribes) from the admin
console's **Growth** tab, and record unsubscribes there too.

The orchestrator only accepts the browser call from origins in its `CORS_ALLOW_ORIGINS`
(`infra/gcp/cloud-run/orchestrator.service.yaml` in the arul-health repo lists `https://arulhealth.org` and `www`).
For a local test, point `data-endpoint` at a local orchestrator that allows `http://localhost:<port>`.

## Layout reference

Measured from google.org at 1512px wide and reproduced here:

| Element | Value |
|---|---|
| Header | copied from arulhealth.com, not google.org: 80px translucent bar (20px backdrop blur, hairline rule), 64px side padding, 36px logo, Inter 17px/500 links centered on the bar, "Try Arul →" button (`#0B2A16` on `#CFFADF`, 12px radius, 10×20 padding) |
| Content column | 1296px, 108px side margins |
| Hero h1 | 60px / 72px, -0.5px tracking, centered, 80px above |
| Program rail | 302.4px square cards on a 378px pitch; active card centered, dark text; landscape cards 302 × 202 vertically centered; portrait (2:3) cards 202 × 302 horizontally centered; 50px round arrows bottom right |
| Statement | 36px / 44px, -0.25px tracking, ~700px measure |
| Feature image | 1296 × 729 (`home-visit.jpg`, a navigator with a patient at home) |
| Our focus | h2 48px / 56px; lede 28px / 36px; 3 columns, 64px gap, 3:4 images with 8px top radius; 28px titles, 16px `#5f6368` copy, "Learn more" link + chevron |
| Resources | 502px image (the arulhealth.com home page, 1812:1066) + 502px copy, 64px gap; h2 48px / 56px; 18px / 28px copy |
| Footer | `#f8f9fa`; single row: logo + About Arul Health, Help, copyright (the link columns, Privacy and Terms were removed on request) |

Google's blue (`#1a73e8`) is swapped for the violet in the Arul wordmark (`#8e4dff`); every other color is google.org's neutral palette.

## Photos

`assets/photos/home-visit.jpg`, `arul-hero.jpg` (the arulhealth.com home page) and `founding-treatment.jpg` are Arul's own. `appeals.jpg`, `financial-aid.jpg`, `pediatric.jpg`, `mbc.jpg`, `records.jpg` and `rides.jpg` are stock photos supplied on 2026-10-22. The five program and focus photos (`peer-navigators`, `trials`, `focus-access`, `focus-habits`, `focus-communities`) are **AI-generated placeholders** (Figma AI, 2026-10-16) chosen to avoid identifiable faces. Replace them with real program photography before this page is promoted; keep the same filenames and aspect ratios (1:1 and 3:2 for the rail, 3:4 for the focus cards) and nothing else needs to change.

## Run locally

```bash
python3 serve.py
```

`serve.py` mimics Firebase Hosting's `cleanUrls`, so `/scholars` resolves to `scholars.html` the way it does in production. Plain `python3 -m http.server` works too but returns 404 for the clean menu links.

## Deploy

Every push to `main` deploys to Firebase Hosting via `.github/workflows/deploy.yml`. HTML is served `no-cache`; `styles.css` and `script.js` are referenced as `?v=__ASSET_VERSION__`, which the workflow replaces with the commit SHA, so browsers never pair fresh HTML with a stale cached stylesheet. Locally the placeholder is harmless.

Firebase Hosting, site `arulhealth-org` in the `arul-health` project (`https://arulhealth-org.web.app`, custom domain `arulhealth.org`). `.github/workflows/deploy.yml` deploys on every push to `main`, and each same-repo PR gets a 7-day preview channel whose URL is commented on the PR. The workflow signs in to GCP with Workload Identity Federation (provider `github-arulhealth-org` in the `github` pool, service account `arulhealth-org-deployer`, role `roles/firebasehosting.admin`), so there is no key or repo secret.

Manual deploy: `npx firebase-tools deploy --only hosting:arulhealth-org --project arul-health`.
