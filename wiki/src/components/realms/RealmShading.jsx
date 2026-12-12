import { memo } from "react";
import { realmLabels } from "../../data/realmLabels.js";
import shapes from "../../data/realmShapes.json";

// A single continuous pencil stroke travels back and forth over the region.
// Clip in the original illustration's pixel space so the drawing stays on the
// coast even while the camera is still zooming. The ink never covers the sea.
function pencilPasses([x, y, width, height]) {
  const step = height / 18;
  const segments = [`M ${x - 4} ${y + height + step}`];
  for (let row = 0; row < 21; row++) {
    const right = row % 2 === 0;
    const end = right ? x + width + 4 : x - 4;
    const baseline = y + height - row * step;
    const tilt = right ? -step * .66 : step * .66;
    segments.push(`Q ${x + width / 2} ${baseline + step * .35} ${end} ${baseline + tilt}`);
  }
  return { path: segments.join(" "), weight: step * 2.55 };
}

export const RealmShading = memo(function RealmShading({ realm, map, layout }) {
  const { bounds, path } = shapes[layout][realm.id];
  const [x, y, width, height] = bounds;
  const pencil = pencilPasses(bounds);
  return (
    <svg className="realm-shading" data-realm={realm.id} aria-hidden="true"
      viewBox={`${x} ${y} ${width} ${height}`}
      style={{
        left: `${100 * x / map.width}%`, top: `${100 * y / map.height}%`,
        width: `${100 * width / map.width}%`, height: `${100 * height / map.height}%`,
      }}>
      <defs>
        <pattern id="pencil" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(32)">
          <path d="M1 0L1.4 6 1 13 M5 0L4.7 8 5 13 M9 0Q10 7 9 13"
            stroke="#3c230a" strokeOpacity=".43" strokeWidth=".95" fill="none" />
          <path d="M0 3L13 3M0 10L13 10" stroke="#452706" strokeOpacity=".29" strokeWidth=".65"/>
          <path d="M2 0L2 13M11 0L11 13" stroke="#ffdc68" strokeOpacity=".55" />
        </pattern>
        <radialGradient id="lettering-fade">
          <stop offset=".67" stopColor="black" />
          <stop offset="1" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id="pencil-gaps" maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
          <rect x={x} y={y} width={width} height={height} fill="white" />
          {realmLabels[layout][realm.id].map(([cx, cy, rx, ry]) => (
            <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#lettering-fade)" />
          ))}
        </mask>
        <mask id="shading-pass" maskUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
          <path className="pencil-pass" pathLength="1" d={pencil.path} strokeDasharray="1"
            strokeWidth={pencil.weight} strokeLinejoin="round" strokeLinecap="round" fill="none" stroke="white" />
        </mask>
      </defs>
      <g mask="url(#shading-pass)" fillRule="evenodd">
        <path d={path} fill="#edbd2e" fillOpacity=".67"
          stroke="#513410" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={path} fill="url(#pencil)" mask="url(#pencil-gaps)" />
      </g>
    </svg>
  );
});

// Reuse the decoded map. Only the small windows around the names need
// contrast adjustment. Percentage positions use the remaining space
// between the background image and its window, even when it's negative.
export const RealmLettering = memo(function RealmLettering({ realm, map, layout }) {
  return realmLabels[layout][realm.id].map(([cx, cy, rx, ry]) => {
    const width = rx * 2;
    const height = ry * 2;
    const left = cx - rx;
    const top = cy - ry;
    return (
      <div key={cx} className="realm-lettering" aria-hidden="true" style={{
        left: `${100 * left / map.width}%`,
        top: `${100 * top / map.height}%`,
        width: `${100 * width / map.width}%`,
        height: `${100 * height / map.height}%`,
        backgroundImage: `url("${map.image}")`,
        backgroundSize: `${100 * map.width / width}% ${100 * map.height / height}%`,
        backgroundPosition: `${100 * left / (map.width - width)}% ${100 * top / (map.height - height)}%`,
      }} />
    );
  });
});
