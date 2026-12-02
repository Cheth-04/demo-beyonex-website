# Beyonex project instructions

## Brand and content

- Use Beyonex as the brand name, “Technology Beyond Boundaries.” as the tagline, and “Build smarter. Go beyond.” as the home headline.
- Describe Beyonex as an independent, newly established technology solutions brand. Focus on practical engineering, business needs, reliability, transparent communication, maintainable software and responsible AI.
- Keep copy relevant to small and medium businesses, startups, educational institutions, digital agencies and international clients seeking digital transformation.
- Use the Modern Enterprise design system in [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md). Keep the dark surfaces, restrained blue accents, Space Grotesk headings, Inter body text and custom double-chevron mark.
- Make the benefits of each service concrete. Keep automation, AI, websites, custom software and infrastructure represented consistently.
- Label LeadFlow, Assist and Deploy as under development until their statuses are explicitly verified. Give each solution a project enquiry link.
- Describe portfolio entries as technical demonstrations. Keep architecture and technologies factual. Use the existing project data and detail layout when adding demonstrations.
- Use verified information for claims about clients, testimonials, commercial projects, outcomes, revenue, awards, employees, partnerships and certifications.
- Follow the six-stage working process in the shared data from Discovery through Support.

## Implementation

- Use Next.js App Router, strict TypeScript, Tailwind CSS, Motion for React where needed, Lucide React, ESLint and npm. Keep dependency versions mutually compatible and update the lockfile with package changes.
- Prefer Server Components and constrain client code to interactivity. Keep the initial site free of databases, authentication, external AI services and submission backends.
- Keep routes and metadata in `src/app`, reusable components in `src/components`, site settings in `src/config`, content in `src/data`, metadata helpers in `src/lib` and design tokens in `src/styles`. Store brand deliverables in `public/brand`.
- Maintain the home, services, solutions, portfolio, about and contact routes. Keep navigation, fragments, CTA links and project detail routes functional.
- Maintain semantic headings, readable contrast, visible focus, keyboard access, reduced-motion support and responsive layouts without horizontal overflow.
- Keep enquiries client-side. Validate required fields, make the draft explicit and allow the visitor to review it before opening their own email app. Display a configuration message when the recipient is missing. Never report an enquiry as sent from the website.
- Centralise approved contact information and social profiles. Use `SITE_URL` for canonical URLs, Open Graph URLs, social images, sitemap and crawler configuration, and keep structured data factual.
- Validate with `npm run lint`, `npm run typecheck` and `npm run build`. Check navigation, responsiveness and contact behaviour after changes.
- Preserve unrelated workspace files. Keep credentials, environment overrides, generated output and installed packages out of source control.
- Obtain explicit approval before deployment, purchases or pushes to a remote repository.
