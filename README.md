# Auréa Beauty Lounge — Demo Website

A complete, responsive, single-page beauty parlour website built with **plain HTML, CSS and
vanilla JavaScript**. No build step, no frameworks, no external CDN requests — just open
`index.html` (or upload the folder to any host) and it works.

---

## 1. File structure

```
index.html            All page sections + inline SVG icons
css/styles.css        Design tokens, layout, components, animations, responsive rules
js/main.js            Nav, scroll reveals, gallery lightbox, WhatsApp links
assets/img/           Optimised images (.webp + .jpg fallbacks)
assets/fonts/         Self-hosted Cormorant Garamond + Jost (.woff2)
```

Total payload: ~2.4 MB including every image (each image is 25–95 KB, WebP first
with a JPEG fallback via `<picture>`).

---

## 2. Sections included

| # | Section | Notes |
|---|---------|-------|
| 1 | Hero | Full-bleed salon image, "Enhance Your Natural Beauty.", Book Appointment + Explore Services, trust stats |
| 2 | About Us | Salon/therapist photo, brand story, three care highlights, founder signature |
| 3 | Services | Six cards — Hair, Facial & Skin, Bridal, Hair Spa, Mani/Pedi, Waxing & Threading — each with starting price + WhatsApp book link |
| 4 | Gallery | 8-image grid with hover captions and a lightbox (keyboard + swipe support) |
| 5 | Why Choose Us | Professional Experts · Quality Products · Hygienic Environment · Friendly Service |
| 6 | Testimonials | 3 review cards, each clearly marked **"Demo review"** |
| 7 | CTA band | "Your moment of calm is one message away" + WhatsApp / phone |
| 8 | Contact | Phone, address, opening hours, WhatsApp button, Google Maps placeholder |
| 9 | Footer | Salon name, quick links, service links, social icons, contact details |

---

## 3. The two things you'll want to change

### a) WhatsApp number
Open `js/main.js`, edit the config block at the top:

```js
var SALON = {
  name: 'Auréa Beauty Lounge',
  whatsapp: '919876543210',   // ← country code + number, digits only, no + or spaces
  defaultMessage: "Hello Auréa Beauty Lounge! I'd like to book an appointment. ..."
};
```

Every WhatsApp button on the page (header, hero, service cards, contact, footer, floating
button) updates automatically, because they all share the `data-whatsapp` attribute.
To use a different message for one button, add `data-message="..."` to that element.

### b) Phone, address, hours, email
Search `index.html` for `98765 43210`, `Indiranagar`, `hello@aureabeauty.example` and
`Monday – Saturday` — each appears in the Contact section and the Footer.

### c) Google Map
In `index.html`, replace the whole `<div class="map-placeholder">…</div>` block with your
embed, keeping the same wrapper class:

```html
<div class="map-placeholder reveal">
  <iframe src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
          width="100%" height="100%" style="border:0;position:absolute;inset:0"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"
          title="Auréa Beauty Lounge location"></iframe>
</div>
```

Copy the embed code from Google Maps → Share → Embed a map.

---

## 4. Design system

| Token | Value | Used for |
|-------|-------|----------|
| `--cream` | `#FEFBF8` | Page background |
| `--blush-50 / 100 / 200` | `#FDF6F3` / `#F9EAE4` / `#F3DCD3` | Section tints, chips, icons |
| `--rose-deep` | `#C08471` | Buttons, accents, links |
| `--rosegold` | `#B98A6D` | Eyebrow labels, tags |
| `--ink` | `#35292A` | Headings |

- **Display type:** Cormorant Garamond (elegant serif, italic used for emphasis words)
- **Body type:** Jost (clean geometric sans, generous letter-spacing on labels)
- Both fonts are self-hosted, so the page also renders correctly offline.

---

## 5. Interactions

- Sticky header that turns from transparent (over the hero) to frosted cream on scroll
- Active nav-link tracking while scrolling
- Scroll-triggered fade/rise reveals (IntersectionObserver, staggered via `--d`)
- Hover: card lift + image zoom, button sheen sweep, icon swaps, underline reveals
- Gallery lightbox: click, ← → keys, Esc, swipe, click-outside, focus is restored on close
- Mobile: slide-in panel with scrim, animated burger, Esc/scrim/resize close, body-scroll lock
- Floating WhatsApp button (pulsing halo) and back-to-top button
- Smooth scrolling with header offset; all in-page links resolve to real sections
- Full `prefers-reduced-motion` support — animations are disabled for users who ask for that

---

## 6. Responsive behaviour

| Breakpoint | Layout |
|------------|--------|
| ≥ 1081px | 4-column gallery, 3-col services, 4-col "why", 3-col testimonials, 4-col footer |
| ≤ 1080px | Mobile nav takes over, 2-col services / why / testimonials, 3-col gallery |
| ≤ 860px | Single-column About and Contact, 2-col gallery, 1-col testimonials |
| ≤ 640px | Everything single column, stacked footer, hero buttons full width |

Tested in Chromium at 390 px, 820 px and 1440 px wide; no horizontal overflow and no
console errors.

---

## 7. Notes

- All copy, prices, reviews, phone number and address are **placeholders for demonstration**.
  Testimonial cards are explicitly labelled "Demo review" and the footer carries a demo notice.
- Images are royalty-free/generated stock used for layout demonstration; swap in the salon's
  own photography before going live (keep filenames or update the `src`/`srcset` pairs).
- The older `.jpg` files sit next to each `.webp` purely as fallbacks for legacy browsers;
  you can delete the `.jpg` files if you only target modern browsers.
