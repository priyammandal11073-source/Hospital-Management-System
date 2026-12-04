/**
 * Shared helpers for the public Nivora Care landing page.
 * All motion defaults to the user's reduced-motion preference.
 */

/** True when the visitor has asked the OS/browser to reduce motion. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Smooth-scroll to a section anchor, respecting reduced motion. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}
