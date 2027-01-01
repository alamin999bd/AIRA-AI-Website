# AIRA AI — Official Website

A premium, static, bilingual (English / বাংলা) marketing website for **AIRA AI**, an Android personal AI assistant. Built with hand-written HTML, CSS and vanilla JavaScript — no frameworks, no build step, no external requests. Every visual (including the 3D neural core and neural brain) is rendered with HTML, CSS, SVG and JavaScript.

> **Status:** deployed on GitHub Pages. The production site URL, sitemap, robots.txt, and WhatsApp / Telegram / email contact channels are configured. Product-specific details that still need final verification (public APK delivery, physical-device privacy audit, original app screenshots, remaining social profile URLs and developer profile copy) remain clearly marked or pending. The current Android source has been reviewed for permissions and data flows.

---

## 1. Quick preview

The site is completely static, so any static server works:

```bash
cd aira-ai
python3 -m http.server 8080
# open http://localhost:8080/
```

Opening `index.html` directly from disk also works, but a local server is recommended so `sitemap.xml`, `robots.txt` and the manifest behave normally.

---

## 2. What is included

| Page / file | Purpose |
| --- | --- |
| `index.html` | Home page: hero with animated neural core, 10 feature cards with status filters, interactive 3D neural brain (8 agent nodes), About, app showcase (illustrative phone mockups + preview tabs + download panel + release notes), bilingual pricing section (৳1,000 offer / ৳1,450 reference price with manual-contact and Gemini API eligibility notice), roadmap, latest updates, developer info, contact channels, feedback form, 7-question FAQ, footer |
| `privacy.html` | Privacy Policy with sticky table of contents and disclaimer |
| `terms.html` | Terms & Conditions with sticky table of contents and disclaimer |
| `404.html` | Branded "lost in the network" page with helpful links |
| `assets/css/styles.css` | Complete design system: tokens, dark navy/electric blue/cyan palette, glassmorphism, glows, responsive layouts, Bangla typography rules, reduced-motion support |
| `assets/js/config.js` | **Single source of truth for all editable details** (contact, social, app info, developer, legal date, site URL) |
| `assets/js/i18n.js` | English + Bangla dictionary (483 translated strings per language with automated key parity checks) for every page |
| `assets/js/neural.js` | Zero-dependency SVG particle/neural renderer (`StarsScene`, `OrbScene`, `BrainScene`), exposes `window.AiraNeural` |
| `assets/js/app.js` | Language switching, config hydration, link resolution + placeholder dialogs, accessible modal, toasts, mobile menu, scroll-spy, reveal animations, feature filters, preview tabs, neural node explorer, motion toggle, FAQ accordion, feedback form validation |
| `assets/fonts/` | Self-hosted WOFF2 fonts: Sora (variable), Manrope (variable), Hind Siliguri 400–700 (Bangla) |
| `assets/img/` | Brand icons (SVG/PNG 192/512/apple-touch), logo mark, 1200×630 Open Graph cover |
| `robots.txt`, `sitemap.xml`, `site.webmanifest` | SEO / PWA metadata |

---

## 3. Configure before publishing

Open **`assets/js/config.js`** and replace every placeholder. A value still wrapped in `[BRACKETS]` (or containing `YOUR_`) is treated as *not configured*: the UI keeps a visible **Placeholder** label, links point safely to `#contact`, and clicking them opens an informative dialog instead of navigating to a broken URL. Once a real value is supplied, the placeholder labels disappear for that item and real links are generated automatically.

| Config key | What to enter | Example / generated link |
| --- | --- | --- |
| `siteUrl` | Production origin, no trailing slash | `https://aira-ai.example.com` → fills canonical, `og:url`, JSON-LD, OG image URLs. While unset, canonical/`og:url`/JSON-LD are removed so crawlers never see placeholder URLs. |
| `contact.whatsapp` | Full international number (digits, `+`, spaces and dashes are accepted) | `+880 1712-345678` → `https://wa.me/8801712345678?text=…` |
| `contact.telegram` | Username / channel without `@` (a full `t.me/...` URL is also accepted) | `aira_ai_official` → `https://t.me/aira_ai_official` |
| `contact.email` | Valid email address | `hello@aira-ai.example.com` → `mailto:hello@aira-ai.example.com` |
| `social.x` | X username (with or without `@`) | `https://x.com/<handle>` |
| `social.instagram` | Instagram username | `https://www.instagram.com/<handle>` |
| `social.youtube` | Channel handle | `https://www.youtube.com/@<handle>` |
| `social.linkedin` | LinkedIn public identifier | `https://www.linkedin.com/in/<handle>` |
| `social.github` | GitHub username | `https://github.com/<handle>` |
| `app.apkUrl` | Verified **Release** APK URL (`https://…` or a relative `.apk` path placed next to the site) | Enables the real download button; while unset the button opens a "link isn't ready yet" dialog |
| `app.version` | Release version | `1.0.0` |
| `app.minAndroid` | Minimum Android version | `8.0 (Oreo)` |
| `app.apkSize` | Verified APK size | `24 MB` |
| `app.releaseDate` | Release date | `1 March 2027` |
| `app.releaseNotes` | Array of real release-note lines (add/remove freely) | `["First public release.", "…"]` |
| `developer.name` / `.role` / `.bio` | Real developer information | Shown in the Developer section |
| `legal.effectiveDate` | Effective date for Privacy Policy and Terms | `1 January 2027` |

**Also update by hand (static crawler files):**

- `robots.txt` and `sitemap.xml` already use the deployed GitHub Pages URL. Update them only if the production domain changes.
- `privacy.html` section 5 documents the current Android source permissions, local preferences/API-key storage, microphone and Accessibility data flows, and Google Gemini data handling. Re-check against the final APK and device behavior before public distribution.

Placeholder tokens also appear in the HTML as initial fallback text for config-bound cells (e.g. `[APP_VERSION]`) and as page titles/meta tags; those are overwritten automatically at runtime from `config.js`, so `config.js` stays the only file you need to edit for contact, social, app, developer and legal-date values.

### Placeholder inventory (current, unconfigured state)

- App panel: `app.apkUrl`, `app.version`, `app.minAndroid`, `app.apkSize`, `app.releaseDate`, 2 × `app.releaseNotes`
- Developer card: `developer.name`, `developer.role`, `developer.bio`
- Contact cards: WhatsApp, Telegram, and email are configured with the owner-provided contact details. Buyers contact the owner first; payment instructions are confirmed privately per order. No public payment number is hard-coded.
- Legal pages: `legal.effectiveDate` is configured. The Android privacy section is based on source review; final APK/device audit remains pending. Google Gemini API terms currently specify 18+ and professional/business use, not consumer use; review AIRA's distribution model before sale.
- SEO files: production URLs are configured in `robots.txt` and `sitemap.xml`.
- `social.*` handles: GitHub is configured to the repository owner account (`alamin999bd`); X, Instagram, YouTube and LinkedIn remain unconfigured and are not guessed.

All phone mockups in the App section are **illustrative interface previews** — they are labeled on-page as *"Illustrative preview — not an actual app screenshot."* Replace them with real screenshots (or keep the label) only when genuine assets exist.

---

## 4. Honest status model

Nothing unfinished is presented as working. Each of the 10 feature cards carries one of three statuses, used consistently in cards, filters, roadmap and the neural node explorer:

| Status | Count | Features |
| --- | --- | --- |
| **Available** | 7 | Voice Interaction, Offline Wake Word, Alarms & Timers, System Controls, App Launching, WhatsApp Assistance, Screen Control |
| **In Development** | 2 | AI Memory, Neural Agent Architecture (no release date promised) |
| **Coming Soon** | 1 | Future AI Capabilities |

- **Screen Control** is available only after the user enables Android Accessibility. It reads screen element labels and performs supported interactions; sensitive fields are masked and known financial/credential apps are blocked. It is not image-based visual understanding.
- Pricing is displayed transparently as a ৳1,000 launch offer against a ৳1,450 reference price. The site does not process payments or promise automatic APK delivery; buyers must confirm availability and verified payment instructions directly with the developer. No fake statistics, testimonials, or invented privacy guarantees.
- The roadmap states that items are indicative, not commitments, and deliberately omits dates.

---

## 5. Language (English ⇄ বাংলা)

- English is the default (`<html lang="en">`); the header toggle switches to Bangla instantly without a reload.
- The preference is stored in `localStorage` under `aira-lang` and applied on every page, including `privacy.html`, `terms.html` and `404.html`.
- On Bangla: `<html lang="bn">`, `document.title`, meta description, placeholder texts, labels, buttons, dynamic counters, statuses, release notes and dialogs are all translated. Body font switches to **Hind Siliguri** with slightly increased line-height for comfortable Bangla reading.
- To add/edit text, update **both** `en` and `bn` in `assets/js/i18n.js`. Keys are flat-dot accessed (e.g. `hero.titleA`), and arrays (FAQ items, preview tabs, roadmap/update lists) are supported via `t("faq.items.0.q")` style lookups.

---

## 6. Neural visuals — SVG renderer

The original decorative `<canvas>` elements (`#hero-stars`, `#hero-neural`, `#brain-neural`) are kept only as mount points. `neural.js` hides each canvas and inserts an SVG sibling (`svg.neural-svg`) that inherits its class, then animates `<circle>`, `<line>`, `<path>` and `<ellipse>` nodes with `requestAnimationFrame`:

- **StarsScene** (hero background stars), **OrbScene** (hero 3D neural core with connections + particles), **BrainScene** (interactive neural brain with 8 agent nodes and beams).
- Why SVG: every WebView and browser paints inline SVG reliably (the build device's WebView did not composite canvas layers), the visuals stay crisp at any DPI, and the site keeps zero external dependencies.
- Performance & accessibility: frame throttling (~32–40 ms), animation pauses when a scene is off-screen (`IntersectionObserver`) or the tab is hidden, `prefers-reduced-motion` is respected, and a **Pause motion / Play motion** button (`#brain-motion`, stored as `aira-motion`) lets visitors stop the brain animation.
- Public API: `window.AiraNeural` → `getActive()`, `setActive(index)`, `isPaused()`, `setPaused(bool)`, `refresh()`.

---

## 7. Regenerating icons & social cover

`og-cover.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` were rendered from SVG sources. To change the logo, edit `assets/img/favicon.svg` and `assets/img/logo-mark.svg`, then regenerate the PNGs with your preferred SVG rasterizer (the original generator used `@resvg/resvg-js`/wasm with local Roboto/DroidSans font buffers; any 512/192/180 px square export and a 1200×630 cover works).

---

## 8. Cache-busting & updating assets

All pages reference styles and scripts with a version query, currently:

```
assets/css/styles.css?v=20270117
assets/js/config.js?v=20270117
assets/js/i18n.js?v=20270117
assets/js/neural.js?v=20270117
assets/js/app.js?v=20270117
```

Whenever you change CSS or JS, bump `20270117` to a new value in **all four HTML files** (`index.html`, `privacy.html`, `terms.html`, `404.html`) so returning visitors get the update immediately. `config.js` holds your personal data — editing its values does not require a version bump, but if you edit it through a CDN with long caching, bump it too.

---

## 9. Deployment

Any static host works — no server-side code:

- **GitHub Pages** → push the contents of `aira-ai/` to the repository root (or `docs/`) and enable Pages.
- **Netlify / Cloudflare Pages / Vercel** → drag the `aira-ai` folder or connect the repo; no build command, publish directory `.`.
- **cPanel / shared hosting** → upload everything in `aira-ai/` to `public_html`.
- Make `404.html` the host's custom error page (GitHub Pages and Netlify pick it up automatically).
- Serve over **HTTPS**. The current `config.siteUrl`, `robots.txt`, and `sitemap.xml` already point to the deployed GitHub Pages origin; update them together only if the production domain changes.

---

## 10. Pre-publish checklist

- [ ] `assets/js/config.js`: all placeholders replaced (grep for `[` + uppercase or `YOUR_` should only match comments / intentional fallbacks)
- [ ] `app.apkUrl` points to a verified **Release** APK, and the file opens from an Android device
- [ ] Before accepting orders, deploy and security-test the manual-contact order backend; buyers contact the owner first and receive private payment instructions; never collect payment details on GitHub Pages
- [ ] WhatsApp number checked in `wa.me` format; Telegram username checked at `t.me/<username>`; email checked with a test mail
- [ ] Social URLs open the correct official profiles
- [ ] Real app screenshots replace illustrative mockups, or the "illustrative preview" label stays
- [x] Privacy Policy Android-app section updated from current source review
- [ ] Re-check permissions, storage, network data flows and Accessibility behavior against the final APK on a real device
- [ ] Confirm AIRA's distribution model complies with current Google Gemini API terms before any consumer sale
- [ ] `legal.effectiveDate` is set
- [x] `robots.txt` + `sitemap.xml` use the deployed GitHub Pages URL; re-submit sitemap in Google Search Console when ready
- [ ] Test on a real phone (Chrome + the in-app WebView), tablet and desktop; check both languages
- [ ] Run Lighthouse (or PageSpeed Insights) on the production URL
- [ ] Zip download of the final site re-uploaded/re-deployed after changes

---

## 11. Verified test matrix (build-time QA)

All checks were run against a local HTTP server with both Android WebView (live browser, 384 px mobile & 1280 px desktop CSS viewports) and static parsers.

| Area | Result |
| --- | --- |
| EN/BN dictionary parity | 483 leaf strings each, 0 missing/extra/empty |
| Static audit of 4 HTML pages | 0 missing i18n keys, 0 broken local refs/anchors, 0 duplicate IDs, 0 images without `alt`, 0 unlabeled inputs, 0 empty buttons/links |
| CSS `url()` references | 6 referenced assets, 0 missing |
| Console / network errors | 0 console errors, 0 network errors on all four pages |
| Feature statuses & filters | `all` 10 · `available` 7 · `dev` 2 (Memory + Agent Architecture) · `soon` 1 (Future) |
| Hero headline | "Meet AIRA AI — Your Intelligent AI Companion." (desktop 2 lines, mobile wraps cleanly; gradient line visible in both languages) |
| Neural brain | 8 nodes clickable; node name/role/status/icon/counter, `aria-pressed`, single active node and `AiraNeural.getActive()` all update; Screen Control status is available; motion toggle stores `aira-motion` |
| App preview tabs | 4 tabs cycle title/desc/screen/float counter; roving tabindex + ArrowRight keyboard navigation work |
| FAQ accordion | 7 items, single-open behaviour, `aria-expanded`/`hidden` in sync |
| Contact placeholders | WhatsApp/Telegram/Email/social buttons open the correct dialog (icon, title, body, action link), close restores focus and removes `body.modal-open`; Escape/backdrop/second close button verified |
| Download placeholder | Opens "link isn't ready yet" dialog; never navigates to a broken URL |
| Real-config test (temporary values) | `wa.me/<digits>?text=…`, `https://t.me/<user>`, `mailto:`, correct social bases, APK URL, filled version/size/date/notes/developer/effective date, canonical/OG/JSON-LD hydrated, 0 visible placeholder tags; placeholders restored afterwards |
| Feedback form | Invalid input blocks submit with inline errors; valid input opens "Your feedback is ready" dialog with copyable text; clipboard copy updates label + toast |
| Language switch | Title, meta description, html lang, all page text, counters, dialogs and titles translate; no raw keys leak; preference persists across page loads |
| Mobile menu | Opens/closes with `aria-expanded`, `aria-hidden`, body scroll lock, label swap, Escape closes and restores focus; link click closes |
| Head URL cleanup while unconfigured | canonical, `og:url` and JSON-LD removed; OG/Twitter images fall back to `assets/img/og-cover.png` |
| Horizontal overflow | 0 at 384 px mobile and 1280 px desktop in both languages; root `overflow-x: clip` prevents decorative orbits/ticker from creating sideways scroll |
| Fonts | Sora, Manrope, Hind Siliguri loaded from local WOFF2; Bangla body font switches to Hind Siliguri |
| Visual QA (live captures) | Mobile English hero, mobile Bangla hero, mobile neural brain + agent detail panel, desktop feature cards, filtered "Coming Soon" cards — all captured from the live page via REA and checked |

**Note on visual QA coverage:** the test device's WebView surface stopped producing new frames partway through the session (screenshots came back black/frozen while the DOM stayed responsive). Sections not listed in the last row were therefore verified through live DOM geometry checks (layout sizes, grid columns, element counts, fonts, overflow) and functional tests rather than pixel screenshots. Re-capture those sections in a normal browser after deployment as part of the checklist above.

---

## 12. Accessibility, SEO & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section` with labelled headings, `footer`), skip link, logical heading order, one `h1` per page.
- Focus-visible styles, roving tab index on preview tabs, focus restore on dialogs, `aria-pressed` toggles, `aria-live` toast/status regions, `aria-expanded` on accordions and menu.
- Respects `prefers-reduced-motion` (CSS animations trimmed, SVG scenes reduced, smooth scroll disabled).
- Meta titles/descriptions per page and per language, Open Graph + Twitter cards, JSON-LD `Organization`/`WebSite`/`MobileApplication` (emitted only when `siteUrl` is configured), manifest, theme color, canonical.
- No external requests: fonts, icons, styles and scripts are local. Total site weight ≈ 1.4 MB including all fonts and PNG icons.
- No analytics, no cookies, no tracking. `localStorage` stores only `aira-lang` and `aira-motion`.

---

## 13. Legal & brand notes

- `privacy.html` describes the static website and current Android source review (permissions, local preferences/API-key storage, microphone streaming, Accessibility screen context, contacts, and Google Gemini data handling); final APK/device audit remains pending.
- `terms.html` states feature availability is indicative, no payment is processed, AI outputs may be wrong, and includes acceptable-use, IP, disclaimer and trademark notices: *Android is a trademark of Google LLC. WhatsApp is a trademark of Meta Platforms, Inc. AIRA AI is an independent product and is not affiliated with or endorsed by these companies.*
- Design direction drew broad inspiration from the visual polish of modern AI product websites (OpenAI, Anthropic, Midjourney, Perplexity, Runway, DeepSeek, xAI, Mistral, ElevenLabs, Adobe, Microsoft, Notion). No logos, copy, imagery, fonts or code from those brands are used, and no affiliation or endorsement is implied.
- Fonts: **Sora**, **Manrope** and **Hind Siliguri** are distributed under the **SIL Open Font License 1.1**.
- Icons: original SVG geometry / Lucide-style shapes authored for this project.

---

## 14. Credits

- Design, copy (EN + BN), front-end engineering, neural SVG renderer, tests and documentation: built for the AIRA AI project.
- Built and verified on-device with REA browser tooling and static audits.
