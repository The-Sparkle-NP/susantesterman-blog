# susantesterman.com

Susan Testerman's personal blog — health, wellness, aesthetics, beauty, and lifestyle. Built with Astro, designed to earn money from Google AdSense.

---

## What's in here

- **4 starter posts** (placeholders in your voice) at `src/content/blog/`
- **4 category pages**: Wellness, Beauty, Aesthetics, Lifestyle
- **About**, **Contact**, and **Privacy Policy** pages (required for AdSense approval)
- **AdSense-ready** — just drop your publisher ID in one file
- **RSS feed** at `/rss.xml`
- **Sitemap** at `/sitemap-index.xml`
- **Open Graph + Twitter cards** on every page
- **Mobile responsive** with a hamburger menu

---

## Daily driving: adding a new post

1. Make a new file in `src/content/blog/` called `my-post-slug.md` (no spaces, lowercase, dashes)
2. Paste the frontmatter below and start writing:

```markdown
---
title: 'Your post title'
description: 'One sentence that shows up on the homepage and in Google results.'
pubDate: 'Nov 30 2026'
heroImage: '../../assets/your-image.jpg'
category: 'wellness'   # wellness | beauty | aesthetics | lifestyle
tags: ['sleep', 'hormones']
featured: false        # set true to pin to homepage hero
draft: false           # set true to hide while editing
---

Your writing here. Plain text. Markdown.

## This becomes a heading.

> This becomes a pull quote.

- Lists work too
- Just like this
```

3. Drop your image into `src/assets/` and reference it in `heroImage`
4. Save. The dev server reloads instantly.

### Ways to add posts without touching code

- Just tell me — "Claude, write a new post about X in my voice" — paste the finished one here and I'll commit it.
- Or write in Notion/Google Docs and paste into a new .md file.

---

## Running locally

```bash
npm run dev
```

Opens at `http://localhost:4321`.

---

## Deploying (free on Cloudflare Pages)

1. **Buy a domain** (Namecheap or Cloudflare Registrar — Cloudflare is cheaper, ~$10/yr)
2. **Push the code to GitHub** (I can walk you through this — it's 3 commands)
3. **Connect GitHub to Cloudflare Pages**:
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com) → Pages → Connect to Git
   - Pick this repo
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Click Deploy
4. **Connect your domain**: in Cloudflare Pages → Custom domains → add your domain. It handles the DNS automatically.

Alternative free hosts: Netlify, Vercel, GitHub Pages. All work with Astro.

---

## Setting up Google AdSense (the actual money part)

### Timeline realities

- You usually need **~15–25 published posts** with real content before Google approves you.
- Approval takes **2–6 weeks** after you apply.
- **These niches (health/wellness/beauty) can pay well** — but the first dollar takes patience.

### Steps

1. **Publish your site and get traffic trickling in** (even a handful of visitors a day is enough to apply).
2. Go to [google.com/adsense](https://www.google.com/adsense) and create an account.
3. Add your site URL.
4. Google gives you a **publisher ID** that looks like `ca-pub-1234567890123456`.
5. Open [`src/consts.ts`](src/consts.ts) in this project and paste the ID into `ADSENSE_PUBLISHER_ID`.
6. Google gives you an **ads.txt line** — paste it into [`public/ads.txt`](public/ads.txt) replacing the comments.
7. Google reviews. If you're approved, auto-ads start showing immediately. The placeholder boxes in the layout become real ads.
8. (Optional) Create specific ad units in the AdSense dashboard. Each gives you a **slot ID**. Pass it to `<AdSlot slot="1234567890" />` for manual placements with better RPM than auto-ads.

### What's already wired up for you

- Auto-ads script loads sitewide once you set the publisher ID (see `src/components/BaseHead.astro`).
- Three hand-placed ad slots:
  - Homepage (between categories and recent posts)
  - Every blog post (after the content)
  - Archive page (after the third post in the grid)
- `ads.txt` file exists at `public/ads.txt`
- Privacy policy covers AdSense, Google Analytics, affiliate links, and children's privacy (required for approval).

### Google Analytics (optional but recommended)

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get your Measurement ID (looks like `G-XXXXXXXXXX`)
3. Paste into `GA_MEASUREMENT_ID` in `src/consts.ts`

---

## Replacing the hero images

The 5 placeholder images in `src/assets/` are generic Astro template artwork. **Replace them** with your own photos — your own skin flat-lays, product shots, aesthetic lifestyle images, or licensed stock from Unsplash.

If you don't have photos yet, Unsplash has gorgeous free ones at [unsplash.com](https://unsplash.com). Search terms that work for these niches: *skincare flat lay*, *morning coffee ritual*, *linen bedroom*, *moody florals*, *soft morning light*.

---

## Changing the brand

Everything branded lives in **three files**:

- **`src/consts.ts`** — site title, tagline, author name, category names
- **`src/styles/global.css`** — colors (`--accent`, `--cream`, `--ink` at the top)
- **`src/components/Header.astro`** — the "S" circle logo in the top left

If you change `SITE_TITLE` in `consts.ts`, that cascades everywhere automatically.

---

## The pre-launch AdSense checklist

Before applying for AdSense, make sure you have:

- [ ] A **real custom domain** (not `.pages.dev` or `.netlify.app`)
- [ ] **15+ original posts**, each 600+ words
- [ ] Posts spread across all 4 categories (avoid one-niche-only sites)
- [ ] **About** page with real information about you
- [ ] **Contact** page with a real email address
- [ ] **Privacy Policy** page (done ✓)
- [ ] **Clean navigation** (done ✓)
- [ ] **Fast page load** (Astro ships at 95+ on PageSpeed out of the box ✓)
- [ ] **No copied content** — AdSense will reject you for this. Keep it in your voice.
- [ ] **At least a few weeks of post history** (space your dates out — don't publish 15 posts on one Tuesday)

---

## Tech

- [Astro](https://astro.build) 5 — static site generator
- Markdown + MDX for posts
- TypeScript strict mode
- Google Fonts: Fraunces (serif headlines), Inter (body)
- RSS + Sitemap built-in

No database. No admin panel. Nothing to hack. The entire site rebuilds in under 2 seconds whenever you change anything.
