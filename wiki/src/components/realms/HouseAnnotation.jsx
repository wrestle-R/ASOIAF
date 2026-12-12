import { SigilIcon } from "../intro/SigilIcon.jsx";

// Draw in screen space after the camera lands. A shield retains its printed
// size while the arrow reaches the correct ring on either illustration.
export function HouseAnnotation({ realm, target, viewport, noteBelow }) {
  const { width, height } = viewport;
  const portrait = height > width;
  const compact = width <= 880 || height < 540;
  const size = compact ? (portrait && height >= 690 ? 82 : 66) : Math.min(160, Math.round(width * .1));
  const onLeft = target.x > width * (portrait ? .56 : .595);
  const side = onLeft ? -1 : 1;
  const x = width * (onLeft ? .265 : .735);
  const badgeBelow = noteBelow || target.y < height * .55;
  const lowerLimit = height - (noteBelow ? (height < 690 ? 313 : 338) : 210);
  const y = portrait
    ? (badgeBelow ? Math.min(lowerLimit, target.y + height * .17) : height * .43)
    : height * (onLeft ? .57 : .41);
  const below = y > target.y;
  const startX = x - side * size * (portrait ? .48 : .61);
  const startY = y + (below ? -.38 : portrait ? .92 : .25) * size;
  const radius = compact ? 14 : 21;
  const dx = startX - target.x;
  const dy = startY - target.y;
  const bend = Math.min(Math.abs(dx) * .34, height * .13);
  const cx = target.x + dx * .48 + (portrait ? side * Math.min(55, Math.abs(dy) * .4) : 0);
  const cy = target.y + dy * .45 + (below ? -bend : bend);
  const angle = Math.atan2(cy - target.y, cx - target.x);
  const endX = target.x + Math.cos(angle) * (radius + 5);
  const endY = target.y + Math.sin(angle) * (radius + 5);

  return (
    <div className="realm-spotlight" aria-hidden="true">
      <svg width={width} height={height} className="story-ink">
        <path className="story-stroke" pathLength="1"
          d={`M${startX} ${startY} Q${cx} ${cy} ${endX} ${endY}`} />
        <path className="story-stroke"
          transform={`translate(${endX} ${endY}) rotate(${angle * 180 / Math.PI}) scale(${compact ? .7 : 1})`}
          pathLength="1" d="M18 -9Q8 -3 0 0Q11 4 19 10" />
        <path className="story-stroke" pathLength="1"
          transform={`translate(${target.x} ${target.y}) scale(${radius / 20})`}
          d="M5 -18C-19 -25 -32 4 -12 16C7 29 29 9 18 -10C11 -22 -5 -22 -14 -15" />
      </svg>
      <div className="house-cutout" style={{ left: x, top: y, "--shield": `${size}px` }}>
        <SigilIcon house={{ id: realm.houseId, name: realm.house }} size={size} className="realm-sigil" />
        <span className="house-ink">{realm.house}</span>
      </div>
    </div>
  );
}
