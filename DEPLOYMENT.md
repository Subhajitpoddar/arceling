# Deployment Guide

The site is static HTML, CSS and JavaScript. It can be hosted on any web server. The optional `contact-handler.php` requires PHP 8.1+ and is intended for standard cPanel hosting.

---

## 1. Before you upload

### Replace the domain placeholders

Search all `.html` files, `robots.txt` and `sitemap.xml` for:

```text
https://your-domain.com
```

Replace with your live domain, including `https://`. Keep the trailing slash where present.

This affects:

- canonical URLs
- Open Graph URLs and images
- JSON-LD
- sitemap and robots

### Replace demo contact details

Search all `.html` files for:

```text
studio@bluebellinteriors.com
+91 00000 00000
+910000000000
Kolkata, West Bengal
https://wa.me/910000000000
```

Update the header, mobile menu, footer, contact page and WhatsApp link. Also update `site` in `assets/js/data.js`.

### Review content

- Replace sample testimonials.
- Replace illustrative statistics.
- Replace demo project narratives and photography.
- Review every `alt` attribute.
- Update `favicon.svg`, Open Graph images and the image manifest if needed.

### Check the form

Choose one:

**Option A — form service (recommended for static hosting)**

Set `formEndpoint` in `assets/js/data.js` to a Formspree/Basin/Getform endpoint.

**Option B — cPanel PHP**

Configure `contact-handler.php`, then set:

```js
formEndpoint: "contact-handler.php"
```

See section 4 below.

---

## 2. cPanel deployment

### 2.1 Build the upload package

Create a ZIP containing the **contents** of the project folder, not the folder itself:

```text
index.html
about.html
projects.html
project-details.html
services.html
contact.html
journal.html
404.html
.htaccess
contact-handler.php
site.webmanifest
robots.txt
sitemap.xml
assets/
```

Include the hidden `.htaccess` file. On Windows, enable “show hidden items” before zipping, or upload `.htaccess` separately through cPanel File Manager.

### 2.2 Upload

1. Log in to cPanel.
2. Open **File Manager**.
3. Enter `public_html` (or the document root for the domain/subdomain).
4. Upload the ZIP.
5. Use **Extract** and extract into `public_html`.
6. Delete the ZIP after extraction.

The final structure should look like:

```text
public_html/
├── index.html
├── assets/
├── ...
└── .htaccess
```

### 2.3 File permissions

Typical shared-hosting permissions:

- Directories: `755`
- HTML, CSS, JS, images, XML, TXT: `644`
- `contact-handler.php`: `644`
- `.htaccess`: `644`

Do not use `777`.

### 2.4 Select the PHP version

If using the PHP handler:

1. cPanel → **MultiPHP Manager** (or **Select PHP Version**).
2. Select PHP **8.1 or newer** for the domain.
3. Confirm `mail()` is enabled. If not, use a form service instead.

### 2.5 Enable SSL

1. cPanel → **SSL/TLS Status**.
2. Run AutoSSL or install the host’s free certificate.
3. Confirm both `http://` and `https://` resolve.
4. Update canonical/Open Graph URLs to `https://`.

Optionally force HTTPS by adding this to `.htaccess` after SSL is working:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} !=on
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
```

### 2.6 Test the live site

- Open the domain in a private window.
- Check the browser console for errors.
- Open every navigation link.
- Open all six project detail URLs.
- Submit the form and confirm the success message and email delivery.
- Visit a deliberately wrong URL and confirm `404.html` appears.
- Test on a phone and at 320 px width.
- Confirm images, fonts and the Three.js scene load over HTTPS.
- Run Lighthouse if available.

### 2.7 Caching

`.htaccess` sets long cache lifetimes for CSS, JS and images. If you update a file and do not see the change:

- clear the cPanel/server cache,
- clear the CDN cache if one is enabled,
- hard-refresh the browser,
- or rename the asset and update the reference (cache busting).

HTML is set to `Cache-Control: 0 seconds`, so page content updates immediately.

---

## 3. Static hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages)

1. Upload or connect the folder.
2. Publish the repository root as the site root.
3. No build command is required. Leave the build command empty and the output directory as `.` (or the repository root).
4. Configure a custom domain and HTTPS.
5. For the form, use a form service and set `formEndpoint`.
6. Netlify Forms can also be used by adding `netlify` and `name` attributes to the form and adapting the submission handler.

GitHub Pages does not execute PHP. Use a form service there.

---

## 4. cPanel form handler

`contact-handler.php` accepts a JSON `POST` and sends a plain-text email with `mail()`.

### Configure

At the top of `contact-handler.php`:

```php
$recipient = 'studio@bluebellinteriors.com';
$fromAddress = 'no-reply@your-domain.com';
```

Use an address on your own domain for `$fromAddress` to satisfy SPF/DMARC. Set a real `Reply-To` via the form’s email field.

### Connect

In `assets/js/data.js`:

```js
formEndpoint: "contact-handler.php"
```

### Test

Submit the form on the live HTTPS site. If the success state appears but no email arrives:

1. Check cPanel → **Track Delivery** or **Email Deliverability**.
2. Check the spam folder.
3. Confirm the recipient mailbox exists.
4. Confirm `mail()` is enabled.
5. Ask the host to check the PHP mail log.
6. If deliverability is unreliable, switch to a transactional form provider.

### Security notes

- The handler validates and length-limits every field.
- Newlines are removed from single-line fields to reduce header-injection risk.
- The honeypot field is checked.
- No file uploads are accepted.
- No credentials are stored in the file.
- For high-traffic sites, add rate limiting at the host or use a form provider.

---

## 5. SEO after launch

1. Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
2. Confirm `robots.txt` points to the correct sitemap.
3. Add the site to Bing Webmaster Tools if needed.
4. Validate the JSON-LD with the [Schema Markup Validator](https://validator.schema.org/).
5. Preview the Open Graph card with a social debugger.
6. Replace the placeholder canonical/OG URLs before submitting.

---

## 6. Performance notes

- The hero image is preloaded.
- Below-the-fold images use `loading="lazy"`.
- The Three.js renderer caps device pixel ratio at 1.7 and pauses when the hero is offscreen or the tab is hidden.
- The 3D scene is skipped below 768 px and when reduced motion is requested.
- Fonts use `display=swap`.
- CSS and JavaScript are local and small; no framework runtime.
- For further gains, convert images to WebP/AVIF and add `srcset` sizes.

---

## 7. Rollback

Keep the previous ZIP or a copy of `public_html` before replacing files. To roll back:

1. Delete the new files from `public_html`.
2. Upload/extract the previous ZIP.
3. Restore the previous `.htaccess` if it was changed.
4. Clear server and browser caches.

---

## 8. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Page loads without styles | Wrong upload path or missing `assets/css` | Confirm `assets/` sits beside `index.html` |
| `.htaccess` missing after upload | Hidden file not included in ZIP | Upload it separately via File Manager |
| Form shows success but no email | PHP `mail()` disabled or spam filtering | Use a form provider; check Track Delivery |
| 404 page not shown | `.htaccess` not active or host ignores `ErrorDocument` | Confirm Apache allows `.htaccess`; set 404 in cPanel |
| Three.js scene missing | CDN blocked or WebGL unavailable | Fallback wireframe is intentional; host Three.js locally if needed |
| Fonts look different | Google Fonts blocked | System font fallback is defined; self-host fonts for full control |
| Project page shows first project | Invalid `?id=` value | Use one of the ids listed in README |
