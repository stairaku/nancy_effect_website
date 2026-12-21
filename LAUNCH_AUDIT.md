# Launch audit

Phase 2 delivers a non-indexable preview. The following items remain open before public launch.

| Area | Required before publication |
| --- | --- |
| Squarespace migration | Recover the saved pages or export and original URL inventory. Compare the complete catalog, individual service details, packages and FAQs against the eight existing records. |
| Clinical copy and pricing | Nancy must approve service names, availability, descriptions, duration, downtime, prices, indications, risks, FAQs, and homepage promotional language. The current treatment descriptions and source prices are retained in `src/data/treatments.ts` and visible only in the local stakeholder review server. Use the approved pricing string as written, including any source qualifier. |
| Booking and inquiries | Confirm the laser/microneedling portal and new-client inquiry form, the returning-client workflow and response expectations, and consultation, deposit, refund, cancellation, rescheduling, and no-show terms. Wire and test approved destinations. The preview uses the source-transcribed clinic phone and contact page. |
| Clinic and team | Verify the address, parking and transit directions, phone, email, business hours, Instagram, names, roles, credentials and bios. |
| Signature page, results and media | Obtain Nancy’s approved methodology and homepage copy; approved hero and team assets; publication consent and rights for patient photography and testimonials. Review alt text and image crop after the final assets arrive. |
| Legal and financing | Obtain approved Privacy Policy and Terms of Service with real destinations. Confirm Medicard availability, approved terms and application URL or remove financing from the launch scope. |
| Hosting and search | Confirm the host and production domain, HTTPS and redirect rules, SPA deep-link handling and site-wide/treatment 404 behavior. Add approved canonical and sharing URLs, sitemap and legacy redirects. Keep previews non-indexable. Remove production `noindex` only once publication is approved. Confirm Google Fonts delivery or choose an approved local hosting strategy. |
| Release QA | Run a clean install, build and lint on the target Node version. Smoke-test all destinations, refreshes, focus and reflow, host headers, legal links and booking handoffs. A client-side 404 view still needs a hosting decision for HTTP 404 status. |

Replace the visible development notes when their underlying launch blockers clear. Keep the five reserved React features in the developer’s learning track.

## Publication safeguards

1. Use the loopback-only stakeholder command in [README.md](README.md#stakeholder-review) for Nancy to review the restored copy. Use a screen share for remote review. Keep the dev server off public networks and out of the deployment pipeline.
2. Record approval of the specific treatment copy, pricing, timelines, policies, team details and media before moving any approved values out of the stakeholder-only branches. A final permission review is required for patient media and testimonials.
3. Use the standard build command and publish only the generated dist directory. Keep source files, Git history, development servers and source maps off the public host. The compile-time gate disables migrated review copy for every build, including stakeholder mode. Verify the public artifact contains only intended content.
4. Keep noindex on pre-release environments and use host access control for private staging. Confirm the production host and redirect behavior, verify the public candidate and remove production noindex only after publication approval.

## Phase 2 verification

Build and lint passed on Node 22.17.1. Local Chrome checked the Vite production preview at 320, 768 and 1440 px across 19 paths, including all eight treatment details and both not-found views. The checks covered overflow, internal link destinations, metadata, booking CTAs, focus, FAQ disclosures, the favicon and the logo assets. The configured text and button colour pairs checked measured at least 5.42:1. Google Fonts was unreachable in the test environment, so visual checks used the CSS fallbacks. Production hosting and third-party handoffs remain unverified.

Stakeholder follow-up: Chrome verified all eight restored treatment records and thirteen native FAQ disclosures against the Git source, along with the booking CTA and hero alignment at 320, 768 and 1440 px. A standard build and a build explicitly requested in stakeholder mode produced identical artifacts. Both retained noindex and excluded the draft strings checked.

## Nancy review — booking and pricing TODOs

- [ ] Confirm whether any treatment prices, packages or deposit amounts have changed.
- [x] Supply the direct laser/microneedling booking portal URL: https://nancysmedicalaesthetics.janeapp.com/locations/laser-microneedling/book#staff_member/1
- [ ] Verify the Jane booking handoff in browser before launch.
- [ ] Ask Nancy whether her existing Jane account supports pre-booking inquiries or secure intake for prospective clients.
- [ ] Confirm inquiry recipient, approved secure intake platform and authorized staff access. Do not assume ordinary email is appropriate for health-related information; review BC privacy obligations, retention, consent and secure transmission.
- [ ] Approve inquiry fields, optional marketing consent, privacy notice, consultation steps, clinic-credit policy and two-business-day response promise.
- [ ] Implement secure submission, server-side validation, abuse prevention, failure/retry handling and confirmation only after successful receipt. Test end to end with fictional data.
- [ ] Current form is stakeholder-only, local demo with no persistence or network submission. Do not enable real intake until approved and tested.

## Treatment page content review
- [ ] Confirm treatment areas, indications, descriptions and FAQs for all eight treatments, including off-label uses where relevant.
- [ ] Confirm treatment_003.JPG is the correct neuromodulator result and obtain documented permission for publication; supply approved before/after photos and descriptions for remaining treatments.
- [ ] Confirm all treatment prices, duration, downtime and minimum spend.
- [ ] Approve shared booking policies, including refund terms, and treatment-specific applicability.
- [ ] Verify production build excludes unapproved clinical copy and patient images, and test all treatment routes and keyboard/reduced-motion FAQ behavior.

## Financing review
- [x] Application URL supplied: https://apply.medicard.com/23369
- [ ] Verify lender destination, credit-check impact, approval timing, rates, fees and repayment terms; approve financing copy and final imagery before enabling public application CTAs.
