import { useLayoutEffect } from "react";

// The first frame is already present in index.html while React downloads.
// Dismiss it on actual readiness. The entrance never holds up a fast load.
export function useDismissOpening(ready = true) {
  useLayoutEffect(() => {
    const opening = document.getElementById("atlas-opening");
    if (!ready || !opening || opening.hasAttribute("inert")) return;
    opening.setAttribute("inert", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !opening.animate) {
      opening.remove();
      return;
    }
    const reveal = opening.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 180,
      easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      fill: "forwards",
    });
    reveal.onfinish = () => opening.remove();
  }, [ready]);
}

// On subsequent navigations, skip the loading indicator for cached chunks.
export function PageLoading() {
  return (
    <main className="page-loading" role="status">
      <img src="/brand-mark.svg" width="52" height="52" alt="" />
      <span className="sr-only">Opening the atlas…</span>
    </main>
  );
}
