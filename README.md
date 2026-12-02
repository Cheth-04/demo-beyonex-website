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
| `LINKEDIN_URL` | Approved HTTPS LinkedIn company profile URL. |
| `GITHUB_ORG_URL` | Approved HTTPS GitHub organisation URL. |
| `WHATSAPP_NUMBER` | Approved WhatsApp number with country code and digits only. An initial `+` is accepted. |

Blank contact and profile settings hide their footer links. To publish a founder profile, enter the approved name and any approved background, expertise, LinkedIn URL and photo in the `founder` object in `src/config/site.ts`. Give the photo a path under `public/images` and supply its width and height. The section appears once a name is provided.

The enquiry form defaults to INR and offers USD. Changing currency clears the selected budget. The phone or WhatsApp field is optional. The draft includes the chosen currency, budget and timeline. Visitors review it before copying it or opening their own email app. JavaScript is required. The copy option is available when an email handler is unavailable or truncates a long draft. See `/privacy` for the site's data handling.

## Architecture

- `src/app` holds six main pages, a privacy page, four data-driven portfolio pages, crawl metadata and the 404 page.
- `src/components/layout`, `sections` and `ui` hold the shell, shared page sections, diagrams and accessible form.
- `src/data/content.ts` defines services, solutions, portfolio entries, principles and project steps. Add a portfolio entry there to generate a detail route. For verified project content, add optional screenshots, demo video, GitHub and live demo URLs, problem statement, solution overview, implementation details or verified results. Store screenshots under `public/images` with dimensions, alt text and an optional caption. Project illustrations display when screenshots are absent.
- `src/config/site.ts` and `src/lib/metadata.ts` centralise site configuration and metadata.
- `src/lib/enquiry.ts` holds the shared enquiry fields, parsing and validation. The draft is one consumer of that structured input. A future LeadFlow integration can reuse the parser and validation in a server-side handler with server-only credentials. Add sending feedback only after the server confirms receipt, and update the privacy page when data handling changes.
- `src/styles/globals.css` holds Tailwind CSS integration and shared style rules.
- `public/brand` and `public/images` hold brand assets and hero artwork. See [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md) for usage.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm audit
npm start
```

Use a Next.js-compatible Node.js host for production. The contact page reads `?service=<slug>` and `?solution=<slug>` at request time. A valid service takes precedence if both are present. Set the approved HTTPS origin, enquiry address and public links in the host’s environment before building, and use the same values at runtime. Run `npm ci` and `npm run build` on the host or in its build pipeline, then serve with `npm start`.

Production builds use Next.js’s Webpack mode. The development server uses Turbopack.

Before opening the site to visitors, verify the canonical URL, sitemap, social preview, public links and a draft addressed to the approved inbox. Review the privacy page against your chosen host’s logging practices.
