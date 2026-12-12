import { SigilIcon } from "../intro/SigilIcon.jsx";

// Draw in screen space after the camera lands. A shield retains its printed
// size while the arrow reaches the correct ring on either illustration.
export function HouseAnnotation({ realm, target, viewport, noteBelow, layout, mapScale }) {
  const { width, height } = viewport;
  const portrait = height > width;
  const mobile = layout === "mobile";
  const compact = mobile || height <= 540;
  const size = compact ? (portrait && height >= 690 ? 82 : 66) : Math.min(160, Math.round(width * .1));
  // Approach the printed ring from the side away from its place name.
  // The portrait map has different labels and geography.
  const onLeft = mobile
    ? realm.id === "dorne" || (portrait && realm.id === "reach") || target.x > width * .56
    : realm.id === "vale";
  const side = onLeft ? -1 : 1;
  const dragonstone = !mobile && realm.id === "crownlands";
  const right = dragonstone ? .82 : .735;
  const left = mobile && !portrait ? .41 : .265;
  const x = width * (onLeft ? left : right);
  const badgeBelow = noteBelow || target.y < height * .55;
  const lowerLimit = height - (noteBelow ? (height < 690 ? 313 : 338) : 210);
  const y = portrait && mobile
    ? (badgeBelow ? Math.min(lowerLimit, target.y + height * .17) : height * .43)
    : height * (onLeft ? .57 : .41);
  const below = y > target.y;
  const startX = x - side * size * (portrait ? .48 : .61);
  const startY = y + (below ? -.38 : portrait ? .92 : .25) * size;
  const radius = mobile ? Math.min(14, 15 * mapScale) : Math.min(20, 7.5 * mapScale);
  const dx = startX - target.x;
  const dy = startY - target.y;
  const bend = Math.min(Math.abs(dx) * .34, height * .13);
  // Casterly Rock, Pyke and Riverrun are printed just to the right of
  // their rings. Turn up from underneath, even on very wide screens.
  const underName = !mobile && ["westerlands", "iron-islands", "riverlands"].includes(realm.id);
  const turn = underName ? .15 : .48;
  const cx = target.x + dx * turn + (portrait && mobile ? side * Math.min(55, Math.abs(dy) * .4) : 0);
  const bendBelow = mobile
    ? realm.id === "westerlands" || (!portrait && realm.id === "reach")
    : !onLeft && !dragonstone;
  const cy = bendBelow
    ? target.y + Math.max(55, bend)
    : target.y + dy * .45 + (below || dragonstone ? -bend : bend);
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
