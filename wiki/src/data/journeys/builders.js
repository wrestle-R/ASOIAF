import { JOURNEY_MAP, PLACE_COORDINATE_AUDIT, PLACES } from "./places.js";

const VALID_COMPLETION_REASONS = new Set([
  "series-complete",
  "season-complete",
  "character-death",
  "awaiting-season-finale",
  "ongoing-character",
  "unresolved-status",
]);

// All moving routes use the same map-space velocity. A long season therefore
// takes longer to play than a short one instead of racing through extra stops.
export const JOURNEY_ROUTE_SPEED = 260;
export const STATIONARY_SEASON_DURATION = 1800;

function round(value) {
  return Math.round(value * 10) / 10;
}

function seasonTitle(item) {
  return `Season ${item.season}`;
}

function freezeSource(source, context) {
  if (!source?.title || !source?.url) {
    throw new Error(`${context} requires a titled source URL`);
  }

  return Object.freeze({ title: source.title, url: source.url });
}

function freezeCoverage(coverage, context) {
  const frozenCoverage = { ...coverage };
  if (coverage.nextSeason) {
    const sources = (coverage.nextSeason.sources ?? []).map((source, index) => (
      freezeSource(source, `${context} next-season source ${index + 1}`)
    ));
    if (sources.length < 2 || new Set(sources.map((source) => source.url)).size < 2) {
      throw new Error(`${context} next-season status requires two independent source URLs`);
    }
    frozenCoverage.nextSeason = Object.freeze({
      ...coverage.nextSeason,
      sources: Object.freeze(sources),
    });
  }
  return Object.freeze(frozenCoverage);
}

function freezeAppearance(appearance, context) {
  if (!/^S\d+E\d+$/.test(appearance?.episode ?? "")) {
    throw new Error(`${context} has an invalid episode identifier`);
  }
  if (!appearance?.scene?.trim()) {
    throw new Error(`${context} requires a scene note`);
  }

  const source = freezeSource(appearance.source, context);
  const evidence = freezeSource(appearance.evidence, `${context} secondary evidence`);
  if (source.url === evidence.url) {
    throw new Error(`${context} requires two independent source URLs`);
  }

  return Object.freeze({
    episode: appearance.episode,
    scene: appearance.scene.trim(),
    source,
    evidence,
  });
}

function freezeStop(stop, context) {
  if (!PLACES[stop.placeId]) {
    throw new Error(`${context} uses unknown place ${stop.placeId}`);
  }
  if (PLACE_COORDINATE_AUDIT[stop.placeId]?.status !== "accepted") {
    throw new Error(`${context} uses an unresolved coordinate ${stop.placeId}`);
  }

  const rawAppearances = stop.appearances?.length
    ? stop.appearances
    : [{
        episode: stop.episode,
        scene: stop.scene,
        source: stop.source,
        evidence: stop.evidence,
      }];
  const appearances = rawAppearances.map((appearance, index) => freezeAppearance(
    appearance,
    `${context} appearance ${index + 1}`,
  ));

  const depiction = stop.depiction ?? "depicted";
  if (!["depicted", "officially_inferred", "context", "memorial"].includes(depiction)) {
    throw new Error(`${context} has an invalid depiction`);
  }
  if (stop.reviewStatus !== "accepted" || !/^\d{4}-\d{2}-\d{2}$/.test(stop.auditDate ?? "")) {
    throw new Error(`${context} is not an accepted audited record`);
  }
  if (!stop.evidenceType || !stop.reviewer) {
    throw new Error(`${context} requires evidence type and reviewer metadata`);
  }

  return Object.freeze({
    placeId: stop.placeId,
    episode: appearances[0].episode,
    scene: appearances[0].scene,
    depiction,
    reviewStatus: stop.reviewStatus,
    auditDate: stop.auditDate,
    evidenceType: stop.evidenceType,
    reviewer: stop.reviewer,
    source: appearances[0].source,
    evidence: appearances[0].evidence,
    appearances: Object.freeze(appearances),
  });
}

// Bends are in illustration pixels. They keep extended sailings offshore
// without turning a control point into a visit or a label.
const sailings = {
  "saltpans/braavos": "C 489 486 498 344 602 320 C 650 309 683 288",
  "kings-landing/western-essos": "C 523 704 622 747",
  "western-essos/gullet": "C 651 756 625 709",
  "water-gardens/southern-narrow-sea": "C 550 966 567 892",
  "kings-landing/southern-narrow-sea": "C 494 715 535 707",
  "southern-narrow-sea/kings-landing": "C 535 707 494 715",
  "qarth/astapor": "C 1218 1003 1140 1033 1105 941 C 1082 883 1157 846 1113 815 C 1072 786 1034 793",
  "water-gardens/kings-landing": "C 536 958 568 901 554 807 C 546 707 515 704",
  "kings-landing/water-gardens": "C 515 704 546 707 554 807 C 568 901 536 958",
  "water-gardens/blackwater-bay": "C 536 958 568 901 554 807 C 550 767 542 737",
  "blackwater-bay/water-gardens": "C 542 737 550 767 554 807 C 568 901 536 958",
  "water-gardens/dragonstone": "C 548 959 571 904 578 788 C 582 731 594 643",
  "off-tarth/water-gardens": "C 579 874 538 941",
  "castle-stokeworth/off-tarth": "C 540 707 541 718",
  "kings-landing/stepstones": "C 531 693 580 731",
  "stepstones/kings-landing": "C 580 731 531 693",
  "stepstones/driftmark": "C 570 825 553 736",
  "pyke/volantis": "C 24 540 18 701 24 858 C 28 1040 619 1025 755 946 C 858 886 906 872",
  "pyke/kings-landing": "C 24 540 18 701 24 858 C 28 1015 489 1030 555 924 C 621 810 537 696",
  "dragonstone/casterly-rock": "C 534 772 614 972 449 986 C 233 1011 33 978 24 839 C 17 741 37 691",
  "kings-landing/dragonstone": "C 517 724 550 689",
  "dragonstone/kings-landing": "C 550 689 517 724",
  "kings-landing/sunset-sea": "C 550 689 614 756 556 918 C 512 1011 167 1040 65 949 C 24 905 15 744",
  "meereen/summer-sea": "C 1190 720 1160 949 1091 1036 C 1035 1058 951 1053 899 1002 C 851 959 755 947",
  "summer-sea/dragonstone": "C 570 918 532 755",
  "eastwatch/blackwater-bay": "C 575 133 534 529",
  "eastwatch/kings-landing": "C 570 137 524 455 534 637 C 552 722 475 701",
};

export function schematicPath(placeIds, offset = 0) {
  const points = placeIds.map((placeId) => {
    const place = PLACES[placeId];
    if (!place) throw new Error(`Unknown journey place: ${placeId}`);
    return place;
  });
  const first = points[0];

  if (!first) throw new Error("A route requires at least one place");
  if (points.length === 1) return `M ${first.x} ${first.y}`;

  return points.slice(1).reduce((path, point, index) => {
    const previous = points[index];
    const sailing = sailings[placeIds[index] + "/" + placeIds[index + 1]];
    if (sailing) return `${path} ${sailing} ${point.x} ${point.y}`;
    const dx = point.x - previous.x;
    const dy = point.y - previous.y;
    const length = Math.max(Math.hypot(dx, dy), 1);
    const bend = Math.min(26, Math.max(7, length * 0.055))
      * ((index + offset) % 2 === 0 ? 1 : -1);
    const normalX = -dy / length;
    const normalY = dx / length;
    const controlOneX = previous.x + dx * 0.34 + normalX * bend;
    const controlOneY = previous.y + dy * 0.34 + normalY * bend;
    const controlTwoX = previous.x + dx * 0.68 + normalX * bend;
    const controlTwoY = previous.y + dy * 0.68 + normalY * bend;

    return `${path} C ${round(controlOneX)} ${round(controlOneY)} ${round(controlTwoX)} ${round(controlTwoY)} ${point.x} ${point.y}`;
  }, `M ${first.x} ${first.y}`);
}

function cameraFor(placeIds) {
  const points = [...new Set(placeIds)].map((placeId) => PLACES[placeId]);
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spread = Math.max(maxX - minX, maxY - minY);
  const scale = spread > 800
    ? 1.02
    : spread > 550
      ? 1.04
      : spread > 350
        ? 1.07
        : spread > 180
          ? 1.12
          : 1.18;

  return Object.freeze({
    x: round((((minX + maxX) / 2) / JOURNEY_MAP.width) * 100),
    y: round((((minY + maxY) / 2) / JOURNEY_MAP.height) * 100),
    scale,
  });
}

function makeSegment(fromPlaceId, toPlaceId, kind, index = 0) {
  const stationary = fromPlaceId === toPlaceId;
  const path = schematicPath(stationary ? [fromPlaceId] : [fromPlaceId, toPlaceId], index);

  return Object.freeze({
    fromPlaceId,
    toPlaceId,
    path,
    kind: stationary ? "stationary" : kind,
    weight: stationary
      ? 0
      : Math.max(1, Math.hypot(
          PLACES[toPlaceId].x - PLACES[fromPlaceId].x,
          PLACES[toPlaceId].y - PLACES[fromPlaceId].y,
        )),
  });
}

function buildSeason(item, journeyKey, previousSeason = null) {
  if (!Number.isInteger(item.season) || item.season < 1) {
    throw new Error(`${journeyKey} has an invalid season`);
  }
  if (!item.stops?.length) {
    throw new Error(`${journeyKey} Season ${item.season} requires a depicted stop`);
  }

  const context = `${journeyKey} Season ${item.season}`;
  const stops = item.stops.map((stop, index) => freezeStop(
    stop,
    `${context} stop ${index + 1}`,
  ));
  const firstPlaceId = stops[0].placeId;
  const previousPlaceId = previousSeason?.stops.at(-1)?.placeId ?? null;
  const continuity = previousSeason
    ? Object.freeze({
        originPlaceId: previousPlaceId,
        fromSeason: previousSeason.season,
        toSeason: item.season,
      })
    : null;
  const routeSegments = [];

  if (previousPlaceId && previousPlaceId !== firstPlaceId) {
    routeSegments.push(makeSegment(
      previousPlaceId,
      firstPlaceId,
      "interseason-continuity-route",
    ));
  }

  for (let index = 1; index < stops.length; index += 1) {
    routeSegments.push(makeSegment(
      stops[index - 1].placeId,
      stops[index].placeId,
      stops[index].depiction === "officially_inferred"
        ? "officially-inferred-route"
        : "depicted-route",
      routeSegments.length,
    ));
  }

  if (!routeSegments.length) {
    routeSegments.push(makeSegment(firstPlaceId, firstPlaceId, "stationary"));
  }

  const pathPlaceIds = previousPlaceId && previousPlaceId !== firstPlaceId
    ? [previousPlaceId, ...stops.map((stop) => stop.placeId)]
    : stops.map((stop) => stop.placeId);
  const cameraPlaceIds = routeSegments.flatMap((segment) => [
    segment.fromPlaceId,
    segment.toPlaceId,
  ]);

  return Object.freeze({
    season: item.season,
    title: seasonTitle(item),
    summary: "",
    stops: Object.freeze(stops),
    routeSegments: Object.freeze(routeSegments),
    path: schematicPath(pathPlaceIds),
    camera: item.camera ? Object.freeze(item.camera) : cameraFor(cameraPlaceIds),
    distance: round(routeSegments.reduce((total, segment) => total + segment.weight, 0)),
    duration: routeSegments.some((segment) => segment.weight > 0)
      ? (round(routeSegments.reduce((total, segment) => total + segment.weight, 0))
          / JOURNEY_ROUTE_SPEED) * 1000
      : STATIONARY_SEASON_DURATION,
    continuity,
  });
}

export function createJourney(config) {
  const key = `${config.seriesSlug}/${config.characterSlug}`;
  if (!config.characterName || !config.seriesName || !config.seasons?.length) {
    throw new Error(`${key} is missing required journey metadata`);
  }
  if (!VALID_COMPLETION_REASONS.has(config.coverage?.completionReason)) {
    throw new Error(`${key} has invalid coverage metadata`);
  }

  const seasons = [];
  for (const item of config.seasons) {
    seasons.push(buildSeason(item, key, seasons.at(-1) ?? null));
  }

  return Object.freeze({
    key,
    seriesSlug: config.seriesSlug,
    seriesName: config.seriesName,
    characterSlug: config.characterSlug,
    characterName: config.characterName,
    totalSeasons: config.totalSeasons,
    coverage: freezeCoverage(config.coverage, key),
    seasons: Object.freeze(seasons),
  });
}
