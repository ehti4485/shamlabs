# Ehtisham Ul Haq: Personal Portfolio

Static portfolio (plain HTML, CSS, JavaScript) built on the open-source
[vCard personal portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) design by codewithsadee (MIT, see LICENSE).
No build step, no backend, no secrets: it deploys to GitHub Pages as-is.

## Deploy on GitHub Pages
1. Create a GitHub repository and push these files to the `main` branch (the files must be at the repo root).
2. In the repo go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site at
   `https://<username>.github.io/<repo>/` (all asset paths are relative, so sub-paths work).

Local preview: `python3 -m http.server 8000` then open http://localhost:8000

## Custom domain (shamlabs.online), later
1. In **Settings → Pages → Custom domain** enter your domain, or add a file named `CNAME` containing just the domain.
2. At your DNS provider (Cloudflare etc.): for an apex domain add four `A` records to
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   for a subdomain add a `CNAME` record pointing to `<username>.github.io`.
3. Enable **Enforce HTTPS** once the certificate is ready.
Note: shamlabs.online currently hosts your tech site, so consider a subdomain such as `portfolio.shamlabs.online`.
If you use a different URL, update the canonical/og URLs in `index.html`, `robots.txt` and `sitemap.xml`.

## Editing content
- Everything is in `index.html` (About, Resume, Projects, Contact). Project previews are SVGs in `assets/images/p-*.svg`; replace with real screenshots (same name or update the `<img>` path).
- The contact form posts to Formspree (`https://formspree.io/f/mykvzveg`). The first submission may ask you to confirm the form by email in your Formspree account.
- Project screenshots are `assets/images/shot-*.webp`.
