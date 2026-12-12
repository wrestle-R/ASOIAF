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
    // Let the compass open onto the map as its centre becomes the header
    // mark. Both positions are measured once, before the first visible frame.
    const raven = opening.querySelector(".windrose img");
    const brand = document.querySelector("header .brand-mark");
    const badge = brand?.getBoundingClientRect();
    const dial = opening.querySelector(".windrose");
    const origin = dial.getBoundingClientRect();
    const easeOut = getComputedStyle(document.documentElement).getPropertyValue("--ease-out").trim();
    const duration = 500;
    const exit = { duration, easing: "cubic-bezier(.77,0,.175,1)", fill: "forwards" };
    opening.querySelector(".night").animate([{ opacity: 1 }, { opacity: 0 }], exit);
    dial.querySelector("svg").animate([
      { transform: "scale(1)", opacity: 1 },
      { transform: "scale(2.4)", opacity: 0 },
    ], { ...exit, easing: easeOut });
    opening.querySelector(".atlas-name").animate([
      { opacity: 0, transform: "translateY(35%)" },
    ], { duration: 200, easing: easeOut, fill: "forwards" });

    const flight = badge?.width ? {
      transform: `translate(${badge.x + badge.width / 2 - origin.x - origin.width / 2}px,
        ${badge.y + badge.height / 2 - origin.y - origin.height / 2}px) scale(${badge.width / raven.offsetWidth})`,
    } : { opacity: 0 };
    const landing = raven.animate([flight], exit);
    const hidden = brand?.animate([{ opacity: 0 }, { opacity: 0 }], exit);
    const events = new AbortController();
    const finish = () => {
      events.abort();
      hidden?.cancel();
      opening.remove();
    };
    landing.onfinish = finish;
    // Navigation or a new viewport invalidates the measured destination.
    for (const type of ["resize", "keydown", "pointerdown", "wheel"]) {
      window.addEventListener(type, finish, { signal: events.signal, passive: true });
    }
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
