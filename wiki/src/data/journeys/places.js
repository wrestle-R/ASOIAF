import { maps } from "../blobAssets.json";

export const JOURNEY_MAP = Object.freeze({
  width: 1484,
  height: 1060,
  image: maps.world.url,
});

// Coordinates are presentation anchors on the illustrated 1484 x 1060 map.
// Printed realm seats use the centre of the artwork's ring/star symbol. Places
// without a printed symbol are kept on the visible landform that represents
// their sourced geography. Connecting paths remain schematic and do not claim
// an exact road or sea lane.
export const PLACES = Object.freeze({
  "green-fork": Object.freeze({ name: "Green Fork camp", x: 278, y: 457 }),
  "western-essos": Object.freeze({ name: "Western Essos", x: 750, y: 751 }),
  "southern-narrow-sea": Object.freeze({ name: "Narrow Sea", x: 574, y: 760 }),
  "raventree-hall": Object.freeze({ name: "Raventree Hall", x: 243, y: 478 }),
  "whispering-wood": Object.freeze({ name: "Whispering Wood", x: 257, y: 488 }),
  "isle-of-faces": Object.freeze({ name: "Isle of Faces", x: 333, y: 573 }),
  "wall-crossing": Object.freeze({ name: "The Wall", x: 280, y: 94 }),
  "off-tarth": Object.freeze({ name: "Off Tarth", x: 537, y: 785 }),
  stepstones: Object.freeze({ name: "The Stepstones", x: 528, y: 883 }),
  astapor: Object.freeze({ name: "Astapor", x: 980, y: 775 }),
  "ashford-meadow": Object.freeze({ name: "Ashford Meadow", x: 214, y: 820 }),
  "road-to-ashford": Object.freeze({ name: "Road to Ashford", x: 238, y: 842 }),
  "bear-island": Object.freeze({ name: "Bear Island", x: 106, y: 158 }),
  "beyond-the-wall": Object.freeze({ name: "Beyond the Wall", x: 304, y: 38 }),
  "blackwater-bay": Object.freeze({ name: "Blackwater Bay", x: 514, y: 719 }),
  "blackwater-rush": Object.freeze({ name: "Blackwater Rush", x: 365, y: 710 }),
  "bloody-gate": Object.freeze({ name: "The Bloody Gate", x: 330, y: 430 }),
  // The northwestern Essos island group is the map's visible Great Lagoon anchor.
  braavos: Object.freeze({ name: "Braavos", x: 725, y: 286 }),
  "castle-black": Object.freeze({ name: "Castle Black", x: 297, y: 92 }),
  "castle-stokeworth": Object.freeze({ name: "Castle Stokeworth", x: 443, y: 681 }),
  "casterly-rock": Object.freeze({ name: "Casterly Rock", x: 78, y: 673 }),
  "crasters-keep": Object.freeze({ name: "Craster's Keep", x: 326, y: 76 }),
  "crossroads-inn": Object.freeze({ name: "The Crossroads Inn", x: 315, y: 520 }),
  "deepwood-motte": Object.freeze({ name: "Deepwood Motte", x: 180, y: 270 }),
  dorne: Object.freeze({ name: "Dorne", x: 365, y: 900 }),
  driftmark: Object.freeze({ name: "Driftmark", x: 524, y: 686 }),
  "the-dreadfort": Object.freeze({ name: "The Dreadfort", x: 368, y: 233 }),
  "dothraki-sea": Object.freeze({ name: "Dothraki Sea", x: 975, y: 430 }),
  "dothraki-sea-camp": Object.freeze({ name: "Dothraki Sea camp", x: 1110, y: 575 }),
  dragonstone: Object.freeze({ name: "Dragonstone", x: 602, y: 605 }),
  eastwatch: Object.freeze({ name: "Eastwatch-by-the-Sea", x: 373, y: 97 }),
  eyrie: Object.freeze({ name: "The Eyrie", x: 336, y: 396 }),
  // Hardhome is on the eastern Shivering Sea peninsula, not the water north of it.
  hardhome: Object.freeze({ name: "Hardhome", x: 465, y: 84 }),
  harrenhal: Object.freeze({ name: "Harrenhal", x: 335, y: 555 }),
  gullet: Object.freeze({ name: "The Gullet", x: 568, y: 651 }),
  "haunted-forest": Object.freeze({ name: "The Haunted Forest", x: 330, y: 55 }),
  highgarden: Object.freeze({ name: "Highgarden", x: 123, y: 832 }),
  "hollow-hill": Object.freeze({ name: "Hollow Hill", x: 305, y: 571 }),
  "horn-hill": Object.freeze({ name: "Horn Hill", x: 190, y: 845 }),
  "kings-landing": Object.freeze({ name: "King's Landing", x: 403, y: 719 }),
  kingsroad: Object.freeze({ name: "The Kingsroad", x: 340, y: 610 }),
  kingswood: Object.freeze({ name: "The Kingswood", x: 425, y: 750 }),
  "lannister-camp": Object.freeze({ name: "Lannister Camp", x: 235, y: 590 }),
  "lands-of-always-winter": Object.freeze({ name: "Lands of Always Winter", x: 279, y: 36 }),
  "last-hearth": Object.freeze({ name: "Last Hearth", x: 390, y: 190 }),
  lhazar: Object.freeze({ name: "Lhazar", x: 1339, y: 450 }),
  meereen: Object.freeze({ name: "Meereen", x: 1135, y: 730 }),
  "moat-cailin": Object.freeze({ name: "Moat Cailin", x: 211, y: 326 }),
  "moles-town": Object.freeze({ name: "Mole's Town", x: 292, y: 112 }),
  "narrow-sea": Object.freeze({ name: "The Narrow Sea", x: 550, y: 442 }),
  nightfort: Object.freeze({ name: "The Nightfort", x: 260, y: 95 }),
  "north-road": Object.freeze({ name: "The Northern Kingsroad", x: 315, y: 350 }),
  oldtown: Object.freeze({ name: "Oldtown", x: 60, y: 885 }),
  "outside-castle-black": Object.freeze({ name: "Outside Castle Black", x: 306, y: 105 }),
  "outside-kings-landing": Object.freeze({ name: "Outside King's Landing", x: 414, y: 697 }),
  "outside-winterfell": Object.freeze({ name: "Outside Winterfell", x: 276, y: 279 }),
  oxcross: Object.freeze({ name: "Oxcross", x: 180, y: 620 }),
  pentos: Object.freeze({ name: "Pentos", x: 735, y: 486 }),
  pyke: Object.freeze({ name: "Pyke", x: 109, y: 520 }),
  qarth: Object.freeze({ name: "Qarth", x: 1270, y: 934 }),
  "red-fork": Object.freeze({ name: "The Red Fork", x: 245, y: 560 }),
  "red-waste": Object.freeze({ name: "Red Waste", x: 1100, y: 620 }),
  "renlys-camp": Object.freeze({ name: "Renly's camp", x: 429, y: 782 }),
  riverlands: Object.freeze({ name: "The Riverlands", x: 295, y: 490 }),
  riverrun: Object.freeze({ name: "Riverrun", x: 265, y: 504 }),
  roseroad: Object.freeze({ name: "The Roseroad", x: 330, y: 735 }),
  "rooks-rest": Object.freeze({ name: "Rook's Rest", x: 459, y: 625 }),
  runestone: Object.freeze({ name: "Runestone", x: 387, y: 417 }),
  saltpans: Object.freeze({ name: "Saltpans", x: 369, y: 510 }),
  "storms-end": Object.freeze({ name: "Storm's End", x: 454, y: 759 }),
  stormlands: Object.freeze({ name: "The Stormlands", x: 455, y: 785 }),
  "shivering-sea": Object.freeze({ name: "The Shivering Sea", x: 620, y: 220 }),
  "summer-sea": Object.freeze({ name: "The Summer Sea", x: 650, y: 960 }),
  sunspear: Object.freeze({ name: "Sunspear", x: 470, y: 919 }),
  "sunset-sea": Object.freeze({ name: "The Sunset Sea", x: 28, y: 650 }),
  tarth: Object.freeze({ name: "Tarth", x: 507, y: 784 }),
  "the-fist": Object.freeze({ name: "Fist of the First Men", x: 297, y: 68 }),
  "the-frostfangs": Object.freeze({ name: "The Frostfangs", x: 259, y: 63 }),
  "the-gift": Object.freeze({ name: "The Gift", x: 310, y: 145 }),
  "the-neck": Object.freeze({ name: "The Neck", x: 285, y: 410 }),
  "the-twins": Object.freeze({ name: "The Twins", x: 236, y: 423 }),
  "three-eyed-raven-cave": Object.freeze({ name: "The Three-Eyed Raven's Cave", x: 304, y: 54 }),
  "tower-of-joy": Object.freeze({ name: "The Tower of Joy", x: 340, y: 842 }),
  tumbleton: Object.freeze({ name: "Tumbleton", x: 298, y: 775 }),
  vale: Object.freeze({ name: "The Vale", x: 363, y: 356 }),
  "vale-road": Object.freeze({ name: "Road to the Eyrie", x: 362, y: 421 }),
  "vaes-dothrak": Object.freeze({ name: "Vaes Dothrak", x: 1090, y: 468 }),
  // The Doom-shattered peninsula is represented by the southern island group.
  valyria: Object.freeze({ name: "Valyria", x: 1015, y: 975 }),
  // Volantis spans the depicted western river mouth; this point sits on its bank.
  volantis: Object.freeze({ name: "Volantis", x: 910, y: 825 }),
  "water-gardens": Object.freeze({ name: "The Water Gardens", x: 445, y: 913 }),
  "westerlands-road": Object.freeze({ name: "The Westerlands Road", x: 250, y: 665 }),
  // The Season 4 parley takes place just north of Castle Black, south of the Fist.
  "wildling-camp": Object.freeze({ name: "Free Folk Camp", x: 283, y: 83 }),
  "winter-town": Object.freeze({ name: "Winter Town", x: 307, y: 288 }),
  winterfell: Object.freeze({ name: "Winterfell", x: 299, y: 272 }),
  wolfswood: Object.freeze({ name: "The Wolfswood", x: 220, y: 300 }),
  yunkai: Object.freeze({ name: "Yunkai", x: 1050, y: 742 }),
});

const AUDITED_RUNTIME_PLACE_IDS = new Set([
  "saltpans", "vale-road", "green-fork", "western-essos", "southern-narrow-sea", "kingsroad", "the-gift", "wildling-camp",
  "raventree-hall", "whispering-wood", "isle-of-faces", "wall-crossing",
  "vale", "renlys-camp", "off-tarth", "stepstones", "road-to-ashford",
  "bloody-gate", "dothraki-sea", "haunted-forest", "red-fork", "riverlands",
  "wolfswood", "sunset-sea", "summer-sea", "narrow-sea",
  "braavos", "volantis", "valyria", "ashford-meadow", "astapor", "bear-island", "blackwater-bay", "blackwater-rush",
  "castle-black", "castle-stokeworth", "casterly-rock", "crasters-keep", "crossroads-inn",
  "deepwood-motte", "dragonstone", "driftmark", "eastwatch", "eyrie", "gullet", "hardhome", "harrenhal",
  "highgarden", "hollow-hill", "horn-hill", "kings-landing", "kingswood",
  "lands-of-always-winter", "last-hearth", "lhazar", "meereen", "moat-cailin",
  "moles-town", "nightfort", "oldtown", "outside-winterfell", "oxcross", "pentos",
  "pyke", "qarth", "red-waste", "riverrun", "rooks-rest", "runestone", "storms-end", "tarth",
  "the-dreadfort", "the-fist", "the-frostfangs", "the-twins", "three-eyed-raven-cave",
  "tower-of-joy", "tumbleton", "vaes-dothrak", "water-gardens", "winter-town", "winterfell", "yunkai",
]);

// The illustration does not print an exact location for every stop.
// Keep regional approximations distinct from measured symbols.
const printedSeats = new Set(["winterfell", "eyrie", "riverrun", "pyke", "casterly-rock",
  "kings-landing", "dragonstone", "storms-end", "highgarden", "sunspear", "oldtown"]);
const geography = {
  braavos: "https://mapofwesteros.com/westeros-and-essos/",
  volantis: "https://gameofthrones.fandom.com/wiki/Volantis",
  valyria: "https://gameofthrones.fandom.com/wiki/Valyria",
};

export const PLACE_COORDINATE_AUDIT = Object.freeze(Object.fromEntries(
  [...AUDITED_RUNTIME_PLACE_IDS].map((placeId) => {
    const place = PLACES[placeId];
    if (!place) throw new Error(`Audited coordinate references unknown place ${placeId}`);
    return [placeId, Object.freeze({
      source: "Illustrated world map",
      precision: printedSeats.has(placeId) ? "symbol" : "approximate",
      sourceUrl: JOURNEY_MAP.image,
      sources: Object.freeze([
        Object.freeze({
          title: "Immutable illustrated world map used by this project",
          url: JOURNEY_MAP.image,
        }),
        Object.freeze({
          title: "Geographic context",
          url: geography[placeId] ?? (place.x > 680 ? "https://awoiaf.westeros.org/index.php/Maps" : "https://www.hbo.com/house-of-the-dragon/map-of-westeros"),
        }),
      ]),
      sourceMap: Object.freeze({ width: JOURNEY_MAP.width, height: JOURNEY_MAP.height }),
      normalizedPosition: Object.freeze({
        x: Number((place.x / JOURNEY_MAP.width).toFixed(6)),
        y: Number((place.y / JOURNEY_MAP.height).toFixed(6)),
      }),
      reviewer: "ASOIAF map audit",
      auditDate: "2026-12-13",
      status: "accepted",
    })];
  }),
));

export const MAJOR_CITY_PLACE_IDS = Object.freeze([
  "kings-landing",
  "oldtown",
  "pentos",
  "astapor",
  "yunkai",
  "meereen",
  "qarth",
  "vaes-dothrak",
]);

export const MAJOR_CITIES = Object.freeze(MAJOR_CITY_PLACE_IDS.map((placeId) => Object.freeze({
  id: placeId,
  ...PLACES[placeId],
  coordinateAudit: PLACE_COORDINATE_AUDIT[placeId],
})));

// Ordered like the nine-realm tour. The Crownlands artwork marks both seats.
export const REALM_SEAT_PLACE_IDS = Object.freeze([
  "winterfell",
  "eyrie",
  "riverrun",
  "pyke",
  "casterly-rock",
  "kings-landing",
  "dragonstone",
  "storms-end",
  "highgarden",
  "sunspear",
]);

export function getSeasonWaypoints(season) {
  return season.stops.map((stop) => PLACES[stop.placeId]);
}

export function getSeasonOrigin(season) {
  const originPlaceId = season.continuity?.originPlaceId ?? season.stops[0]?.placeId;

  return originPlaceId ? PLACES[originPlaceId] : undefined;
}
