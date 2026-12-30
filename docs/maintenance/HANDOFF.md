# New Fanisi Digital maintenance website

This is a full replacement of the previous website, not a restyle. The old source, styles, demos, digital-service copy and portfolio imagery are absent from the active app and public asset directory. An archive remains outside the deployable directory under releases/previous-source and in a ZIP backup.

## Routes

Home /; Services /services/; Industries /industries/; About Us /about/; Contact /contact/; Case Studies /case-studies/; Privacy /privacy/. Services and Industries use expandable data records and anchored chapters. Old positioning URLs render noindex redirect documents rather than the old content.

Case Studies is built but hidden from navigation and excluded from the sitemap until at least one fully populated, approved, evidence-verified case has client permission. It has a truthful empty state and noindex metadata. Cases render the equipment problem, diagnostic findings, solution, repair/replacement costs and basis, and a verified operational outcome. The case template and proof components do not contain fabricated demonstration records.

Proof records in content.mjs remain empty. Only records with approved:true and evidenceVerified:true render. Workshop photos, diagnostic equipment, team experience, qualifications and reports require genuine approved content. Warranty duration and response-time guarantees are not invented. Proposed handling and terms are described as things to agree in the quotation/handover.

## Enquiry

Required: company/institution, contact person, equipment type, fleet range, location and maintenance needs. At least one valid phone/email contact is required. The form prepares a message preview entirely in-browser. A second explicit action opens WhatsApp at 254114488930; the visitor chooses whether to send. Editing invalidates the prepared link. No network submission or browser persistence occurs. A disabled submit control and phone/email alternatives protect the no-JavaScript path. The form stores nothing in URLs before a WhatsApp link is opened.

## Verification

Production build and nine automated tests cover required-field validation, contact alternatives, Unicode encoding, approval gates, new-business-only content, route/anchor integrity, static rendering, honest form messaging, local assets, metadata/schema and the sitemap. Browser checks cover 375/768/1024/1280/1440 widths, mobile menu dismissal and focus return, navigation, empty form validation, email-only enquiry preparation and invalidation after edits. No real enquiry was sent.

The new source uses one stylesheet and no client React hydration. The initial build produced about 28.9KB raw CSS (6.1KB gzip) and 4.7KB raw JavaScript (2.15KB gzip), before HTTP compression. All content is prerendered; fonts and imagery are local. No Lighthouse score is promised.

## Publishing

Local working preview: http://127.0.0.1:5182/ . The existing GitHub Pages workflow is preserved. Only dist/ is a deployment artifact. No DNS, certificate, GitHub or live hosting changes are part of this rebuild. Do not upload source archives or the releases folder.
