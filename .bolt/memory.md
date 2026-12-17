# Project memory

## Product intent & audience

- Break-even calculator web app (Vite + React) requiring email-based sign-in (instant, no password) before use; part of TAB's Business Suite tool ecosystem ("Part of TAB Tools." footer).
- Users enter financial assumptions (fixed expenses, profit goal, COGS %, variable costs %), view break-even results, and get an "Explanation and Proof" breakdown; inputs autosave to a database.

## Brand personality & voice

- Professional business/finance tooling tone; results supported by explanatory "Explanation and Proof" content.

## Visual design & UX direction

- Landing page now conforms to the finalized TAB Tools visual spec (exact brand hex values, no gradients or substitute blues).
- Page background #E8EDF2; centered white outer card, 1040px max width, 20px radius, 16px internal padding, 620px desktop min height, shadow `0 8px 24px rgba(10,21,60,0.08)`.
- **Column order (finalized spec, supersedes earlier form-first-on-desktop order): Denim Blue #002F5A info panel ALWAYS left, white registration panel ALWAYS right on desktop; below 768px stacks single-column with registration panel FIRST.** Responsive reorder done with one set of components, no duplication.
- Left panel: 16px radius, 48px desktop padding, white text; 22px Lucide calculator icon beside tool name; headline 32px below tool name; 64×6px Orange #F78F3F accent bar 16px below headline; three benefits in 40×40px rounded containers (Denim Blue bg, 1px rgba(255,255,255,0.25) border, white 20px icons), 16px icon-text gap, 24px row gap; footer "Part of TAB Tools." bottom-left, 12px white 80% opacity, no icon. Existing tool name, headline, and benefit copy preserved.
- Right panel: content centered, 384px max form width; TAB logo exactly 160px wide (original asset, unmodified); 28px logo→heading gap; "Get Started" 28px/700; supporting text "Enter your email to access your tool."; 32px gap to form. Form order: email label (14px/600) → input (48px h, 8px radius, #D1D5DB border, 16px padding, 16px text, placeholder "you@example.com") → native 16px marketing checkbox (12px gap, exact TAB wording, unchecked default, helper aligned to label) → Continue button (48px h, Dark Navy #0A153C, hover Denim Blue, white 16px/600, validation/disabled/loading preserved) → centered privacy notice linking to the TAB privacy policy.
- Typography: Inter primary with sans-serif fallback; headline 40px/700 lh 1.1; benefits 16px/400 lh 1.5; form/supporting text 14px; helper/privacy 12px lh 1.5.
- Calculator: form-based with autosave; results paired with progressive-disclosure explanation section.

## Decisions, constraints & rationale

- GTM container `GTM-5SKXP5GK` installed once in `index.html`; `trackEvent` utility in `src/lib/analytics.ts` pushes to dataLayer with `tool_name: "break_even_calculator"`; one-shot per-event guard prevents duplicate firing. Events: `tool_access`, `tool_start` (first input edit), `tool_save` (once/session), `tool_complete`. `tool_download`/`tool_share`/`tool_cta_click` not wired — no such elements. Analytics events carry no PII; cookie/consent untouched.
- HubSpot registration (`src/lib` utility, portal 285855, no token): sends email, `tab_tools_user: "true"`, `last_business_suite_tool_used: "break_even_calculator"`, processing consent as plain `consentToProcess` boolean with notice text as sibling (nested-object shape caused HTTP 400 — fixed via live testing). Checked checkbox adds marketing consent (subscriptionTypeId 4465498); unchecked omits marketing fields. Session guard prevents duplicate registrations; submission failure never blocks tool access.
- **Processing-consent text in HubSpot payload now matches the displayed privacy notice verbatim** (alignment done during visual standardization); no other payload or marketing wording changes.
- Live HubSpot tests passed (HTTP 200) for both checked and unchecked paths; test artifacts deleted; nothing published to production.
- Visual standardization was strictly presentational: calculator, email access logic, DB, HubSpot endpoint, duplicate prevention, GTM events, cookie consent, and internal screens untouched. No new features, dependencies, or abstractions. Build verified; earlier landing-page duplication bug and a `Calculator.tsx` typecheck error previously fixed.

## Open questions & assumptions

- Visual layout (especially panel reorder and the new standardized spec) has not been browser-verified; spec measurements applied directly from code. Desktop and mobile renders warrant a manual check.
- Manual spot check of HubSpot contact-record field values for checked/unchecked paths may still be useful.
- `tool_save` fires once per session; repeated saves won't re-fire.
- Registration endpoint/form GUID is hardcoded in the utility; confirm behavior if portal/form changes.