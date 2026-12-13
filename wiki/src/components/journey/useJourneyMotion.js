import { useLayoutEffect, useRef } from "react";
import { JOURNEY_MAP } from "../../data/journeys/places.js";
import { JOURNEY_ROUTE_SPEED } from "../../data/journeys/builders.js";
import { ease, zoom } from "../../lib/mapMotion.js";

const HOLD_MS = 650;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// The same path distance drives both the marker and ink. The camera pulls
// back over long legs and settles closer to the destination at the end.
export function useJourneyMotion({ cameraRef, pathRef, markerRef, season, run, ready, paused, advance }) {
  const playback = useRef(null);
  const frozen = useRef(paused);
  const arrival = useRef(null);

  useLayoutEffect(() => {
    frozen.current = paused;
    playback.current?.sync();
  }, [paused]);

  useLayoutEffect(() => {
    const camera = cameraRef.current;
    const path = pathRef.current;
    const marker = markerRef.current;
    if (!ready || !camera || !path || !marker) {
      arrival.current = null;
      return;
    }

    const length = path.getTotalLength();
    const duration = length > 0 ? length * 1000 / JOURNEY_ROUTE_SPEED : season.duration;
    path.style.strokeDasharray = String(Math.max(length, .01));
    let elapsed = 0;
    let previous;
    let frame;
    let width, height, mapWidth, mapHeight;
    // Carry only automatic handoffs across seasons. A manual seek must
    // immediately show the new origin even while playback is stopped.
    const start = arrival.current;
    arrival.current = null;
    let phone, desktop, note, startScale, scale, x, y, top, bottom, left, right;

    const noteOnRight = camera.parentElement.querySelector(".note-east");
    const labels = [...camera.querySelectorAll(".journey-label")].map(node => ({
      node, box: node.querySelector("rect").getBBox(),
      offset: node.transform.baseVal.getItem(0).matrix,
    }));

    function draw(delta) {
      const progress = Math.min(elapsed / duration, 1);
      const point = path.getPointAtLength(length * progress);
      path.style.strokeDashoffset = String(length * (1 - progress));
      marker.setAttribute("transform", `translate(${point.x} ${point.y})`);

      const cover = Math.max(width / mapWidth, height / mapHeight);
      const base = phone ? cover : Math.max(cover, season.camera.scale);
      const wide = phone ? 1.04 : 1.06;
      const close = phone ? 1.26 : 1.42;
      const pullback = Math.min(1, length / 470) * Math.sin(Math.PI * progress) ** 2;
      scale = zoom(startScale ?? base, base * zoom(close, wide, pullback), ease(elapsed / 800));
      const w = mapWidth * scale;
      const h = mapHeight * scale;
      const px = point.x / JOURNEY_MAP.width * w;
      const py = point.y / JOURNEY_MAP.height * h;
      const targetX = clamp(width * .5 - px, width - w, 0);
      const targetY = clamp(height * (phone ? .46 : .45) - py, height - h, 0);
      const follow = 1 - Math.exp(-delta / 100);
      // At the edges of the print, allow the paper to end behind the UI.
      // Never pin the destination underneath the title or the controls.
      x = clamp(x == null ? targetX : x + (targetX - x) * follow, left - px, right - px);
      y = clamp(y == null ? targetY : y + (targetY - y) * follow, top - py, bottom - py);
      // The note changes sides between seasons. Keep low markers between
      // both possible note positions, including during the outgoing hold.
      if (desktop) {
        const inset = clamp((y + py) / height - .32, 0, .13) / .13 * width * .45;
        // Western destinations always put the note on the right. They can
        // use the left edge of the map without panning into empty space.
        const freeLeft = noteOnRight && point.x < 455 && point.y > 386;
        x = clamp(x, (freeLeft ? left : inset) - px, width - inset - px);
      }
      camera.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      // Project the label boxes using this frame's camera matrix. Reading
      // DOM bounds here instead would force a new layout on every tick.
      for (const { node, box, offset } of labels) {
        const l = x + offset.e * w / JOURNEY_MAP.width;
        const r = l + box.width * w / JOURNEY_MAP.width;
        const t = y + offset.f * h / JOURNEY_MAP.height;
        const b = t + box.height * h / JOURNEY_MAP.height;
        const underNote = note && r > note.left && l < note.right && b > note.top && t < note.bottom;
        const clipped = l < 3 || r > width - 3 || t < 3 || b > height - 3;
        const overMarker = px + x > l - 7 && px + x < r + 7 && py + y > t - 7 && py + y < b + 7;
        const hidden = clipped || underNote || overMarker;
        if (hidden !== node.hasAttribute("visibility")) {
          if (hidden) node.setAttribute("visibility", "hidden");
          else node.removeAttribute("visibility");
        }
      }
    }

    function measure() {
      if (width === window.innerWidth && height === window.innerHeight
        && mapWidth === camera.offsetWidth && mapHeight === camera.offsetHeight) return;
      phone = window.matchMedia("(max-width: 880px)").matches;
      width = window.innerWidth;
      height = window.innerHeight;
      mapWidth = camera.offsetWidth;
      mapHeight = camera.offsetHeight;
      const portrait = phone && height >= width;
      const compact = height <= 540;
      desktop = !phone && !compact;
      note = camera.parentElement.querySelector(".journey-copy")?.getBoundingClientRect();
      const landscape = !portrait && (phone || compact);
      // The safe area is stable across changes in title length, so a season
      // handoff can reuse the previous camera matrix without a visible jump.
      top = portrait ? Math.min(height * .48, 260) : desktop ? Math.min(height * .25, 168) : 105;
      bottom = height - (phone || compact ? 114 : 140);
      left = landscape ? width * .45 : Math.min(98, width * .24);
      right = width - Math.min(98, width * .24);
      const continuous = start && start.width === width && start.height === height && elapsed === 0;
      x = continuous ? start.x : undefined;
      y = continuous ? start.y : undefined;
      startScale = continuous ? start.scale : undefined;
      draw(0);
    }

    function tick(time) {
      const delta = previous == null ? 0 : Math.min(80, time - previous);
      previous = time;
      elapsed += delta;
      if (elapsed >= duration + HOLD_MS) {
        arrival.current = { x, y, scale, width, height };
        advance();
        return;
      }
      draw(delta);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = undefined;
      if (!frozen.current) frame = requestAnimationFrame(tick);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(camera);
    window.addEventListener("resize", measure);
    playback.current = { sync };
    sync();
    return () => {
      playback.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      for (const { node } of labels) node.removeAttribute("visibility");
      camera.style.removeProperty("transform");
    };
  }, [advance, cameraRef, markerRef, pathRef, ready, run, season]);
}
