# Project memory

## Product intent & audience

- Break-even calculator web app (Vite + React) requiring sign-in before use; part of TAB's Business Suite tool ecosystem with standardized engagement tracking.
- Users enter financial assumptions (fixed expenses, profit goal, COGS %, variable costs %), view break-even results, and get an "Explanation and Proof" breakdown; inputs autosave to a database.

## Brand personality & voice

- Professional business/finance tooling tone; results supported by explanatory "Explanation and Proof" content.

## Visual design & UX direction

- Form-based calculator with input fields for financial parameters; results paired with a progressive-disclosure explanation section revealed on demand.
- Gated access flow: signed-in state gates the calculator.
- Autosave pattern: user-modified inputs persist automatically with confirmed success.

## Decisions, constraints & rationale

- GTM container `GTM-5SKXP5GK` installed once (standard head script + body noscript) in `index.html`; no standalone analytics scripts.
- Reusable `trackEvent` utility in `src/lib/analytics.ts` pushes to dataLayer; every event includes `tool_name: "break_even_calculator"`.
- One-shot per-event guard per page session prevents duplicate firing from re-renders, StrictMode remounts, hydration, and automatic recalculations.
- Event wiring (existing actions only, no new functionality):
  - `tool_access` — sign-in completes and user loads (`src/App.tsx`).
  - `tool_start` — first edit in any calculator input (`src/Calculator.tsx`).
  - `tool_save` — confirmed autosave success, once per session.
  - `tool_complete` — user opens "Explanation and Proof".
  - `tool_download`, `tool_share`, `tool_cta_click` — intentionally not wired; app has no such elements.
- Privacy: events carry only event name + tool name; no PII, session IDs, financial inputs, results, or sensitive URL params.
- Cookie/consent mechanisms untouched.
- A pre-existing unused-variable typecheck error in `src/Calculator.tsx` was fixed to allow build verification.

## Open questions & assumptions

- Event firing verified only via build output; live behavioral testing not performed in this environment.
- If download/share/CTA elements are added later, corresponding events should be wired via the shared utility.
- `tool_save` uses a once-per-session guard; repeated saves in one session won't re-fire.