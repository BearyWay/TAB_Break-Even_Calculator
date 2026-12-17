# Project memory

## Product intent & audience

- Break-even calculator web app (Vite + React) requiring sign-in before use; part of TAB's Business Suite tool ecosystem ("Part of TAB Tools." footer) with standardized engagement tracking.
- Users enter financial assumptions (fixed expenses, profit goal, COGS %, variable costs %), view break-even results, and get an "Explanation and Proof" breakdown; inputs autosave to a database.
- Sign-in is an email-based landing/registration gate; email access is instant (no password auth).

## Brand personality & voice

- Professional business/finance tooling tone; results supported by explanatory "Explanation and Proof" content.

## Visual design & UX direction

- Landing page: light blue-gray (#E8EDF2) background; centered two-column white card, 1040px max width, 16px padding, rounded corners, subtle shadow; stacks vertically on mobile.
- **Panel order (per request): email form panel FIRST (left on desktop, top on mobile); Denim Blue Break-Even panel SECOND (right/bottom).**
- Email form panel: official TAB logo; "Get Started" heading; email input; optional unchecked-by-default marketing checkbox (exact TAB wording); unsubscribe note; data-processing notice linking to TAB privacy policy; Dark Navy (#0A153C) Continue button.
- Break-Even panel: inset Denim Blue (#002F5A), 48px desktop padding, white text; calculator icon; bold 40px headline ("Know When Your Business Becomes Profitable."); short Orange (#F78F3F) accent bar; three benefits with white icons in Bright Blue rounded squares; "Part of TAB Tools." footer.
- Calculator: form-based with autosave; results paired with progressive-disclosure explanation section.

## Decisions, constraints & rationale

- GTM container `GTM-5SKXP5GK` installed once in `index.html`; reusable `trackEvent` utility in `src/lib/analytics.ts` pushes to dataLayer with `tool_name: "break_even_calculator"`. One-shot per-event guard prevents duplicate firing (re-renders, StrictMode, autosave).
- Events wired (existing actions only): `tool_access`, `tool_start` (first input edit), `tool_save` (once/session), `tool_complete` (opens Explanation and Proof). `tool_download`/`tool_share`/`tool_cta_click` not wired — no such elements.
- Privacy: analytics events carry only event name + tool name; no PII, session IDs, consent values, or sensitive URL params. Cookie/consent mechanisms untouched.
- HubSpot registration (`src/lib` utility): submits to api.hsforms.com endpoint (portal 285855, no token) on successful email entry. Sends email, `tab_tools_user: "true"`, `last_business_suite_tool_used: "break_even_calculator"`, nested `legalConsentOptions.consent` payload.
  - **Bug fixed via live testing:** HubSpot requires `consentToProcess` as a plain boolean with the notice text as a sibling field — the original nested-object shape caused HTTP 400. Minimal correction applied to the utility; no rebuild/refactor.
- Marketing checkbox checked → adds custom field consent and native communications consent (subscriptionTypeId 4465498, exact checkbox wording); unchecked → omitted while retaining processing consent. Never unsubscribes or overwrites prior marketing preferences.
- Session-level guard prevents duplicate registrations; submission failure never blocks tool access. Instant email access, saved data, calculator functionality, and GTM events preserved.
- No new auth mechanisms, DB tables, or historical contact imports. Fixed pre-existing unused-variable typecheck error in `src/Calculator.tsx`.
- **Live HubSpot tests completed (all HTTP 200):** checked path with `qa-break-even-checked@example.com`; unchecked path with `qa-break-even-unchecked@example.com` — unchecked correctly omitted all marketing consent fields while retaining processing consent. Both contacts verifiable in HubSpot. Test payload files deleted; utility restored to live timestamps. Nothing published to production.
- Panel reorder was done carefully after an initial edit duplicated Break-Even content; file rewritten cleanly, build passes. All tracking/registration logic unchanged by the reorder.

## Open questions & assumptions

- Unchecked/checked submission paths are now live-tested and passing; contact-record field values in HubSpot UI may still warrant a manual spot check.
- `tool_save` uses once-per-session guard; repeated saves won't re-fire.
- Registration endpoint/form GUID is hardcoded in the utility; confirm behavior if portal/form changes.
- Reordered panel layout not yet visually verified in preview.