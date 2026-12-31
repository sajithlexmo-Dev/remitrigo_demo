# Remitrigo website: animation and UI update

Handover note for the developer. Part 1 lists what has been added to the code. Part 2 lists suggested next improvements, in priority order.

All motion respects `prefers-reduced-motion`. Pages remain server components; animations are driven by CSS and by data attributes.

> **Third update (corporate redesign, speed, security) replaces parts of Part 1.** The playful pieces described further down (marquee, floating cards, spinning rings, drifting blurred blobs, mouse-glow cards, button shine, curved wave edges, the arched hero picture) have been removed. Read "Third update" first; Part 1 is kept as history.

---

## Third update: corporate look, speed and security

### Corporate redesign

The team's reference sites (Business Lounge, OilRigPro, and two Zippco demos) share a common corporate pattern. We used that pattern, not any one site's design:

| Pattern | Where it is now |
| --- | --- |
| Contact top bar (email, phone, LinkedIn) | `components/TopBar.tsx`, shown from `md` up |
| Solid white header, underline on the active link, "Talk to our team" phone block, square CTA | `components/Header.tsx` |
| Full-width photo/video hero with a left-aligned headline and trust ticks | Home hero |
| Service bar overlapping the bottom of the hero | Home `ServiceBar` |
| Eyebrow label led by a short red rule, then a heavy heading | `eyebrow` utility in `globals.css` and `SectionHeading` in `Sections.tsx` |
| About block with photo pair, red "5 specialist service areas" badge, checklist, call block | Home `Intro` |
| Counters on a full-width brand band | Home `Stats` |
| "Step 01 / 02 / 03 / 04" process on thin rules | `ProcessSteps` (home) and photo step cards (How It Works) |
| Dark "why us" panel with divided list | `WhyUs` |
| Full-width red CTA band with phone + button | `CtaBanner` |
| Dark four-column footer (about, company, services, contact) | `components/Footer.tsx` |
| Inner-page photo banner with breadcrumb | `PageHero` (About, Services, How It Works, Contact, Careers) |

Shared styling:
- Corners are squarer (`rounded-md` / `rounded-lg`).
- Buttons are uppercase with letter-spacing.
- Sections alternate between white, `bg-mist` (light grey) and `bg-charcoal` (near-black).
- New theme colours are `charcoal`, `charcoal-light`, `mist` and `brand-soft`.

The process steps and the "Who we are" checklist now live in `lib/site.ts` (`steps`, `promises`).

### Speed

What we measured on this machine:
- **The project is on a spinning hard disk (D:, Toshiba HDD).** Next.js warns "Slow filesystem detected" at start-up.
- The first page after starting `npm run dev` took **46 s**. That includes about 20 s of Turbopack cache work.
- After that, dev pages take about 0.1 s each.
- Each new photo size takes about 5 s the first time (download from Pexels, then resize), then about 4 ms once cached.
- **A production build serves the same pages in 3–13 ms.**

Changes in the code:
- No more animations that loop forever: marquee, spinning rings, drifting blobs, floating cards and pulse rings are gone.
- No more large `blur()` or `backdrop-blur` layers. These were the main cause of laggy scrolling.
- Scroll reveals now animate only `opacity` and `transform`, without `filter: blur`, so they run on the GPU compositor. They are also shorter.
- On phones and tablets, sideways reveals become upward reveals, so nothing waits off-screen.
- The mouse-tracking "spotlight" listener is removed.
- The reveal rescan runs at most once per frame.
- `next.config.ts` images:
  - fewer generated sizes (`deviceSizes` / `imageSizes`), so there is less resizing work and a better cache hit rate;
  - `minimumCacheTTL` of 31 days.
- New `npm run preview` script (`next build && next start -p 3001`), plus a `remitrigo-production` launch entry. Use it to see real-world speed; `npm run dev` is always slower because it compiles on demand.

What the team can do on their machines:
1. **Move the project to the SSD (C:) or a Windows Dev Drive.** This is the biggest single win for `npm run dev`.
2. **Add the project folder to Microsoft Defender's exclusions**: Windows Security → Virus & threat protection → Manage settings → Exclusions. The Next.js local-development guide recommends this on Windows.
3. Judge speed with `npm run preview`, not `npm run dev`.

### Security

The site now sends these headers on every response (`next.config.ts`):

| Header | Value / purpose |
| --- | --- |
| `Content-Security-Policy` | Same-site scripts, styles, fonts and images. Video only from `videos.pexels.com`. No plugins (`object-src 'none'`), no framing (`frame-ancestors 'none'`), forms post only to this site, `upgrade-insecure-requests` in production. |
| `Strict-Transport-Security` | 2 years, including subdomains (production only; needs HTTPS) |
| `X-Frame-Options: DENY` | Clickjacking protection for older browsers |
| `X-Content-Type-Options: nosniff` | No MIME sniffing |
| `Referrer-Policy: strict-origin-when-cross-origin` | Full URLs are never leaked to other sites |
| `Permissions-Policy` | Camera, microphone, location, payment and USB are switched off |
| `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy: same-origin` | Isolates the site from other tabs and hotlinking |
| `X-Robots-Tag: noindex` on `/admin/*` | Keeps admin out of search engines |
| `X-Powered-By` removed | `poweredByHeader: false` |

Form and admin hardening:
- **Rate limits** (`lib/rate-limit.ts`):

  | What | Per address | Overall |
  | --- | --- | --- |
  | Contact form | 5 per 10 min | 100 per hour |
  | Job applications | 5 per hour | 200 per hour |
  | Admin wrong passwords | 5 per 15 min | 50 per 15 min |

  The overall caps stop someone getting around the per-address limits by changing address or faking the `x-forwarded-for` header.
- The admin session cookie is now `SameSite=Strict`, on top of the existing `HttpOnly`, `Secure` in production and HMAC signature.
- Control characters are stripped from email subjects, and attachment file names are cleaned before they go to Resend.

Already in place and reviewed (no change needed):
- Timing-safe password and signature checks.
- CV uploads are checked by their file signature (magic bytes) and capped at 5 MB.
- Stored CVs get server-generated names and are only served to signed-in admins, as downloads with `nosniff`.
- Honeypot fields on every form.
- HTML escaping in emails.
- Next.js Server Actions' built-in origin check against CSRF.

Before going live:
1. Serve the site over **HTTPS only**; HSTS assumes it.
2. Use a long random `ADMIN_PASSWORD` (16+ characters) and a separate random `ADMIN_SESSION_SECRET` (32+ bytes). Never commit `.env.local`.
3. The rate limits count in memory per server process. On a host that runs several instances, move them to a shared store such as Redis or Upstash.
4. Only trust `x-forwarded-for` behind a proxy that sets it (Vercel, Nginx, Cloudflare). Otherwise the overall caps are the real protection.
5. If you add analytics or another third-party script, add its domain to the CSP in `next.config.ts`, or it will be blocked.
6. A stricter CSP without `'unsafe-inline'` is possible with nonces (via `proxy.ts`), but it makes every page dynamic, which is slower. With no user-generated HTML on this site, the current policy is the better trade-off.
7. Back up `DATA_DIR` (positions, applications and CVs). It holds personal data, so restrict who can read it on the server.

---

## Part 1: What was added

### New files

| File | Purpose |
| --- | --- |
| `components/Motion.tsx` | `MotionEffects` (scroll reveal and card spotlight), `CountUp`, `RotatingWords`, `BackToTop` |
| `app/template.tsx` | Soft fade-in on every page navigation |

### How to use it on any element

```tsx
<div data-reveal>…</div>                 // fades up when scrolled into view
<div data-reveal="left">…</div>          // also: "right", "zoom", "line"
<li data-reveal style={{ "--d": i } as React.CSSProperties}>  // stagger: delay = i × 90ms
<li data-spotlight>…</li>                // glow follows the mouse on hover
<h1 className="animate-rise [--d:1]">    // entrance on page load (hero text)
```

Reveals use the Web Animations API, not class or attribute toggles. The reason is that toggling attributes before React hydrated caused hydration-mismatch errors. Keep it that way.

### Site-wide

- **Scroll progress bar**: a thin red bar at the top of the page (CSS scroll-driven animation; hidden in browsers without support).
- **Header**: shrinks and gains a shadow after scrolling; nav links get an animated underline on hover.
- **Mobile menu**: slides open, and the links cascade in, instead of appearing all at once.
- **Back-to-top button**: appears after scrolling, with a ring that fills as you scroll down.
- **Buttons**: lift on hover, plus a light sweep across them.
- **Page transitions**: content fades in on each navigation.
- **FAQ accordions**: glide open (Chrome/Edge; other browsers snap open as before).

### Home page

- Hero text rises in line by line; the "Remitrigo Pvt Ltd" pill has a pulsing live dot.
- A new line under the headline cycles through roles: *"Bring on skilled estimators / contract admins / marketers / project managers / bookkeepers."*
- Drifting red light blobs behind the hero; the bookkeeping chart bars grow in.
- **New: roles marquee** under the hero (pauses on hover).
- **New: stats strip** with count-up numbers: 5 service areas · 8 states and territories · 4 steps · 100% builders and tradies. All of these come from the existing copy, so nothing is invented.
- The "Who we are" orbit now rotates slowly, with the labels kept upright.
- Service cards: staggered reveal, mouse spotlight, a top bar sweeps in, and the icon tilts. **Each card now links to its section on /services** ("Learn more").

### Other pages

- **About**: hero entrance, spinning dashed ring, staggered belief cards, and state tiles that zoom in.
- **Services**: hero entrance, each service panel reveals on scroll, "Helps with" items stagger in, and the ring graphic turns.
- **How It Works**: the dashed line draws across, steps appear one by one, and each number has a pulsing ring.
- **Contact / Careers**: heading entrance and section reveals.

### Photos and video (second update)

The site previously had no real imagery. It now uses free stock photos and one video from **Pexels**. The [Pexels licence](https://www.pexels.com/license/) allows free commercial use with no attribution required; it forbids selling the files unaltered or implying that the people shown endorse the business.

| Where | What |
| --- | --- |
| Home hero | **Background video**: aerial view of a crew framing a timber house, under a dark red shade. The arch on the right now shows a house-frame photo. |
| Home "Who we are" | Two overlapping photos (builders on site, team at a desk) instead of the orbit graphic |
| Service cards (home) | Each card has a photo header; the last two cards are wider so the grid has no gap |
| Why Us / CTA banner | Faint site photos behind the dark and red panels |
| Services page | Photo behind the "Jump to a service" banner; each service panel has its own photo |
| About | Site photo in the header circle; team photo in the blob shape |
| How It Works | Each of the four steps has a photo |
| Careers | Team photo behind the page header and the "We're hiring" banners |
| Contact | Photo in the circle beside the heading |

**How it is wired**

- All photos and the video are listed in **`lib/media.ts`**, one entry per photo with alt text and the Pexels page. To swap a photo, change it there.
- Photos are served through `next/image`. `next.config.ts → images.remotePatterns` allows only `images.pexels.com` with the exact size query used, so the site serves resized WebP/AVIF copies itself.
- **The hero video** (`components/HeroVideo.tsx`) is the 960×540 file (~10 MB). It loads **only** on screens 768px and wider, after the page has finished loading, and never with reduced-motion or data-saver on. Everyone else sees the poster photo. It pauses when scrolled out of view.

**Before going live**

1. **Self-host the video.** It currently streams from Pexels' CDN. Download it from the Pexels page in `lib/media.ts` into `public/` and change `heroVideo.src`. Ideally re-encode it to a ~3–5 MB, 15-second loop (for example with HandBrake).
2. **Replace the people photos with real ones.** The people in the office/team shots are models, not Remitrigo staff. They are fine as illustration, but real photos of the Kadawatha team will be more honest and more convincing, especially on **Careers** and **About**. The building-site shots can stay.

---

## Part 2: Suggested next improvements

### Fix first

1. ~~The email address may be a typo.~~ Fixed: it is now `hr@remitrigo.com` in `lib/site.ts`.
2. **Contact details and audience don't match.** The site sells to Australian builders, but the address is in Kadawatha and the phone number is a Sri Lankan one. Either present the team openly as an offshore team (that can be a selling point: cost, time-zone coverage), or add an Australian contact number.
3. **Hard-coded copyright year** in `Footer.tsx`: use `new Date().getFullYear()`, or leave it as it is if the cache rules prefer static output.

### Biggest visual upgrade

4. **Real team photography.** Stock photos are now in place (see "Photos and video" above). The next step up is a half-day shoot of the real team at work, to replace the stock people shots.
5. **Social proof.** Add a testimonials slider and/or a strip of client logos, using real quotes only.
6. **A case study or two.** For example: "How we cut quote turnaround for a Brisbane builder from 5 days to 1." Use real numbers only.

### Conversion

7. **"Book a call" option.** Add a Calendly (or similar) link next to "Get in Touch"; tradies prefer to book than to write.
8. **WhatsApp / click-to-call button** on mobile.
9. **Pricing guidance.** Even "plans from $X/week" or "how pricing works" answers the first question every builder asks.
10. **A sticky mobile CTA bar** with Call and Get in Touch buttons.

### Accessibility and quality

11. ~~Add visible `focus-visible` rings~~ Done in the third update (brand-red outline on every focusable element).
12. ~~Large blurred blobs are GPU-heavy~~ Removed in the third update.
12a. ~~The Careers "Flexible setup" card had a placeholder.~~ Done: all roles are on-site in Kadawatha, and the card now says so.
13. SEO: add an Open Graph share image, `sitemap.ts`, `robots.ts`, and Organization structured data (JSON-LD).

### Nice to have

14. A dark mode toggle (the brand red works well on black; see the Why Us section).
15. An interactive Australia map on About in place of the state tiles.
16. A "Which service do I need?" mini quiz that leads to the contact form with fields prefilled.
