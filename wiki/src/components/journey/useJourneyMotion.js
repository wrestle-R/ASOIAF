import { useLayoutEffect, useRef } from "react";
import { JOURNEY_MAP, JOURNEY_ROUTE_SPEED } from "../../data/journeys/publishedJourneys.js";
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
    let phone, startScale, scale, x, y;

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
      const targetX = clamp(width * (phone ? .5 : .58) - point.x / JOURNEY_MAP.width * w, width - w, 0);
      const targetY = clamp(height * (phone ? .42 : .45) - point.y / JOURNEY_MAP.height * h, height - h, 0);
      const follow = 1 - Math.exp(-delta / 100);
      x = x == null ? targetX : clamp(x + (targetX - x) * follow, width - w, 0);
      y = y == null ? targetY : clamp(y + (targetY - y) * follow, height - h, 0);
      camera.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    }

    function measure() {
      if (width === window.innerWidth && height === window.innerHeight
        && mapWidth === camera.offsetWidth && mapHeight === camera.offsetHeight) return;
      phone = window.matchMedia("(max-width: 880px)").matches;
      width = window.innerWidth;
      height = window.innerHeight;
      mapWidth = camera.offsetWidth;
      mapHeight = camera.offsetHeight;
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
      camera.style.removeProperty("transform");
    };
  }, [advance, cameraRef, markerRef, pathRef, ready, run, season]);
}
