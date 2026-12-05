# Bluebell Interiors

A premium, cinematic portfolio for an interior architecture and design studio. Built with semantic HTML, hand-written CSS, vanilla JavaScript, Three.js and GSAP. No framework, no build step, no database.

The demo is branded as **Bluebell Interiors** because the supplied project photography carries that studio name. It is designed as a bespoke concept that can also be re-skinned and sold as a reusable template — all projects, services, testimonials and journal content live in one editable data file.

| Desktop | Mobile |
| --- | --- |
| ![Desktop homepage](preview/home-desktop.png) | ![Mobile homepage](preview/home-mobile.png) |

---

## 1. What is included

- Seven complete pages plus a custom 404 page.
- A full-screen cinematic hero with a sign-up-free Three.js architectural sculpture.
- GSAP + ScrollTrigger motion: clip reveals, parallax, counters, staggered text, process progress and magnetic buttons.
- Asymmetric project grid, category filters and a dynamic project-detail template.
- Six detailed services rendered from reusable data.
- Contact form with client-side validation, success and error states.
- Optional PHP form handler for cPanel hosting.
- Responsive layouts tested at 320, 390, 768, 1440 and 1920 px.
- WebGL fallback, reduced-motion support, keyboard navigation, visible focus states and skip link.
- SEO metadata, Open Graph, JSON-LD, sitemap, robots.txt and web manifest.
- Local image assets, image manifest and deployment notes.

---

## 2. Quick start

The site must be opened through a local server, not by double-clicking the HTML file. The project uses root-relative-free paths, but a server is still the correct way to test the form, fonts and browser security model.

### Python

```bash
cd dsh-pro-arceling
python -m http.server 8080
```

Open <http://127.0.0.1:8080/>.

### Node

```bash
npx serve .
```

### PHP built-in server (optional, if testing the PHP handler)

```bash
php -S 127.0.0.1:8081
```

Then open <http://127.0.0.1:8081/>.

---

## 3. Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home, hero, introduction, selected work, services, process, philosophy, testimonials, archive, CTA, contact teaser |
| `about.html` | Studio story, values and point of view |
| `projects.html` | Filterable project archive |
| `project-details.html` | Dynamic case-study template driven by `?id=` |
| `services.html` | Full service descriptions, deliverables and engagement models |
| `journal.html` | Studio notes and full article excerpts |
| `contact.html` | Contact details, WhatsApp, form and FAQ |
| `404.html` | Custom not-found page |

Example project URL:

```text
project-details.html?id=modern-atelier
```

Valid ids: `golden-residence`, `urban-serenity`, `executive-suite`, `minimal-living`, `grand-retreat`, `modern-atelier`.

---

## 4. Folder structure

```text
.
├── index.html
├── about.html
├── projects.html
├── project-details.html
├── services.html
├── journal.html
├── contact.html
├── 404.html
├── contact-handler.php        # optional cPanel form endpoint
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .htaccess
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── data.js            # all editable content
│   │   ├── main.js            # rendering, nav, filters, form
│   │   ├── animations.js      # GSAP + ScrollTrigger
│   │   ├── interactions.js    # cursor, page transitions, links
│   │   └── three-scene.js     # Three.js hero sculpture
│   └── images/
│       ├── archive/           # supplied Bluebell detail photography
│       └── project-*.jpg      # demo project photography
├── source-assets/             # original supplied photos and video (not deployed)
├── tools/                     # local verification scripts
├── README.md
├── IMAGE-MANIFEST.md
└── DEPLOYMENT.md
```

---

## 5. Dependencies

Pinned CDN versions are used:

- [Three.js 0.171.0](https://cdn.jsdelivr.net/npm/three@0.171.0/build/three.module.js)
- [GSAP 3.12.5](https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js)
- [ScrollTrigger 3.12.5](https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js)
- Google Fonts: Space Grotesk, Inter, Playfair Display

There is no package manager, bundler or framework dependency. If you need a fully offline build, download the three CDN files into `assets/vendor/` and update the URLs in `index.html` and `assets/js/three-scene.js`.

Three.js is loaded dynamically. If the CDN or WebGL is unavailable, the CSS architectural wireframe fallback remains visible. GSAP is also progressive: if it fails to load, the site adds `.no-gsap` and all content stays visible.

---

## 6. Replacing demo content

### 6.1 Global content — `assets/js/data.js`

Edit `window.BLUEBELL`:

- `site` — studio name, email, phone, address, hours, social links, form endpoint.
- `stats` — illustrative metrics.
- `projects` — title, category, type, location, year, area, duration, summary, narrative, scope, gallery images and alt text.
- `services` — icon number, title, short description, full description and deliverables.
- `process` — five process steps.
- `testimonials` — sample client quotes.
- `journal` — article metadata, excerpt, image and body paragraphs.
- `values` — about-page principles.

Adding a project automatically adds it to the projects archive, the filters, the detail template and the “next project” rotation. The homepage shows the first six by default; raise `data-limit` on the homepage grid if you want more. Keep each `id` unique and URL-safe.

### 6.2 Brand text in HTML

Some editorial copy is intentionally kept in HTML so the page reads as a designed composition rather than a template. To rebrand, search and replace:

- `Bluebell` / `BLUEBELL`
- `studio@bluebellinteriors.com`
- `+91 00000 00000`
- `+910000000000`
- `Kolkata, West Bengal`
- `https://your-domain.com`
- `https://wa.me/910000000000`

Contact links appear in the header, mobile menu, footer and contact page. Replace all of them.

### 6.3 Demo statistics and testimonials

The following are illustrative placeholders, not verified claims:

- `10+ years`
- `48+ spaces`
- `6 disciplines`
- `92% referral rate`
- Three “Sample Client A/B/C” testimonials

Replace them with verified numbers and approved client quotes before launch. The testimonial section visibly labels them as samples.

### 6.4 Project stories

The six project narratives are written as representative demo case studies. They are not verified historical claims. Use real project descriptions, scope and photography before publishing.

### 6.5 Images

Replace the files in `assets/images/` while keeping the same filenames, or update the paths in `data.js` and the page HTML. See [IMAGE-MANIFEST.md](IMAGE-MANIFEST.md) for the current source and licence notes.

Recommended replacement sizes:

- Hero / CTA: 2000 × 1333 px, landscape, under 500 KB.
- Project landscape: 1600 × 1200 px, under 400 KB.
- Project portrait: 1200 × 1500 px, under 400 KB.
- Intro portrait: 1400 × 1800 px, under 500 KB.

Use WebP or AVIF if your host supports it, and keep descriptive `alt` text.

---

## 7. Contact form

### Demo mode

`site.formEndpoint` is empty by default. The form validates, shows a success state and does not transmit data. This is intentional so the template works immediately on a static local server.

### Connecting a form service

In `assets/js/data.js`:

```js
formEndpoint: "https://formspree.io/f/your-id"
```

The site sends a JSON `POST` with:

```json
{
  "name": "...",
  "email": "...",
  "phone": "...",
  "projectType": "...",
  "budget": "...",
  "message": "...",
  "page": "...",
  "submittedAt": "..."
}
```

Formspree, Basin, Getform and similar services accept this shape. The endpoint must allow your site origin and return a 2xx response.

### cPanel PHP handler

An optional `contact-handler.php` is included. Before using it:

1. Open `contact-handler.php` and set `$recipient` and `$fromAddress` to real addresses on your domain.
2. Upload it to the same folder as `contact.html`.
3. Set `formEndpoint: "contact-handler.php"` in `data.js`.
4. Confirm that your host allows PHP `mail()`; many shared hosts do, but deliverability is better through a transactional provider.

The handler validates all fields server-side, rejects header injection, silently accepts honeypot submissions and returns JSON.

---

## 8. Accessibility and motion

- All navigation is keyboard accessible and the mobile menu traps focus and closes on `Escape`.
- Form fields have labels, inline errors and `aria-invalid` state.
- The page has a skip link and visible `:focus-visible` styling.
- `prefers-reduced-motion` removes the WebGL scene, particles, marquee and entrance animations, and leaves content visible.
- The custom cursor only appears after the first mouse movement and is disabled for touch and reduced-motion users.
- Images have descriptive alt text; decorative SVG is hidden from assistive technology.
- Colour contrast uses ivory `#F5F2EB` on near-black `#0A0A0A`, with muted text `#A6A6A6` and `#8F8B82` for small labels. axe-core reports no WCAG AA violations at the tested viewport.

---

## 9. Verification performed

The build was checked with headless Chrome at 320, 390, 768, 1440 and 1920 px:

- No horizontal overflow (`scrollWidth === clientWidth`) on all pages at 320 px.
- No broken local images.
- No JavaScript exceptions in the page console.
- Mobile menu opens, locks scroll, traps focus and closes with `Escape`.
- Project filters return the correct counts (All 6, Residential 4, Commercial 2).
- Empty form submission produces six field errors; a valid submission shows the success state.
- WebGL fallback is active on small screens and when WebGL is unavailable.
- Link and anchor check passes for all local assets.
- `html-validate` reports zero HTML errors across all pages.
- axe-core reports zero accessibility violations across all 8 pages.
- Reduced-motion and CDN-blocked fallbacks keep all content visible.

You can rerun the checks after editing:

```bash
node tools/check-links.mjs
node tools/test-pages.mjs 320 720
node tools/test-interactions.mjs
```

The browser scripts expect Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Edit the `CHROME` constant in each file for another machine.

---

## 10. Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for cPanel, static hosting and form integration steps.

---

## 11. Credits

- Design and front-end: Bluebell Interiors concept build.
- Three.js: [threejs.org](https://threejs.org/), MIT licence.
- GSAP: [gsap.com](https://gsap.com/), standard licence.
- Fonts: Google Fonts, SIL Open Font License.
- Demo photography: Unsplash and supplied Bluebell project images. See [IMAGE-MANIFEST.md](IMAGE-MANIFEST.md).
