# johnmacaday.com

My portfolio site, built with Next.js (App Router), TypeScript and Tailwind CSS. It exports to plain static files, so it runs on ordinary shared hosting.

- Content lives in typed data files, separate from the components
- Case study pages, the sitemap and metadata are generated from that data at build time
- Only the mobile menu, project filter and contact form ship as client components
- Filter animation uses the View Transitions API and scroll reveals use CSS, with no animation library

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ locally
npm run lint
npm run typecheck
```

## Structure

```
src/
  app/          routes, sitemap, robots, 404
  components/   layout, ui, home, case-study, contact
  data/         site.ts and projects.ts, all the content
  lib/          metadata, form validation and submit, small helpers
public/         images, resume.pdf, .htaccess
```

## Edit content

| What | Where |
| --- | --- |
| Name, email, GitHub, hours, page copy | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Colours, type sizes, radii | `src/app/globals.css` |
| Photos and screenshots | `public/images/` |
| Resume | `public/resume.pdf` |

Search the `src/data` folder for `TODO` to find placeholders. Placeholder text is in `[SQUARE BRACKETS]`.

To replace an image, keep the same file name. The build does not resize images, so export them at these sizes and compress them first (aim for under 200 KB):

| File | Size |
| --- | --- |
| `portrait.jpg` | 960 × 1200 |
| `applied-instruments.jpg`, `hazardco.jpg`, `rangitoto.jpg`, `kinsley.jpg` | 1600 × 1000 |
| `applied-filter.jpg`, `applied-product.jpg` | 1600 × 1200 |

`applied-instruments.jpg` is also the wide image on the case study page, where the top and bottom are cropped slightly.

## Add a project

Add an object to `projects` in `src/data/projects.ts`:

```ts
{
  slug: "new-client",
  title: "New Client",
  description: "What I did and why it mattered.",
  tags: ["Full build", "WooCommerce"],
  filters: ["build"], // "build", "custom" or "seo"
  image: { src: "/images/new-client.jpg", alt: "New Client website" },
  url: "https://example.com/",
}
```

The card links to the live site.

### Add a case study

Give the project a `caseStudy` object, using Applied Instruments as the template. The next build creates `/work/new-client/`, adds it to the sitemap and points the card at it. TypeScript flags any missing field.

## Set up the contact form

The form posts JSON to any endpoint that accepts it. Copy `.env.example` to `.env.local` and fill in one of these:

**Web3Forms**

```
NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit
NEXT_PUBLIC_FORM_ACCESS_KEY=your-access-key
```

**Formspree**

```
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

These values are built into the site, so run `npm run build` again after changing them. Without an endpoint the form shows its error message and the email address.

## Deploy to Hostinger

1. Fill in `.env.local`, then run `npm run build`.
2. In hPanel, open **Files > File Manager** and go to `public_html`.
3. Download a backup of what is there now.
4. Remove the old main-site files only. **Keep the folder that serves `wp.johnmacaday.com`** (check its path under **Domains > Subdomains**) and keep `.well-known` if it exists.
5. If there is already an `.htaccess` in `public_html`, save a copy. The upload replaces it.
6. Upload everything **inside** `out/` to `public_html`, not the `out` folder itself. Zipping the contents and extracting them there is fastest. Include the hidden `.htaccess` file.
7. Check that `johnmacaday.com`, `/contact/`, `/work/applied-instruments/` and a made-up address (for the 404 page) all load, then check that `wp.johnmacaday.com` still works.
8. Send yourself a test message through the form.

For later updates, delete the old `_next` folder, then upload the new `out/` contents over the rest.

### What .htaccess does

`public/.htaccess` is copied into `out/` on every build. It:

- redirects `http` and `www` to `https://johnmacaday.com`
- gives pages clean URLs with a trailing slash, such as `/contact/`
- shows `404.html` for missing pages
- sets long caching for the hashed files in `_next/static`

The redirects only apply to `johnmacaday.com` and `www.johnmacaday.com`, so the `wp` subdomain is left alone.
