/**
 * Runs `restored` when Back brings this page out of the browser's memory, as
 * it was left. On iPhone that happens after leaving for Google and changing
 * one's mind: nothing reloads, so a button left busy would stay busy.
 * Returns its own cleanup, for an effect.
 */
export function onPageRestored(restored: () => void): () => void {
  const listener = (event: PageTransitionEvent) => {
    if (event.persisted) restored();
  };
  window.addEventListener("pageshow", listener);
  return () => window.removeEventListener("pageshow", listener);
}
