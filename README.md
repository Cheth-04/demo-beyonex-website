# Beyonex website

Beyonex’s marketing website covers services, proposed solutions, technical demonstrations, the working process and project enquiries. It uses Next.js App Router, strict TypeScript, Tailwind CSS, Motion for React, Lucide React and ESLint. Inter and Space Grotesk are bundled locally through Fontsource.

## Local development

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The site runs locally with blank configuration.

## Configuration

Copy `.env.example` to `.env.local` to test an approved configuration. Restart development or rebuild and restart production after changing site settings.

| Setting | Purpose |
| --- | --- |
| `SITE_URL` | Official origin, including scheme. The value supplies canonical URLs, the social preview image, the organization URL and the sitemap. While blank, pages carry noindex metadata, robots.txt disallows crawling and the sitemap contains no URLs. |
| `CONTACT_EMAIL` | Public address for project enquiries. When blank, visitors can prepare and copy a draft. With an approved address, the draft also offers to open the visitor’s email app. |
| `socialLinks` in `src/config/site.ts` | Approved public profile links. An empty array hides social links. |

The form prepares an email on the visitor’s device. Visitors review the text, then send it from their own mail app. The website stores no enquiry records. JavaScript is required to validate the form and prepare a draft. The copy option is available as a fallback when an email handler is unavailable or truncates a long draft.

## Architecture

- `src/app` holds six top-level pages, four data-driven portfolio pages, crawl metadata and the 404 page.
- `src/components/layout`, `sections` and `ui` hold the shell, shared page sections, diagrams and accessible form.
- `src/data/content.ts` defines services, solutions, portfolio entries, principles and project steps. Add a portfolio entry there to generate a detail route.
- `src/config/site.ts` and `src/lib/metadata.ts` centralise site configuration and metadata.
- `src/styles/globals.css` holds Tailwind CSS integration and shared style rules.
- `public/brand` and `public/images` hold brand assets and hero artwork. See [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md) for usage.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Use a Next.js-compatible Node.js host for production. The contact page reads the solution enquiry query at request time. Set the approved HTTPS origin and public enquiry address in the host’s environment before building, and use the same values at runtime. Run `npm ci` and `npm run build` on the host or in its build pipeline, then serve with `npm start`.

Production builds use Next.js’s Webpack mode. The development server uses Turbopack.

Before opening the site to visitors, verify the canonical URL, sitemap, social preview and a draft addressed to the approved inbox.
