import { memo, useLayoutEffect, useRef } from "react";
import { JOURNEY_MAP } from "../../data/journeys/places.js";

// The original illustration is a single print. Cover its fixed lettering
// in *journeys only*, using neighbouring strips from the same terrain.
// These rectangles are in the source artwork's pixels, not viewport pixels.
const print = [
  [263, 7, 89, 20], [264, 180, 150, 47], [264, 246, 73, 19], [294, 267, 11, 11],
  [305, 317, 141, 46], [344, 380, 65, 20], [331, 391, 12, 12],
  [32, 426, 113, 38], [85, 464, 25, 42], [113, 504, 37, 20], [103, 514, 12, 12],
  [208, 435, 158, 45], [272, 490, 59, 18], [259, 498, 12, 12],
  [98, 603, 162, 46], [85, 664, 89, 18], [72, 668, 12, 12],
  [528, 499, 158, 49], [599, 548, 23, 51], [602, 614, 84, 21], [596, 600, 12, 12],
  [316, 636, 163, 48], [352, 692, 94, 19], [396, 711, 14, 15], [416, 735, 77, 20],
  [449, 755, 12, 12], [163, 742, 146, 48], [121, 807, 77, 20], [118, 827, 12, 12],
  [64, 866, 55, 18], [54, 879, 12, 12], [293, 861, 154, 47], [441, 892, 61, 20],
  [464, 913, 12, 12], [705, 471, 58, 22], [988, 397, 211, 28], [1033, 453, 113, 22],
  [1308, 437, 63, 22], [1012, 601, 165, 29], [946, 766, 68, 22], [1019, 731, 63, 22],
  [1098, 718, 76, 22], [1025, 823, 192, 28], [1244, 924, 55, 22],
];

export const JourneyTerrain = memo(function JourneyTerrain({ imageRef, ready }) {
  const layer = useRef(null);
  useLayoutEffect(() => {
    if (!ready || !imageRef.current?.naturalWidth) return;
    const ctx = layer.current.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const { width, height } = JOURNEY_MAP;
    ctx.drawImage(imageRef.current, 0, 0);
    const art = ctx.getImageData(0, 0, width, height);
    const pixels = art.data;
    // Borrow the surrounding grain, skipping other lettering. Deterministic
    // offsets keep it steady across replays. Only the label windows change.
    const printed = new Uint8Array(width * height);
    for (const [x, y, w, h] of print) {
      for (let row = y; row < y + h; row++) printed.fill(1, row * width + x, row * width + x + w);
    }
    let seed = 27;
    function sample(x, y, step) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const jitter = (seed % 11) - 5;
      let i = y * width + x + jitter * (Math.abs(step) === 1 ? width : 1);
      i += step * ((seed >>> 8) % 6);
      while (printed[i]) i += step;
      return i * 4;
    }
    for (const [x, y, w, h] of print) {
      for (let row = 0; row < h; row++) {
        const mix = (row + .5) / h;
        for (let col = x; col < x + w; col++) {
          const i = ((y + row) * width + col) * 4;
          const a = sample(col, y - 1, -width);
          const b = sample(col, y + h, width);
          const l = sample(x - 1, y + row, -1);
          const r = sample(x + w, y + row, 1);
          const fraction = (col - x + .5) / w;
          const side = Math.min(fraction, 1 - fraction) * w;
          const edge = Math.min(mix, 1 - mix) * h;
          const vertical = side / (side + edge);
          for (let c = 0; c < 3; c++) {
            const across = pixels[l + c] * (1 - fraction) + pixels[r + c] * fraction;
            const down = pixels[a + c] * (1 - mix) + pixels[b + c] * mix;
            pixels[i + c] = across * (1 - vertical) + down * vertical;
          }
        }
      }
    }
    ctx.putImageData(art, 0, 0);
  }, [imageRef, ready]);
  return <canvas ref={layer} width={JOURNEY_MAP.width} height={JOURNEY_MAP.height}
    className="journey-terrain" aria-hidden="true" />;
});

// Keep exact coordinates. Share the space between close stops, while
// leaving enough room for the solid origin ring and both stroke widths.
export function sizePins(stops, originId) {
  return stops.map(place => {
    let radius = 13;
    for (const other of stops) {
      if (place.id === other.id) continue;
      const gap = Math.hypot(place.x - other.x, place.y - other.y);
      if (gap >= 31) continue;
      // At less than 16px even a 2px destination cannot safely fit
      // beside a 10px origin. Shrink both, keeping the origin larger.
      const originRadius = Math.min(10, (gap - 4) * .625);
      const space = place.id === originId ? originRadius
        : other.id === originId ? gap - 4 - originRadius : (gap - 4) / 2;
      radius = Math.min(radius, space);
    }
    return { ...place, radius: Math.max(2, Math.floor(radius)) };
  });
}

function intersects(a, b) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

// Reserve all rings first, then try the short offsets nearest each point.
// Repeated visits share one label. Label placement stays fixed during zoom.
export function placeLabels(stops) {
  const reserved = stops.map(({ x, y }) => ({ x: x - 14, y: y - 14, w: 28, h: 28 }));
  return stops.map(stop => {
    const w = Math.ceil(stop.name.length * 7.9 + 14);
    const h = 22;
    for (const distance of [18, 38, 60, 85, 110]) {
      for (const [dx, dy] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]]) {
        const x = Math.round(stop.x + dx * (distance + w / 2) - w / 2);
        const y = Math.round(stop.y + dy * (distance + h / 2) - h / 2);
        const box = { x, y, w, h };
        if (x < 4 || y < 4 || x + w > JOURNEY_MAP.width - 4 || y + h > JOURNEY_MAP.height - 4) continue;
        if (reserved.some(item => intersects(box, item))) continue;
        reserved.push(box);
        return { ...box, stop };
      }
    }
    return null;
  }).filter(Boolean);
}

export function RouteLabels({ stops }) {
  return placeLabels(stops).map(({ stop, x, y, w, h }) => (
    <g key={stop.id} className="journey-label" data-label-id={stop.id} transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="3" />
      <text x={w / 2} y="15" textAnchor="middle">{stop.name}</text>
    </g>
  ));
}
