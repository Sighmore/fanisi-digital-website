# Fanisi IT — business IT equipment maintenance

A static, accessible React/TypeScript website for Kenyan institutions and businesses that need IT equipment servicing, diagnostics, repairs and fleet maintenance.

## Local development

Node.js 22 or newer. Run `npm ci`, `npm run build`, `npm test`, then `npm run preview -- --port 5182`. `npm run dev` is available for source editing. Production pages are fully rendered before JavaScript runs; local previews send a noindex header.

## Pages and content

Home, Services, Industries, About Us, Contact, Case Studies and Privacy. Case-study navigation and home sections remain hidden until approved evidence exists. The empty case-study destination is noindex and excluded from the sitemap.

Source is in `src/maintenance/`. Services, industries and verified-proof records live in `content.mjs`; page components in `Site.tsx`; enquiry validation and encoding in `enquiry.mjs`; browser enhancements in `client.ts`; the isolated design system in `site.css`; metadata/schema in `seo.mjs`.

## Enquiries

No backend is connected. The form validates details, shows a preview and prepares an encoded WhatsApp link for 254114488930. Nothing is sent automatically or saved to browser storage. The visitor opens WhatsApp and chooses whether to send. JavaScript-disabled visitors receive phone/email alternatives.

## Build and hosting

`maintenance-assets.mjs` optimizes the real repair photo and existing logo, copies licensed fonts and generates the sitemap/llms file. `maintenance-prerender.mjs` renders every public route and noindex redirects for retired URLs. Only `dist/` is deployed. The existing GitHub Pages workflow still builds and tests the project on a push to main. Domain: https://fanisidigital.co.ke/; DNS remains at HostAfrica. The GitHub Pages workflow publishes the main branch; see the current release verification for deployment status.

The old digital-services source has been removed from the active app and public assets; a local archival copy is in `releases/previous-source/` and `releases/previous-digital-services-source.zip`. It must not be deployed.

## Evidence and photography

No qualifications, customer logos, testimonials, years of experience, case-study outcomes or performance statistics have been invented. Real workshop photos, qualifications and reports await owner-approved evidence. The current hero is an attributed real stock photograph, not Fanisi staff or premises. See `docs/maintenance/ASSETS.md` and `docs/maintenance/HANDOFF.md`.

## Nairobi search content

The site includes six focused Nairobi service pages, a school computer-lab page and an assessment guide. Metadata, canonical links, service/entity schema and FAQs share the same content sources. See docs/maintenance/NAIROBI-SEO-GEO.md for query intent, sources, limitations and Google Business Profile/Search Console follow-up.
