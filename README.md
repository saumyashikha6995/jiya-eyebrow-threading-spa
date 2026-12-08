# Jiya Eyebrow Threading and Spa website

A fast, static website for the salon, built with [Astro](https://astro.build).
It builds to plain HTML and CSS, so it can be hosted anywhere: Hostinger, Netlify,
Cloudflare Pages or GitHub Pages.

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321. Pages reload as you edit.

To see the finished build exactly as it will be hosted:

```bash
npm run build
npm run preview
```

## Pages

| Page | File |
| --- | --- |
| Home | `src/pages/index.astro` |
| Services and prices | `src/pages/services.astro` |
| Book a visit and ways to pay | `src/pages/book.astro` |
| Gallery | `src/pages/gallery.astro` |
| About | `src/pages/about.astro` |
| Visit us (contact) | `src/pages/contact.astro` |
| Policies | `src/pages/policies.astro` |

## Updating salon details

Address, phone, hours, prices, the booking link and payment links all live in
**`src/data/salon.ts`**. Every placeholder is marked `TODO`.

- **Prices:** edit the `menu` list.
- **Booking:** set `booking.url` to the booking page (for example Square Appointments, Fresha or Booksy).
- **Card payments:** set `payments.cardUrl` to a Stripe or Square payment link.
- **Crypto payments:** set `payments.cryptoUrl` to a Coinbase Commerce checkout link.
  Until a link is set, the site shows "Coming soon" instead of a broken button.
- **Launch:** set `draft: false` to remove the review banner and let search engines index the site.

## Gallery photos

Save the salon's photos (original files, not screenshots) in `public/images/gallery/`,
then list them in `src/components/InstaGrid.astro`. Only use client photos with the client's permission.

## Hosting on Hostinger later

1. Run `npm run build`.
2. In Hostinger's hPanel, open **File Manager** and go to `public_html`.
3. Upload everything inside the `dist/` folder.
