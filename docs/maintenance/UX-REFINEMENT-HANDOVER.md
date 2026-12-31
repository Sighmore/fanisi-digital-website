# Fanisi IT — UI/UX refinement handover

## Implemented

- Retained the FD monogram, navy/turquoise identity, Inter, verified business number and Gmail address. Fanisi IT remains the chosen name; the proposed Fanisi Digital name was conditional on existing business documentation, which explicitly records Fanisi IT.
- Reframed the hero around the service, Nairobi business audience, quotation approval and work reporting. Short assessment and recognisable WhatsApp actions; readable illustrative-photo credit. No invented workshop evidence.
- Added three clear customer journeys: a faulty computer, fleet maintenance, and repair-versus-replacement assessment. Retained all six service destinations and all 15 current routes.
- Combined repetitive why-choose assurances with the maintenance process. Reduced six steps to Assess, Quote, Repair and test, Report and hand over. Kept fuller custody/data guidance on About.
- Shortened maintenance plan summaries. Five useful homepage FAQs link to ten complete questions on About; schema exactly follows the visible answers. Existing Nairobi service/industry pages and equipment guide remain.
- Replaced the eight-field initial form with three required fields: full name, phone or email, and the issue. Company, equipment, device range and location are optional inside a native details control. Inline errors and linked error summary; invalid optional fields expand their disclosure.
- Continue to WhatsApp validates, then opens an encoded message for the visitor to review and send in WhatsApp. No intermediary confirmation, backend, customer-data storage or false delivery message. Telephone/email alternatives and no-script guidance remain.
- Added central business, operational and photography configuration; domain email is inactive until marked verified. Added gated team/testimonial components and richer reusable case-study fields without publishing empty proof.
- Added a provider-free analytics hook. `fanisi:analytics` emits only a fixed event name and category. No personal data, enquiry content, complete URLs, browser storage or analytics network calls are included.
- Removed mobile floating/utility clutter. The desktop floating contact control is omitted from Contact. Shorter homepage, responsive footer, visible keyboard focus and reduced-motion support.

## Pages and components

Shared changes cover Home, Services, six individual service pages, Industries, school maintenance, About, Contact, the equipment guide, Privacy and the hidden/noindex case-study route. `Site.tsx` holds shared page compositions; `Trust.tsx` contains owner-evidence components; `config.mjs` owns business/photo settings; `enquiry.mjs` owns validation/encoding; `client.ts` owns native interactions; `analytics.ts` exposes the optional integration. No dependencies were added and no framework migration was made.

## Validation

- Production build includes TypeScript checking and static rendering of all 15 routes. All **11 automated tests pass**, covering reduced required fields, optional-field validation, phone/email handling, Unicode WhatsApp encoding, verified email activation, contextual contact links, publication gates, metadata, canonical URLs, FAQ/schema agreement, sitemap, assets and internal links. No lint command is configured in this project.
- Browser checks at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440 and 1920px: no horizontal overflow, working images and no wrapped primary assessment button. Seven representative internal pages also checked at 320px.
- Native mobile dialog opened, closed with Escape and restored focus to its trigger. Error summary received focus; optional details expanded; invalid contact showed the correct error. FAQ opened and exposed its real answer. Keyboard field focus was visible; captured console contained no errors/warnings. No real WhatsApp message or customer enquiry was sent.
- Native Brave zoom was explicitly checked at **200%** (682 CSS-pixel viewport), with the mobile menu available and no horizontal overflow. Zoom was restored to 100%; see `ux-refinement/zoom-200.jpg`. Reduced-motion rules remain in the shared stylesheet. No screen-reader conformance certification is claimed.
- At 390px the captured homepage height changed from **9,587px to 7,302px** (about **24% less scrolling**). This is a local DOM measurement, not a conversion-rate claim.
- Local production-file mobile Lighthouse: **Performance 97, Accessibility 100, Best Practices 100, SEO 100**. LCP **2.3s**, TBT **0ms**, CLS **0**, FCP **2.0s**. See `ux-refinement/lighthouse-production-mobile.json`. This was a local lab run with Lighthouse mobile simulation, not deployed field data. INP is not measured by this run. Full WCAG conformance needs broader assistive-technology and human testing.
- Vite's protected preview returns `X-Robots-Tag: noindex, nofollow`; an earlier preview audit consequently scored SEO 69. The production-file audit used the built files through a loopback static server without that intentional preview header. Do not remove preview indexing protection to improve a development score.

## Screenshots

Desktop before / after:

![Desktop before](ux-refinement/before-desktop.jpg)
![Desktop after](ux-refinement/after-desktop.jpg)

Mobile before / after:

![Mobile before](ux-refinement/before-mobile.jpg)
![Mobile after](ux-refinement/after-mobile.jpg)

## Integration and content handover

See `CONTENT-REQUIREMENTS.md` for all missing genuine proof and operational facts. Keep these sections hidden until records are verified and approved.

For domain email, create and configure the mailbox first, verify delivery and DNS with the mail provider, then set `business.domainEmail` and `domainEmailVerified: true`. The working Gmail fallback remains until that flag is enabled.

For analytics, add an owner-approved adapter listening to `document`'s `fanisi:analytics` event and map `event.detail.name` / `category` to the selected provider after any required consent. Do not pass form data or label a WhatsApp click/handoff as a confirmed lead or sale. Available events include CTA, telephone, email, WhatsApp, maintenance quote, form start/error, service view and WhatsApp handoff. No website-submission completion event exists because there is no submission backend.

## Limits and release status

The owner subsequently authorised a GitHub push. This source release includes the local refinements; public deployment must still be verified. The previous GitHub scheduling blocker is separate and unresolved by these UI changes. Do not describe the public site as updated until a real deployment and domain verification succeed.

Lighthouse still identifies image sizing opportunities and compression/cache differences on the local static server. Real network and field measurements may differ. Genuine workshop/team proof, precise availability, pricing, warranty and data-handling terms remain owner inputs. No testimonial, certification, fixed response promise, address, rating or outcome was invented.

Research applied: [Stanford credibility](https://credibility.stanford.edu/guidelines/), [W3C accessible forms](https://www.w3.org/WAI/tutorials/forms/), [GOV.UK buttons](https://design-system.service.gov.uk/components/button/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [Core Web Vitals](https://web.dev/articles/vitals).
