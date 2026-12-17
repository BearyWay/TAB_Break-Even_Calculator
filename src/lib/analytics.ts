declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

const TOOL_NAME = 'break_even_calculator';

// One-shot guard: each event fires at most once per page session, so re-renders,
// remounts (StrictMode), and automatic recalculations cannot duplicate pushes.
const firedEvents = new Set<string>();

export function trackEvent(eventName: string): void {
  if (firedEvents.has(eventName)) return;
  firedEvents.add(eventName);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    tool_name: TOOL_NAME,
  });
}
