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
  lib/          metadata, structured data, Markdown, form handling
scripts/        post-build steps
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

To replace an image, keep the same file name. The build creates smaller WebP versions of each JPEG, so export the originals at these sizes:

| File | Size |
| --- | --- |
| `portrait.jpg` | 960 × 1200 |
| `applied-instruments.jpg`, `hazardco.jpg`, `rangitoto.jpg`, `kinsley.jpg`, `dt-construction.jpg` | 1600 × 1000 |
| `applied-cover.jpg` (wide case study image) | 1920 × 960 |
| `applied-filter.jpg`, `applied-product.jpg` | 1600 × 1200 |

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

Give the project a `caseStudy` object, using Applied Instruments as the template. The next build creates `/work/new-client/`, adds it to the sitemap and points the card at it. `result`, `quote` and `video` are optional. For a tool instead of a website, set `ownTool`, as Rollcheck does. The build crops the cover to 1200 × 630 for link previews. A concept sets its own `shareImage`. Set `updated` to the date you last changed it. TypeScript flags any other missing field.

## Search and AI visibility

The build writes these from the same data files, so they stay in step with the pages:

- `/llms.txt`, a short site summary for AI tools
- `index.md` next to each page, a Markdown version of it
- `sitemap.xml`, dated from `updated` in `site.ts` and in each case study. Change those dates when you change the content.
- JSON-LD for the person, business, services and case studies

`robots.txt` allows search and AI answers (`Content-Signal: search=yes, ai-input=yes`) and states no preference on AI training. Edit it in `src/app/robots.txt/route.ts`.

## Set up the contact form

The form posts `FormData` to any endpoint that accepts it. Copy `.env.example` to `.env.local` and fill in one of these:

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

## Analytics

Cloudflare Web Analytics counts visits without cookies. Its site token is `analyticsToken` in `src/data/site.ts`. Leave it empty to turn analytics off. It never runs in `npm run dev`.

## Deploy to Hostinger

Pushing to `main` deploys the site. GitHub Actions builds it and commits `out/` to the `deploy` branch, which Hostinger pulls into `public_html`.

The build reads the form settings from repository variables, under **Settings > Secrets and variables > Actions > Variables**: `NEXT_PUBLIC_FORM_ENDPOINT` and, for Web3Forms, `NEXT_PUBLIC_FORM_ACCESS_KEY`.

In hPanel, Git deployment must point at `deploy`, not `main`. `main` holds only source code, so the server would answer 403.

### What .htaccess does

`public/.htaccess` is copied into `out/` on every build. It:

- redirects `http` and `www` to `https://johnmacaday.com`
- gives pages clean URLs with a trailing slash, such as `/contact/`
- shows `404.html` for missing pages
- serves `index.md` to clients that ask for `text/markdown`, and links to it and `llms.txt` in a `Link` header
- sets long caching for the hashed files in `_next/static`
