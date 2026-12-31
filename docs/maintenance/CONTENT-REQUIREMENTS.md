# Owner content required

The current implementation retains **Fanisi IT**, the name explicitly chosen by the owner. Confirm the legal/trading name before changing it globally. The working domain and Gmail address remain unchanged.

| Content | Needed before publication | Configuration |
|---|---|---|
| Technicians | Real names, roles, approved photos, relevant experience, verified qualifications, permission to publish | `verifiedProof.teamProfiles` in `content.mjs` |
| Workshop and diagnostics | Original photographs, captions, ownership/licence, confirmation that they show Fanisi's work | `verifiedProof.workshopPhotos`; `repairPhoto` in `config.mjs` |
| Testimonials | Exact approved quotation, customer name, organisation/position, verifiable source, publication permission | `verifiedProof.testimonials` |
| Case studies | Equipment, customer sector, fault, diagnosis, work, verified outcome, repair/replacement cost basis, evidence and client permission; photo/turnaround only if verified | `caseStudies` and `MaintenanceCaseStudy` |
| Qualifications | Issuer, qualification, recipient, verification and permission | `verifiedProof.qualifications` |
| Fees | Assessment and diagnostic fees, taxes and circumstances where charges apply | `operations.assessmentFee`, `diagnosticFee` |
| Availability | Real working hours, assessment availability, response and turnaround terms | `operations.openingHours`, `responseTime`, `turnaround` |
| Location and coverage | Real address if customer-facing, actual areas, on-site visit arrangements and collection terms | `operations.streetAddress`, `serviceAreas`, `onSiteTerms`, `collectionTerms` |
| Repair warranty | Applicable work/parts, duration, exclusions and claim process | `operations.warrantyTerms` |
| Equipment/data handling | Custody record, authorised access, backups, retention/deletion and incident contact | `operations.dataHandlingPolicy` |
| Domain email | Created mailbox, tested inbound/outbound delivery and approved address | `business.domainEmail`; enable `domainEmailVerified` only after testing |
| Analytics | Chosen provider, consent/privacy requirements, account/project configuration and approved event adapter | `analytics.ts` integration described in handover |

Null operational fields are deliberately not advertised. Do not replace unknown values with guesses. Update the relevant visible FAQ and service text when approved facts are supplied; structured FAQ data is generated from those same records.

Team/testimonial entries require `approved: true`, `evidenceVerified: true`, `clientPermission: true` and complete identity/content fields. Case studies have their existing stronger publication gate. Empty sections stay hidden; no fictitious records are supplied.

For a genuine hero photo, create responsive WebP variants at 640, 960 and 1440px with explicit dimensions. Update `repairPhoto.src`, `srcSet`, `alt`, credit and licence URL. Set `isCompanyEvidence` only for genuine company evidence; keep any necessary credit. Do not label stock photography as a Fanisi workshop.
