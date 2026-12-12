// Port of Map Story Collage's cam() and ease(): interpolate map coordinates,
// then project them at the interpolated zoom. A straight screen-space tween
// makes the camera swing sideways on long flights.
export function ease(t) {
  const p = Math.max(0, Math.min(1, t));
  return p * p * (3 - 2 * p);
}

export function zoom(from, to, t) {
  return from * (to / from) ** t;
}

export function realmFlight(from, to, width, height) {
  const cover = Math.max((width + 1) / to.width, (height + 1) / to.height);
  const center = (frame) => ({
    x: (width / 2 - frame.left - frame.translateX) / frame.scale,
    y: (height / 2 - frame.top - frame.translateY) / frame.scale,
  });
  const start = center(from);
  const end = center(to);
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const pullback = Math.min(.24, distance / to.height * .8);
  const mid = Math.max(cover, Math.min(from.scale, to.scale) * (1 - pullback));

  // Sample once per flight. The compositor interpolates between keyframes.
  return Array.from({ length: 31 }, (_, i) => {
    const t = i / 30;
    const p = ease(t);
    const scale = t < .4
      ? zoom(from.scale, mid, ease(t / .4))
      : zoom(mid, to.scale, ease((t - .4) / .6));
    const x = width / 2 - (start.x + (end.x - start.x) * p) * scale;
    const y = height / 2 - (start.y + (end.y - start.y) * p) * scale;
    const tx = Math.min(-.25, Math.max(width - to.width * scale + .25, x)) - to.left;
    const ty = Math.min(-.25, Math.max(height - to.height * scale + .25, y)) - to.top;
    return { transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})` };
  });
}
