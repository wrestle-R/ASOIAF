import { existsSync } from "node:fs";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";

const GOT_SCENE_SOURCE = "https://raw.githubusercontent.com/jeffreylancaster/game-of-thrones/master/data/episodes.json";
const GOT_SCENE_EVIDENCE = "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json";
const KNIGHT_SYNOPSIS_SOURCE = "https://press.wbd.com/na/property/knight-seven-kingdoms/synopses";
const sourceDatabase = new URL("../../dataset/asoiaf.sqlite", import.meta.url);
const databasePath = fileURLToPath(existsSync(sourceDatabase)
  ? sourceDatabase : new URL("../.data/asoiaf.sqlite", import.meta.url));
const charactersRoot = fileURLToPath(new URL("../src/data/journeys/characters/", import.meta.url));
const catalogPath = fileURLToPath(new URL("../src/data/journeys/journeyCatalog.js", import.meta.url));
const placesPath = fileURLToPath(new URL("../src/data/journeys/places.js", import.meta.url));
const backlogPath = fileURLToPath(new URL("../../md/CHARACTER_JOURNEY_MAPPINGS.md", import.meta.url));
const auditPath = fileURLToPath(new URL("../../md/CHARACTER_JOURNEY_AUDIT.md", import.meta.url));
const sceneReviews = JSON.parse(await readFile(new URL("./journey-scene-reviews.json", import.meta.url), "utf8"));
const AUDIT_DATE = "2026-12-13";
const REVIEWER = "ASOIAF map audit";

// Publication is deliberately narrower than the raw scene index. These are
// meaningful destinations with an explicit on-screen place label and a usable
// reviewed map anchor. Everything else remains a candidate in the ledger.
const ACCEPTED_PLACE_IDS = new Set([
  "renlys-camp", "wall-crossing", "off-tarth", "whispering-wood", "bloody-gate", "ashford-meadow", "astapor", "bear-island", "blackwater-bay", "blackwater-rush",
  "braavos", "volantis", "valyria", "castle-black", "castle-stokeworth", "casterly-rock", "crasters-keep",
  "crossroads-inn", "deepwood-motte", "dragonstone", "driftmark", "eastwatch", "eyrie",
  "gullet", "hardhome", "harrenhal", "highgarden", "hollow-hill", "horn-hill", "kings-landing", "kingswood",
  "lands-of-always-winter", "last-hearth", "lhazar", "meereen", "moat-cailin",
  "moles-town", "nightfort", "oldtown", "oxcross", "pentos", "pyke", "qarth",
  "red-waste", "riverrun", "rooks-rest", "runestone", "storms-end", "tarth", "the-dreadfort",
  "the-fist", "the-frostfangs", "the-twins", "three-eyed-raven-cave", "tower-of-joy",
  "tumbleton", "vaes-dothrak", "water-gardens", "winter-town", "winterfell",
  "yunkai",
]);

const BROAD_OR_TRANSIT_PLACE_IDS = new Set([
  "beyond-the-wall", "dorne", "dothraki-sea", "dothraki-sea-camp", "haunted-forest",
  "kingsroad", "lannister-camp", "narrow-sea", "north-road", "outside-castle-black",
  "outside-kings-landing", "outside-winterfell", "red-fork", "riverlands", "shivering-sea",
  "stormlands", "summer-sea", "sunset-sea", "the-gift", "the-neck", "vale", "vale-road",
  "westerlands-road", "wildling-camp", "wolfswood",
]);

const MANUAL_ACCEPTED_CANDIDATES = new Set([
  // Meaningful departures and final scenes, including regional endpoints.
  "game-of-thrones/theon-greyjoy|2|outside-winterfell",
  "game-of-thrones/daenerys-targaryen|5|dothraki-sea",
  "game-of-thrones/daenerys-targaryen|6|dothraki-sea",
  "game-of-thrones/jaime-lannister|2|riverlands",
  "game-of-thrones/sandor-clegane|6|riverlands",
  "game-of-thrones/arya-stark|8|sunset-sea",
  "game-of-thrones/brandon-stark|6|haunted-forest",
  "game-of-thrones/meera-reed|6|haunted-forest",
  "game-of-thrones/benjen-stark|6|haunted-forest",
  "game-of-thrones/stannis-baratheon|5|wolfswood",
  "game-of-thrones/brienne-of-tarth|5|wolfswood",
]);

const MAJOR_CITY_AUDIT = Object.freeze([
  ["King's Landing", "kings-landing", "accepted", "Printed anchor on the immutable map artwork"],
  ["Oldtown", "oldtown", "accepted", "Printed anchor on the immutable map artwork"],
  ["Lannisport", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Gulltown", "—", "unresolved", "No printed anchor on the current artwork"],
  ["White Harbor", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Braavos", "braavos", "approximate", "Lagoon islands north of Pentos, northeast of the Vale"],
  ["Lorath", "—", "unresolved", "Outside the labelled extent of the current artwork"],
  ["Lys", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Myr", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Norvos", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Pentos", "pentos", "accepted", "Printed anchor on the immutable map artwork"],
  ["Qohor", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Tyrosh", "—", "unresolved", "No printed anchor on the current artwork"],
  ["Volantis", "volantis", "approximate", "Western river delta, north of the Summer Sea"],
  ["Astapor", "astapor", "accepted", "Printed anchor on the immutable map artwork"],
  ["Yunkai", "yunkai", "accepted", "Printed anchor on the immutable map artwork"],
  ["Meereen", "meereen", "accepted", "Printed anchor on the immutable map artwork"],
  ["Qarth", "qarth", "accepted", "Printed anchor on the immutable map artwork"],
  ["Vaes Dothrak", "vaes-dothrak", "accepted", "Printed anchor on the immutable map artwork"],
]);

const SERIES = Object.freeze({
  "gameofthrone.json": Object.freeze({
    slug: "game-of-thrones",
    name: "Game of Thrones",
    totalSeasons: 8,
    journeyStatus: "published",
    coverage: Object.freeze({
      throughEpisode: "S8E6",
      throughDate: "2019-05-19",
      completionReason: "series-complete",
    }),
  }),
  "houseofthedragon.json": Object.freeze({
    slug: "house-of-the-dragon",
    name: "House of the Dragon",
    totalSeasons: 3,
    journeyStatus: "published",
    coverage: Object.freeze({
      throughEpisode: "S3E8",
      throughDate: "2026-08-09",
      completionReason: "season-complete",
    }),
  }),
  "knightofthesevenkingdoms.json": Object.freeze({
    slug: "a-knight-of-the-seven-kingdoms",
    name: "A Knight of the Seven Kingdoms",
    totalSeasons: 1,
    journeyStatus: "published",
    coverage: Object.freeze({
      throughEpisode: "S1E6",
      throughDate: "2026-02-22",
      completionReason: "season-complete",
    }),
  }),
});

const HOTD_SOURCE = "https://press.wbd.com/us/property/house-dragon/synopses";
// Television stops by character and season. Missing seasons do not imply
// a return to a default seat. Visions and mentions are not physical visits.
const HOTD_ROUTES = {
  "addam-of-hull": {
    2: [["driftmark", "S2E2"], ["dragonstone", "S2E7"], ["harrenhal", "S2E8"]],
    3: [["isle-of-faces", "S3E1"], ["gullet", "S3E2"], ["kings-landing", "S3E3"], ["riverlands", "S3E5"], ["vale", "S3E6"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"]],
  },
  "aegon-ii-targaryen": {
    1: [["kingswood", "S1E3"], ["kings-landing", "S1E6"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"]],
    2: [["kings-landing", "S2E1"], ["rooks-rest", "S2E4"], ["kings-landing", "S2E5"]],
    3: [["rooks-rest", "S3E4"], ["harrenhal", "S3E8"]],
  },
  "aegon-targaryen": {
    1: [["kings-landing", "S1E8"]],
    2: [["dragonstone", "S2E3"], ["eyrie", "S2E6"], ["bloody-gate", "S2E7"]],
  },
  "aemma-arryn": {
    1: [["kings-landing", "S1E1"]],
  },
  "aemond-targaryen": {
    1: [["kings-landing", "S1E6"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"], ["storms-end", "S1E10"]],
    2: [["kings-landing", "S2E1"], ["rooks-rest", "S2E4"], ["kings-landing", "S2E5"]],
    3: [["kings-landing", "S3E1"], ["harrenhal", "S3E2"]],
  },
  "alfred-broome": {
    2: [["dragonstone", "S2E2"], ["harrenhal", "S2E8"]],
  },
  "alicent-hightower": {
    1: [["kings-landing", "S1E1"], ["kingswood", "S1E3"], ["kings-landing", "S1E4"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"]],
    2: [["kings-landing", "S2E1"], ["kingswood", "S2E7"], ["kings-landing", "S2E8"], ["dragonstone", "S2E8"]],
    3: [["kings-landing", "S3E1"], ["harrenhal", "S3E7"]],
  },
  "alyn-of-hull": {
    2: [["driftmark", "S2E2"]],
    3: [["gullet", "S3E1"], ["kings-landing", "S3E3"]],
  },
  "alys-rivers": {
    2: [["harrenhal", "S2E3"]],
    3: [["harrenhal", "S3E1"]],
  },
  "alysanne-blackwood": {
    3: [["red-fork", "S3E1"], ["tumbleton", "S3E8"]],
  },
  "amos-bracken": {
    2: [["harrenhal", "S2E7"]],
  },
  "arryk-cargyll": {
    1: [["kings-landing", "S1E9"]],
    2: [["kings-landing", "S2E2"], ["dragonstone", "S2E2"]],
  },
  "baela-targaryen": {
    1: [["pentos", "S1E6"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E3"], ["driftmark", "S2E5"], ["dragonstone", "S2E8"]],
    3: [["dragonstone", "S3E1"], ["gullet", "S3E1"], ["dragonstone", "S3E2"], ["kings-landing", "S3E3"], ["riverlands", "S3E5"], ["vale", "S3E6"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"]],
  },
  "bartimos-celtigar": {
    1: [["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E1", "S2E3"]],
    3: [["dragonstone", "S3E2"]],
  },
  "blood": {
    2: [["kings-landing", "S2E1"]],
  },
  "cheese": {
    2: [["kings-landing", "S2E1"]],
  },
  "corlys-velaryon": {
    1: [["kings-landing", "S1E1"], ["stepstones", "S1E3"], ["driftmark", "S1E7"], ["dragonstone", "S1E10"]],
    2: [["driftmark", "S2E2"], ["dragonstone", "S2E6"], ["driftmark", "S2E7"]],
    3: [["gullet", "S3E1"], ["kings-landing", "S3E3"], ["tumbleton", "S3E8"]],
  },
  "cregan-stark": {
    2: [["wall-crossing", "S2E1"]],
  },
  "criston-cole": {
    1: [["kings-landing", "S1E1"], ["kingswood", "S1E3"], ["storms-end", "S1E4"], ["kings-landing", "S1E4"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"]],
    2: [["kings-landing", "S2E1"], ["rooks-rest", "S2E4"], ["kings-landing", "S2E5"]],
    3: [["harrenhal", "S3E4"]],
  },
  "daemon-targaryen": {
    1: [["kings-landing", "S1E1"], ["dragonstone", "S1E2"], ["stepstones", "S1E3"], ["kings-landing", "S1E4"], ["runestone", "S1E5"], ["kings-landing", "S1E5"], ["pentos", "S1E6"], ["driftmark", "S1E7"], ["dragonstone", "S1E8"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E2"], ["harrenhal", "S2E3"]],
    3: [["red-fork", "S3E1"], ["dragonstone", "S3E2"], ["kings-landing", "S3E2"], ["eyrie", "S3E4"], ["kings-landing", "S3E5"], ["eyrie", "S3E7"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"], ["tumbleton", "S3E8"]],
  },
  "daeron-targaryen": {
    3: [["tumbleton", "S3E4"]],
  },
  "dyana": {
    1: [["kings-landing", "S1E8"]],
    2: [["kings-landing", "S2E3", "S2E5"]],
  },
  "elinda-massey": {
    1: [["kings-landing", "S1E6"], ["dragonstone", "S1E8"]],
    2: [["dragonstone", "S2E2"], ["kings-landing", "S2E5"]],
    3: [["kings-landing", "S3E3"]],
  },
  "erryk-cargyll": {
    1: [["kings-landing", "S1E9"], ["dragonstone", "S1E10"]],
    2: [["gullet", "S2E1"], ["dragonstone", "S2E1"]],
  },
  "gerardys": {
    1: [["dragonstone", "S1E8"]],
    2: [["dragonstone", "S2E1", "S2E2"]],
    3: [["dragonstone", "S3E2"]],
  },
  "gormon-massey": {
    2: [["dragonstone", "S2E1", "S2E3"]],
  },
  "gwayne-hightower": {
    1: [["kings-landing", "S1E1"]],
    2: [["kings-landing", "S2E3"], ["rooks-rest", "S2E4"]],
    3: [["harrenhal", "S3E4"], ["tumbleton", "S3E6"]],
  },
  "harrold-westerling": {
    1: [["kings-landing", "S1E1"]],
  },
  "harwin-strong": {
    1: [["kings-landing", "S1E5"], ["harrenhal", "S1E6"]],
  },
  "helaena-targaryen": {
    1: [["kings-landing", "S1E6"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"]],
    2: [["kings-landing", "S2E2"]],
    3: [["kings-landing", "S3E2"]],
  },
  "hobert-hightower": {
    1: [["kings-landing", "S1E1", "S1E3"], ["kingswood", "S1E3"], ["kings-landing", "S1E5"]],
  },
  "hugh-the-hammer": {
    2: [["kings-landing", "S2E1"], ["dragonstone", "S2E7"]],
    3: [["isle-of-faces", "S3E1"], ["gullet", "S3E2"], ["dragonstone", "S3E2"], ["kings-landing", "S3E2"], ["tumbleton", "S3E6"]],
  },
  "jacaerys-velaryon": {
    1: [["kings-landing", "S1E6"], ["driftmark", "S1E7"], ["dragonstone", "S1E8"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["wall-crossing", "S2E1"], ["dragonstone", "S2E1"], ["the-twins", "S2E5"], ["dragonstone", "S2E8"]],
    3: [["dragonstone", "S3E1"], ["gullet", "S3E1"]],
  },
  "jaehaera-targaryen": {
    2: [["kings-landing", "S2E1"]],
    3: [["kings-landing", "S3E2"]],
  },
  "jaehaerys-targaryen": {
    2: [["kings-landing", "S2E1"]],
  },
  "jason-lannister": {
    1: [["kingswood", "S1E3"], ["kings-landing", "S1E5"]],
    3: [["red-fork", "S3E1"]],
  },
  "jasper-wylde": {
    1: [["kings-landing", "S1E6", "S1E8"]],
    2: [["kings-landing", "S2E5"]],
    3: [["kings-landing", "S3E1"]],
  },
  "jeyne-arryn": {
    2: [["eyrie", "S2E5"], ["bloody-gate", "S2E7"]],
    3: [["vale", "S3E2"], ["eyrie", "S3E4", "S3E6"]],
  },
  "joffrey-velaryon": {
    1: [["kings-landing", "S1E6"], ["dragonstone", "S1E8"]],
    2: [["dragonstone", "S2E1"], ["eyrie", "S2E6"]],
    3: [["kings-landing", "S3E5"]],
  },
  "jon-roxton": {
    3: [["tumbleton", "S3E4", "S3E6"]],
  },
  "kat": {
    2: [["kings-landing", "S2E2"]],
    3: [["tumbleton", "S3E4"]],
  },
  "laena-velaryon": {
    1: [["kings-landing", "S1E1"], ["driftmark", "S1E5"], ["kings-landing", "S1E5"], ["pentos", "S1E6"]],
  },
  "laenor-velaryon": {
    1: [["kings-landing", "S1E1"], ["stepstones", "S1E3"], ["driftmark", "S1E5"], ["kings-landing", "S1E5"], ["dragonstone", "S1E6"], ["driftmark", "S1E7"]],
  },
  "larys-strong": {
    1: [["kings-landing", "S1E5"]],
    2: [["kings-landing", "S2E2"]],
    3: [["rooks-rest", "S3E4"]],
  },
  "lorent-marbrand": {
    1: [["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E1", "S2E2"]],
    3: [["dragonstone", "S3E2"]],
  },
  "lucerys-velaryon": {
    1: [["kings-landing", "S1E6"], ["driftmark", "S1E7"], ["dragonstone", "S1E8"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"], ["storms-end", "S1E10"]],
  },
  "luthor-largent": {
    3: [["kings-landing", "S3E2"]],
  },
  "lyman-beesbury": {
    1: [["kings-landing", "S1E1"]],
  },
  "lyonel-strong": {
    1: [["kings-landing", "S1E1"], ["harrenhal", "S1E6"]],
  },
  "mellos": {
    1: [["kings-landing", "S1E1"]],
  },
  "mysaria": {
    1: [["kings-landing", "S1E1"], ["dragonstone", "S1E2"], ["kings-landing", "S1E4"]],
    2: [["gullet", "S2E1"], ["dragonstone", "S2E1", "S2E2"]],
    3: [["kings-landing", "S3E3"]],
  },
  "ormund-hightower": {
    3: [["tumbleton", "S3E3"]],
  },
  "orwyle": {
    1: [["kings-landing", "S1E6"]],
    2: [["kings-landing", "S2E4"]],
    3: [["kings-landing", "S3E4"]],
  },
  "oscar-tully": {
    2: [["harrenhal", "S2E7"]],
    3: [["red-fork", "S3E1"], ["tumbleton", "S3E8"]],
  },
  "otto-hightower": {
    1: [["kings-landing", "S1E1"], ["dragonstone", "S1E2"], ["kings-landing", "S1E3"], ["kingswood", "S1E3"], ["kings-landing", "S1E4"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["kings-landing", "S2E1"]],
  },
  "rhaena-targaryen": {
    1: [["pentos", "S1E6"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E3"], ["eyrie", "S2E5"], ["bloody-gate", "S2E7"], ["vale", "S2E8"]],
    3: [["vale", "S3E1"], ["gullet", "S3E1"], ["vale", "S3E2"], ["eyrie", "S3E6"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"]],
  },
  "rhaenyra-targaryen": {
    1: [["kings-landing", "S1E1"], ["dragonstone", "S1E2"], ["kings-landing", "S1E3"], ["kingswood", "S1E3"], ["storms-end", "S1E4"], ["kings-landing", "S1E4"], ["driftmark", "S1E5"], ["kings-landing", "S1E5"], ["dragonstone", "S1E6"], ["driftmark", "S1E7"], ["dragonstone", "S1E8"], ["kings-landing", "S1E8"], ["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E1"], ["kings-landing", "S2E3"], ["dragonstone", "S2E4"], ["harrenhal", "S2E8"], ["dragonstone", "S2E8"]],
    3: [["dragonstone", "S3E1"], ["kings-landing", "S3E2"], ["riverlands", "S3E7"], ["kings-landing", "S3E7"]],
  },
  "rhaenys-targaryen": {
    1: [["kings-landing", "S1E1"], ["driftmark", "S1E7"], ["kings-landing", "S1E9"], ["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E1"], ["driftmark", "S2E3"], ["dragonstone", "S2E4"], ["rooks-rest", "S2E4"]],
  },
  "rickard-thorne": {
    2: [["kings-landing", "S2E3", "S2E6"], ["kingswood", "S2E7"], ["kings-landing", "S2E8"], ["dragonstone", "S2E8"]],
    3: [["kings-landing", "S3E1", "S3E2"]],
  },
  "roderick-dustin": {
    3: [["red-fork", "S3E1"], ["tumbleton", "S3E8"]],
  },
  "sharako-lohar": {
    2: [["western-essos", "S2E8"]],
    3: [["gullet", "S3E1"]],
  },
  "simon-staunton": {
    1: [["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E1", "S2E3"]],
  },
  "simon-strong": {
    2: [["harrenhal", "S2E3"]],
    3: [["harrenhal", "S3E2"]],
  },
  "steffon-darklyn": {
    1: [["dragonstone", "S1E10"]],
    2: [["dragonstone", "S2E6"]],
  },
  "sylvi": {
    1: [["kings-landing", "S1E9"]],
    2: [["kings-landing", "S2E2"]],
    3: [["kings-landing", "S3E7"]],
  },
  "talya": {
    1: [["kings-landing", "S1E6"]],
  },
  "torrhen-manderly": {
    3: [["kings-landing", "S3E3"]],
  },
  "tyland-lannister": {
    1: [["kings-landing", "S1E3"]],
    2: [["kings-landing", "S2E1"], ["western-essos", "S2E8"]],
    3: [["gullet", "S3E1"], ["rooks-rest", "S3E5"]],
  },
  "ulf-the-white": {
    2: [["kings-landing", "S2E3"], ["dragonstone", "S2E7"]],
    3: [["isle-of-faces", "S3E1"], ["gullet", "S3E2"], ["dragonstone", "S3E2"], ["kings-landing", "S3E2"], ["tumbleton", "S3E6"]],
  },
  "vaemond-velaryon": {
    1: [["stepstones", "S1E3"], ["kings-landing", "S1E5"], ["driftmark", "S1E7", "S1E8"], ["kings-landing", "S1E8"]],
  },
  "visenya-targaryen": {
    1: [["dragonstone", "S1E10"]],
  },
  "viserys-i-targaryen": {
    1: [["kings-landing", "S1E1"], ["kingswood", "S1E3"], ["kings-landing", "S1E4"], ["driftmark", "S1E5"], ["kings-landing", "S1E5"], ["driftmark", "S1E7"], ["kings-landing", "S1E8"]],
  },
  "viserys-targaryen": {
    1: [["kings-landing", "S1E8"]],
    2: [["dragonstone", "S2E3"], ["eyrie", "S2E6"], ["bloody-gate", "S2E7"]],
  },
  "willem-blackwood": {
    1: [["storms-end", "S1E4"]],
    2: [["harrenhal", "S2E4"]],
  },
};

const HOTD_SEASON_THREE_EPISODES = Object.freeze({
  S3E1: "Salt and Sea, Fire and Blood",
  S3E2: "Queen's Landing",
  S3E3: "Rhaenyra Triumphant",
  S3E4: "Tumbleton (episode)",
  S3E5: "Unbowed and Unbent",
  S3E6: "Faceless Men (episode)",
  S3E7: "The Dragon in Winter",
  S3E8: "The Treasons at Tumbleton",
});

const GOT_CHARACTER_ALIASES = Object.freeze({
  "Brandon Stark": "Bran Stark",
  Drogo: "Khal Drogo",
  "Gendry Baratheon": "Gendry",
  "Night King": "The Night King",
  Pycelle: "Grand Maester Pycelle",
  "Ramsay Bolton": "Ramsay Snow",
  "Talisa Stark": "Talisa Maegyr",
  Varys: "Lord Varys",
});

const KNIGHT_EPISODES = Object.freeze({
  "The Hedge Knight": Object.freeze({ number: 1, tvmaze: 3391836, title: "The Hedge Knight" }),
  "Hard Salt Beef": Object.freeze({ number: 2, tvmaze: 3391838, title: "Hard Salt Beef" }),
  "The Squire": Object.freeze({ number: 3, tvmaze: 3391839, title: "The Squire" }),
  Seven: Object.freeze({ number: 4, tvmaze: 3391840, title: "Seven" }),
  "In the Name of the Mother": Object.freeze({ number: 5, tvmaze: 3391841, title: "In the Name of the Mother" }),
  "The Morrow": Object.freeze({ number: 6, tvmaze: 3391842, title: "The Morrow" }),
});

const COMBINED_PLACE_IDS = Object.freeze({
  "The Crownlands|Blackwater Bay": "blackwater-bay",
  "The Crownlands|Blackwater Rush": "blackwater-rush",
  "The Crownlands|Castle Stokeworth": "castle-stokeworth",
  "The Crownlands|Dragonstone": "dragonstone",
  "The Crownlands|King's Landing": "kings-landing",
  "The Crownlands|Outside King's Landing": "outside-kings-landing",
  "The Crownlands|The Kingswood": "kingswood",
  "The Dothraki Sea|Dothraki Camp": "dothraki-sea-camp",
  "The Dothraki Sea|Lhazareen Village": "lhazar",
  "The Iron Islands|Lordsport": "pyke",
  "The Iron Islands|Pyke": "pyke",
  "The North|Bear Island": "bear-island",
  "The North|Deepwood Motte": "deepwood-motte",
  "The North|Last Hearth": "last-hearth",
  "The North|Moat Cailin": "moat-cailin",
  "The North|North to the Wall": "north-road",
  "The North|Outside Winterfell": "outside-winterfell",
  "The North|Stannis Baratheon's Camp": "outside-winterfell",
  "The North|The Dreadfort": "the-dreadfort",
  "The North|The Gift": "the-gift",
  "The North|The Kingsroad South to King's Landing": "north-road",
  "The North|The Neck": "the-neck",
  "The North|The Wolfswood": "wolfswood",
  "The North|Winter Town": "winter-town",
  "The North|Winterfell": "winterfell",
  "The Reach|Highgarden": "highgarden",
  "The Reach|Horn Hill": "horn-hill",
  "The Reach|Oldtown": "oldtown",
  "The Reach|To Horn Hill": "horn-hill",
  "The Riverlands|Away from the Twins": "the-twins",
  "The Riverlands|Camp of the North": "riverlands",
  "The Riverlands|Crossroads Inn": "crossroads-inn",
  "The Riverlands|East to King's Landing": "kingsroad",
  "The Riverlands|Harrenhal": "harrenhal",
  "The Riverlands|Hollow Hill": "hollow-hill",
  "The Riverlands|Lannister Camp": "lannister-camp",
  "The Riverlands|North to the Red Fork": "red-fork",
  "The Riverlands|Outside Harrenhal": "harrenhal",
  "The Riverlands|Red Fork": "red-fork",
  "The Riverlands|Riverrun": "riverrun",
  "The Riverlands|South to King's Landing": "kingsroad",
  "The Riverlands|The Kingsroad": "kingsroad",
  "The Riverlands|The Twins": "the-twins",
  "The Riverlands|To Harrenhal": "harrenhal",
  "The Riverlands|To Riverrun": "riverrun",
  "The Riverlands|To The Eyrie": "vale-road",
  "The Riverlands|To The Twins": "the-twins",
  "The Stormlands|Storm's End": "storms-end",
  "The Stormlands|Tarth": "tarth",
  "The Vale|Coast of the Vale": "vale-road",
  "The Vale|Eastern Road": "vale-road",
  "The Vale|Inn": "vale-road",
  "The Vale|Outside the Inn": "vale-road",
  "The Vale|Runestone": "runestone",
  "The Vale|The Eyrie": "eyrie",
  "The Vale|To The Eyrie": "vale-road",
  "The Vale|To The Vale": "vale-road",
  "The Vale|To the Westerlands": "westerlands-road",
  "The Wall|Castle Black": "castle-black",
  "The Wall|Eastwatch": "eastwatch",
  "The Wall|Mole's Town": "moles-town",
  "The Wall|Nightfort": "nightfort",
  "The Wall|Outside Castle Black": "outside-castle-black",
  "The Wall|The Gift": "the-gift",
  "The Wall|Top of the Wall": "castle-black",
  "The Westerlands|Camp of the North": "oxcross",
  "The Westerlands|Casterly Rock": "casterly-rock",
  "The Westerlands|Lannister Camp": "lannister-camp",
  "The Westerlands|Oxcross": "oxcross",
  "The Westerlands|To King's Landing": "westerlands-road",
  "North of the Wall|Cave Outside Wildling Camp": "wildling-camp",
  "North of the Wall|Craster's Keep": "crasters-keep",
  "North of the Wall|Destroyed Cabin": "haunted-forest",
  "North of the Wall|Fist of the First Men": "the-fist",
  "North of the Wall|Frostfang Mountains": "the-frostfangs",
  "North of the Wall|Hardhome": "hardhome",
  "North of the Wall|Near Nightfort": "nightfort",
  "North of the Wall|Nightswatch March South": "beyond-the-wall",
  "North of the Wall|Outside the Three-Eyed Raven": "three-eyed-raven-cave",
  "North of the Wall|South to the Wall": "beyond-the-wall",
  "North of the Wall|The Haunted Forest": "haunted-forest",
  "North of the Wall|The Lands of Always Winter": "lands-of-always-winter",
  "North of the Wall|The Three-Eyed Raven": "three-eyed-raven-cave",
  "North of the Wall|The Wall": "beyond-the-wall",
  "North of the Wall|Wildling Camp": "wildling-camp",
  "North of the Wall|Wildlings March South": "wildling-camp",
  "Dorne|The Water Gardens": "water-gardens",
  "Dorne|Tower of Joy": "tower-of-joy",
});

const LOCATION_PLACE_IDS = Object.freeze({
  Astapor: "astapor",
  Braavos: "braavos",
  Dorne: "dorne",
  Meereen: "meereen",
  "North of the Wall": "beyond-the-wall",
  Pentos: "pentos",
  Qarth: "qarth",
  "The Dothraki Sea": "dothraki-sea",
  "The Narrow Sea": "narrow-sea",
  "The North": "winterfell",
  "The Red Waste": "red-waste",
  "The Riverlands": "riverlands",
  "The Shivering Sea": "shivering-sea",
  "The Stormlands": "stormlands",
  "The Summer Sea": "summer-sea",
  "The Sunset Sea": "sunset-sea",
  "The Vale": "vale",
  "The Wall": "castle-black",
  "The Westerlands": "westerlands-road",
  "Vaes Dothrak": "vaes-dothrak",
  Valyria: "valyria",
  Volantis: "volantis",
  Yunkai: "yunkai",
});

function toCharacterSlug(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function episodeCode(season, episode) {
  return `S${season}E${episode}`;
}

function titleSlug(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function gotEpisodeSource(episode) {
  const code = episodeCode(episode.seasonNum, episode.episodeNum);
  return {
    title: `Game of Thrones ${code}: “${episode.episodeTitle}” — HBO`,
    url: `https://www.hbo.com/game-of-thrones/season-${episode.seasonNum}/${episode.episodeNum}-${titleSlug(episode.episodeTitle)}`,
  };
}

function scenePlaceId(scene) {
  const combined = `${scene.location}|${scene.subLocation ?? ""}`;
  const exact = COMBINED_PLACE_IDS[combined];
  if (exact) return exact;

  const broadRiverlands = new Set(["Battlefield", "Forest", "Village"]);
  if (scene.location === "The Riverlands" && broadRiverlands.has(scene.subLocation)) {
    return "riverlands";
  }
  if (scene.location === "The Stormlands" && scene.subLocation === "The Woods") {
    return "stormlands";
  }

  const placeId = LOCATION_PLACE_IDS[scene.location];
  if (!placeId) {
    throw new Error(`Unmapped scene location: ${combined}`);
  }
  return placeId;
}

function sceneNote(scene) {
  const location = scene.subLocation
    ? `${scene.location} — ${scene.subLocation}`
    : scene.location;
  return `${location}; scene begins ${scene.sceneStart}.`;
}

function secondarySceneEvidence(episode) {
  return {
    title: `Scene-level location index for ${episodeCode(episode.seasonNum, episode.episodeNum)}`,
    url: GOT_SCENE_EVIDENCE,
  };
}

// These episodes show a body or a disguise. Preserve the timeline without
// describing a dead character as traveling or returning to life.
const SPECIAL_EVENTS = {
  "game-of-thrones/tywin-lannister/S5E1": { depiction: "memorial", note: "Tywin’s funeral" },
  "game-of-thrones/myrcella-baratheon/S6E2": { depiction: "memorial", note: "Return for burial" },
  "game-of-thrones/walder-frey/S7E1": { depiction: "context", note: "Arya in disguise" },
};

function candidateDecision(character, season, stop) {
  const appearance = stop.appearances[0];
  const event = SPECIAL_EVENTS[character.key + "/" + appearance.episode];
  const rawLabel = appearance.scene.split("; scene begins")[0];
  const broadLocation = /^(The North|The Wall|The Riverlands|The Stormlands|The Vale|Dorne)(?:;|$)/.test(rawLabel);
  const transitLabel = /\b(?:to|coast of|the kingsroad|march south|road|camp|outside)\b/i.test(rawLabel);
  const manualKey = `${character.key}|${season}|${stop.placeId}`;
  const manuallyAccepted = MANUAL_ACCEPTED_CANDIDATES.has(manualKey)
    || (stop.placeId === "green-fork" && ["S1E9", "S1E10"].includes(appearance.episode))
    || (stop.placeId === "kingsroad" && ["S2E1", "S2E2", "S2E3"].includes(appearance.episode))
    || (stop.placeId === "the-gift" && ["S3E7", "S3E9", "S3E10"].includes(appearance.episode))
    || (["vale-road", "saltpans"].includes(stop.placeId) && appearance.episode === "S4E10")
    || (stop.placeId === "wildling-camp" && appearance.episode === "S4E10")
    || (stop.placeId === "riverlands" && rawLabel.endsWith(" — Forest") && appearance.episode === "S6E8")
    || (stop.placeId === "southern-narrow-sea" && appearance.episode === "S7E2")
    || (stop.placeId === "haunted-forest" && rawLabel.endsWith(" — The Haunted Forest")
      && ["S7E6", "S8E6"].includes(appearance.episode))
    || (stop.placeId === "summer-sea" && appearance.episode === "S6E10")
    || (stop.placeId === "narrow-sea" && appearance.episode === "S7E7")
    || (stop.placeId === "kings-landing" && ["S7E7", "S8E6"].includes(appearance.episode)
      && rawLabel.endsWith(" — Outside King's Landing"));
  const accepted = manuallyAccepted || (
    ACCEPTED_PLACE_IDS.has(stop.placeId)
    && !BROAD_OR_TRANSIT_PLACE_IDS.has(stop.placeId)
    && !broadLocation
    && !transitLabel
  );

  return {
    character: character.name,
    characterKey: character.key,
    season,
    episode: appearance.episode,
    rawLabel,
    normalizedPlace: stop.placeId,
    depiction: event?.depiction ?? "depicted",
    evidenceType: event?.note ?? "scene-level depiction",
    sources: [appearance.source, appearance.evidence].filter(Boolean),
    reviewStatus: accepted ? "accepted" : "rejected",
    reason: accepted
      ? (manuallyAccepted ? "Plot-critical local departure/return reviewed as meaningful." : "Explicit meaningful destination with reviewed map anchor.")
      : broadLocation
        ? "Broad regional label cannot authorize a specific destination."
        : transitLabel || BROAD_OR_TRANSIT_PLACE_IDS.has(stop.placeId)
          ? "Transit, camp, road, sea, nearby, or incidental label is not a story destination."
          : "Location is not approved for runtime publication.",
    reviewer: REVIEWER,
    auditDate: AUDIT_DATE,
  };
}

function acceptedStop(stop, decision) {
  return {
    ...stop,
    depiction: decision.depiction,
    reviewStatus: decision.reviewStatus,
    evidenceType: decision.evidenceType,
    reviewer: decision.reviewer,
    auditDate: decision.auditDate,
  };
}

function collapseConsecutiveStops(stops) {
  return stops.reduce((collapsed, stop) => {
    const previous = collapsed.at(-1);
    if (previous?.placeId === stop.placeId) {
      previous.appearances.push(...stop.appearances);
      return collapsed;
    }
    collapsed.push({ ...stop, appearances: [...stop.appearances] });
    return collapsed;
  }, []);
}

function buildGotJourney(character, episodes) {
  const sceneName = GOT_CHARACTER_ALIASES[character.name] ?? character.name;
  const seasons = new Map();

  for (const episode of episodes) {
    for (const scene of episode.scenes) {
      if (!scene.characters.some((candidate) => candidate.name === sceneName)) continue;
      // Memories, visions and remote perspectives do not move a character.
      if (scene.flashback || scene.greensight || scene.warg) continue;
      // Drogon is carrying Daenerys's body after her death in the throne room.
      if (sceneName === "Daenerys Targaryen" && episode.seasonNum === 8
        && episode.episodeNum === 6 && scene.subLocation === "Blackwater Bay") continue;

      // The source groups the gate and the castle, and labels the Dragonpit
      // outside the capital. Resolve only these specific on-screen visits.
      const code = episodeCode(episode.seasonNum, episode.episodeNum);
      let placeId = scenePlaceId(scene);
      if (["S1E9", "S1E10"].includes(code) && scene.location === "The Riverlands"
        && ["Lannister Camp", "Battlefield"].includes(scene.subLocation)) placeId = "green-fork";
      // The parley and Stannis's arrival are at the camp. Jon returns to
      // the forest later for Ygritte's burial, a separate scene.
      if (code === "S4E10" && scene.location === "North of the Wall"
        && (scene.subLocation === "The Wall" || scene.subLocation === "The Haunted Forest")
        && scene.characters.some(c => c.name === "Mance Rayder" || c.name === "Stannis Baratheon")) {
        placeId = "wildling-camp";
      }
      if (code === "S7E1" && scene.location === "North of the Wall" && scene.subLocation === "The Wall") {
        placeId = "castle-black";
      }
      if (code === "S7E2" && placeId === "narrow-sea") placeId = "southern-narrow-sea";
      if (code === "S4E10" && sceneName === "Arya Stark" && scene.subLocation === "Coast of the Vale") {
        placeId = "saltpans"; // The shooting script names the harbor in the closing scene.
      }
      if (code === "S4E8" && placeId === "eyrie" && ["Arya Stark", "Sandor Clegane"].includes(sceneName)) {
        placeId = "bloody-gate";
      }
      if (["S7E7", "S8E6"].includes(code) && placeId === "outside-kings-landing") {
        placeId = "kings-landing";
      }
      if (code === "S3E6" && scene.subLocation === "Top of the Wall") placeId = "wall-crossing";
      if (code === "S5E4" && placeId === "tarth") placeId = "off-tarth";
      if (code === "S1E9" && placeId === "riverrun") placeId = "whispering-wood";
      if (code === "S8E1" && sceneName === "Jaime Lannister" && placeId === "winter-town") {
        placeId = "winterfell"; // The hood comes off in Winterfell’s courtyard.
      }
      if (["S2E3", "S2E4", "S2E5"].includes(code) && placeId === "storms-end") placeId = "renlys-camp";
      const seasonStops = seasons.get(episode.seasonNum) ?? [];
      const previous = seasonStops.at(-1);
      const appearance = {
        episode: episodeCode(episode.seasonNum, episode.episodeNum),
        scene: sceneNote(scene),
        source: gotEpisodeSource(episode),
        evidence: secondarySceneEvidence(episode),
      };

      // Decisions depend on the episode and label. Collapse visits only
      // after review so a rejected approach cannot hide the next arrival.
      if (previous?.placeId === placeId
        && previous.appearances[0].episode === code
        && previous.appearances[0].scene.split(";")[0] === appearance.scene.split(";")[0]) continue;
      seasonStops.push({ placeId, appearances: [appearance] });
      seasons.set(episode.seasonNum, seasonStops);
    }
  }

  if (!seasons.size) {
    throw new Error(`No scene route was found for ${character.name} (${sceneName})`);
  }

  const decisions = [];
  const auditedSeasons = [...seasons.entries()].flatMap(([season, stops]) => {
    const reviewedStops = stops.flatMap((stop) => {
      const decision = candidateDecision(character, season, stop);
      decisions.push(decision);
      return decision.reviewStatus === "accepted" ? [acceptedStop(stop, decision)] : [];
    });
    const collapsedStops = collapseConsecutiveStops(reviewedStops);
    if (!collapsedStops.length) return [];
    return [{ season, title: `Season ${season}`, summary: "", stops: collapsedStops }];
  });

  if (!auditedSeasons.length) {
    return { journey: null, decisions };
  }

  return { journey: {
    seriesSlug: character.seriesSlug,
    seriesName: character.seriesName,
    characterSlug: character.characterSlug,
    characterName: character.name,
    totalSeasons: character.totalSeasons,
    coverage: character.journeyCoverage,
    seasons: auditedSeasons,
  }, decisions };
}

// One tournament location, not a made-up journey between tents. Each group
// has a depicted scene and a matching episode credit. Arlan's flashbacks
// do not put him at the tourney.
const ASHFORD_SCENES = [
  [1, "Dunk enters the tourney grounds", ["ser-duncan-the-tall", "plummer"]],
  [1, "Practice bout at Ashford", ["ser-steffon-fossoway", "ser-raymun-fossoway"]],
  [1, "Dunk looks for a sponsor in the camp", ["ser-manfred-dondarrion", "beony", "rowan-fossoway"]],
  [1, "The feast and puppet show at the tourney", ["ser-lyonel-baratheon", "tanselle"]],
  [2, "The royal party arrives at Ashford", ["prince-baelor-targaryen", "prince-maekar-targaryen",
    "prince-aerion-targaryen", "lord-ashford", "gwin-ashford", "ser-roland-crakehall", "ser-donnel-of-duskendale"]],
  [2, "Dunk and Egg seek equipment at the tourney", ["prince-aegon-targaryen", "steely-pate"]],
  [2, "The jousting lists at Ashford", ["prince-valarr-targaryen", "lord-medgar-tully", "leo-tyrell"]],
  [5, "The trial of seven at Ashford", ["prince-daeron-targaryen", "ser-humfrey-hardyng",
    "ser-humfrey-beesbury", "ser-robyn-rhysling"]],
];

function knightEpisodeSource(episode) {
  return {
    title: `A Knight of the Seven Kingdoms S1E${episode.number}: “${episode.title}” — HBO`,
    url: KNIGHT_SYNOPSIS_SOURCE,
  };
}

// A stationary entry can document an association without claiming a visit.
// The caption is shown both in the season and in the completed overview.
const SINGLE_SITES = {
  "house-of-the-dragon/benjicot-blackwood": {
    placeId: "raventree-hall", episode: "S2E4", depiction: "context", caption: "House seat only",
    scene: "Willem represents his nephew Benjicot. The marker identifies House Blackwood’s seat, not an appearance by Benjicot.",
    source: "https://reactormag.com/televsion-review-house-of-the-dragon-season-2-episode-4/",
    evidence: "https://www.westeros.org/BoD/Houses/Entry/House_blackwood",
  },
  "house-of-the-dragon/grover-tully": {
    placeId: "riverrun", episode: "S2E6", depiction: "context", caption: "Reported offscreen",
    scene: "News of Lord Grover’s death reaches Harrenhal. Riverrun marks his seat, not a journey to Harrenhal.",
    source: "https://www.sky.com/watch/house-of-the-dragon/season-2-episode-6",
    evidence: "https://www.washingtonpost.com/entertainment/tv/2024/07/22/house-dragon-recap-season-two-episode-six/",
  },
  "house-of-the-dragon/craghas-drahar": {
    placeId: "stepstones", episode: "S1E3", depiction: "depicted", caption: "Siege of Bloodstone",
    scene: "Daemon confronts the Crabfeeder on Bloodstone. The map shows the Stepstones island group.",
    source: "https://www.sky.com/watch/house-of-the-dragon/season-1-episode-3",
    evidence: "https://www.radiotimes.com/tv/fantasy/house-dragon-episode-3-recap/",
  },
  "a-knight-of-the-seven-kingdoms/ser-arlan-of-pennytree": {
    placeId: "road-to-ashford", episode: "S1E1", depiction: "memorial", caption: "Burial area",
    scene: "Dunk buries his mentor on a hillside before reaching Ashford. The exact site is unknown.",
    source: "https://www.sky.com/watch/a-knight-of-the-seven-kingdoms/season-1-episode-1",
    evidence: "https://winteriscoming.net/a-knight-of-the-seven-kingdoms-season-1-episode-1-recap-review-the-hedge-knight",
  },
};

function singleSiteJourney(character, site) {
  const { seriesSlug, seriesName, characterSlug, name, totalSeasons, journeyCoverage } = character;
  const { placeId, episode, depiction, caption, scene, source, evidence } = site;
  return {
    seriesSlug, seriesName, characterSlug, characterName: name, totalSeasons, coverage: journeyCoverage,
    seasons: [{
      season: Number(episode.match(/^S(\d+)E/)[1]),
      stops: [{
        placeId, depiction, evidenceType: caption, reviewStatus: "accepted",
        auditDate: AUDIT_DATE, reviewer: REVIEWER,
        appearances: [{
          episode, scene,
          source: { title: `${seriesName} ${episode} episode recap`, url: source },
          evidence: { title: `${name} • ${caption}`, url: evidence },
        }],
      }],
    }],
  };
}

function buildKnightJourney(character) {
  const match = ASHFORD_SCENES.find(([, , participants]) => participants.includes(character.characterSlug));
  if (!match) return null;
  const [number, scene] = match;
  const episode = Object.values(KNIGHT_EPISODES).find(item => item.number === number);
  const stops = [{
    placeId: "ashford-meadow",
    depiction: "depicted",
    reviewStatus: "accepted",
    evidenceType: "tournament scene and episode credit",
    reviewer: REVIEWER,
    auditDate: AUDIT_DATE,
    appearances: [{
      episode: `S1E${number}`,
      scene,
      source: knightEpisodeSource(episode),
      evidence: {
        title: `${character.name} — episode cast`,
        url: `https://www.tvmaze.com/episodes/${episode.tvmaze}/a-knight-of-the-seven-kingdoms-1x0${number}-${titleSlug(episode.title)}`,
      },
    }],
  }];

  return {
    seriesSlug: character.seriesSlug,
    seriesName: character.seriesName,
    characterSlug: character.characterSlug,
    characterName: character.name,
    totalSeasons: character.totalSeasons,
    coverage: character.journeyCoverage,
    seasons: [{
      season: 1,
      title: "Season 1 at Ashford",
      summary: "",
      stops,
    }],
  };
}

function hotdAppearance(character, placeId, code) {
  const [, season, episode] = code.match(/^S(\d+)E(\d+)$/) ?? [];
  if (!season || !episode) throw new Error(`Invalid HOTD episode code ${code}`);
  return {
    placeId,
    depiction: "depicted",
    reviewStatus: "accepted",
    evidenceType: "television episode and character record",
    reviewer: REVIEWER,
    auditDate: AUDIT_DATE,
    appearances: [{
      episode: code,
      scene: `${character.name} — ${code}, ${placeId.replaceAll("-", " ")}.`,
      source: {
        title: `House of the Dragon ${code} — HBO/WBD synopsis`,
        url: HOTD_SOURCE,
      },
      evidence: HOTD_SEASON_THREE_EPISODES[code]
        ? {
            title: `House of the Dragon ${code}: “${HOTD_SEASON_THREE_EPISODES[code].replace(" (episode)", "")}" — televised episode record`,
            url: `https://gameofthrones.fandom.com/wiki/${encodeURIComponent(HOTD_SEASON_THREE_EPISODES[code].replaceAll(" ", "_"))}`,
          }
        : {
            title: `${character.name} — television character record`,
            url: character.wikiSource?.url ?? "https://gameofthrones.fandom.com/wiki/House_of_the_Dragon",
          },
    }],
  };
}

// Each visit owns its later sightings. Separate locations can share an episode.
function buildHotdJourney(character) {
  const routes = HOTD_ROUTES[character.characterSlug];
  if (!routes) return null;

  return {
    seriesSlug: character.seriesSlug,
    seriesName: character.seriesName,
    characterSlug: character.characterSlug,
    characterName: character.name,
    totalSeasons: character.totalSeasons,
    coverage: character.journeyCoverage,
    seasons: Object.entries(routes)
      .sort(([left], [right]) => Number(left) - Number(right))
      .map(([season, route]) => ({
        season: Number(season),
        stops: route.map(([placeId, code, ...extras]) => {
          const stop = hotdAppearance(character, placeId, code);
          for (const extra of extras) {
            stop.appearances.push(...hotdAppearance(character, placeId, extra).appearances);
          }
          return stop;
        }),
      })),
  };
}

// Review keys include show, character, episode and site. A change to any
// one of these must not silently move the evidence to another scene.
function applySceneReviews(journeys) {
  const remaining = new Map(Object.entries(sceneReviews));
  for (const journey of journeys) {
    const key = journey.seriesSlug + "/" + journey.characterSlug;
    for (const season of journey.seasons) {
      for (const stop of season.stops) {
        for (const appearance of stop.appearances) {
          const id = [key, appearance.episode, stop.placeId].join("/");
          const review = remaining.get(id);
          if (!review) continue;
          if (new URL(review.source).hostname === new URL(review.evidence).hostname) {
            throw new Error("Duplicate evidence origin for " + id);
          }
          const time = appearance.scene.match(/; scene begins .+$/)?.[0] ?? "";
          appearance.scene = time ? review.note.replace(/\.$/, "") + time : review.note;
          appearance.source = { title: journey.seriesName + " " + appearance.episode + " • " + review.sourceTitle, url: review.source };
          appearance.evidence = { title: review.evidenceTitle, url: review.evidence };
          if (review.caption) {
            stop.depiction = "memorial";
            stop.evidenceType = review.caption;
          } else if (stop.appearances[0] === appearance) {
            stop.evidenceType = review.basis;
          }
          remaining.delete(id);
        }
      }
    }
  }
  if (remaining.size) throw new Error("Unmatched episode evidence: " + [...remaining.keys()].join(", "));
}

function moduleSource(config) {
  return `import { createJourney } from "../../builders.js";\n\nexport default createJourney(${JSON.stringify(config, null, 2)});\n`;
}

function catalogSource(entries) {
  return `const entries = ${JSON.stringify(entries, null, 2)};\n\nexport const JOURNEY_CATALOG = Object.freeze(Object.fromEntries(\n  entries.map((entry) => [entry.key, Object.freeze({\n    ...entry,\n    journeyCoverage: Object.freeze(entry.journeyCoverage),\n  })]),\n));\n\nexport const JOURNEY_CATALOG_KEYS = Object.freeze(Object.keys(JOURNEY_CATALOG));\n\nexport function getJourneyCatalogEntry(seriesSlug, characterSlug) {\n  return JOURNEY_CATALOG[\`\${seriesSlug}/\${characterSlug}\`] ?? null;\n}\n`;
}

function buildBacklog(hotdCharacters) {
  const roster = hotdCharacters.map((character) => {
    const dragons = character.dragons.length ? character.dragons.join(", ") : "—";
    return `| \`${character.key}\` | ${character.name} | Ledger-only through S3E8 | ${dragons} |`;
  }).join("\n");
  const details = hotdCharacters.map((character) => {
    const dragons = character.dragons.length ? character.dragons.join(", ") : "None recorded";
    return `## ${character.name}\n\n- Stable key: \`${character.key}\`\n- Classification: \`ledger-only\`\n- Audited television cutoff: S3E8, aired 2026-08-09\n- Candidate rider associations: ${dragons}\n- Reason: no defensible accepted map stop was established by the Season 3 cutoff.\n\n### Verified Stops\n\n| Order | Episode | Place ID | Coordinates | Scene Evidence | Source |\n|---:|---|---|---|---|---|\n| — | — | — | — | No accepted stop through S3E8 | — |\n\n### Route Segments\n\n| From | To | Kind | Travel | Dragon | Episode Evidence |\n|---|---|---|---|---|---|\n| — | — | — | — | — | No trip is inferred from a rider association |\n`;
  }).join("\n");

  return `# House of the Dragon Season 3 Journey Backlog\n\nUpdated ${AUDIT_DATE}. This local, ignored research ledger contains the HOTD catalogue characters that could not be published under the fail-closed television audit through the final project cutoff, S3E8.\n\n## Source Policy\n\nUse aired television scenes first, then HBO/WBD synopses, character descriptions, the official known-world map, and the official dragon index. Wiki of Westeros/AWOIAF may only cross-check screen evidence. Never use book outcomes to predict a route. A dragon bond never proves a specific flight.\n\n## Deferred Roster\n\n| Stable Key | Character | State | Candidate Dragon Association |\n|---|---|---|---|\n${roster}\n\n${details}`;
}

function escapeCell(value) {
  return String(value ?? "—").replaceAll("|", "\\|").replaceAll("\n", " ");
}

function buildAuditLedger({ characters, decisions, placeAnchors, publishedKeys, journeyConfigs }) {
  const runtimePlaces = new Set(journeyConfigs.flatMap(journey =>
    journey.seasons.flatMap(season => season.stops.map(stop => stop.placeId)),
  ));
  const published = new Set(publishedKeys);
  const accepted = decisions.filter((item) => item.reviewStatus === "accepted");
  const rejected = decisions.filter((item) => item.reviewStatus === "rejected");
  const inferred = accepted.filter((item) => item.depiction === "officially_inferred");
  const deferred = characters.filter((character) => !published.has(character.key));
  const hotd = characters.filter((character) => character.seriesSlug === "house-of-the-dragon");
  const hotdLedgerOnly = hotd.filter((character) => !published.has(character.key));
  const downgradedKnight = deferred.filter((character) => character.seriesSlug === "a-knight-of-the-seven-kingdoms");
  const unresolvedCities = MAJOR_CITY_AUDIT.filter((item) => item[2] === "unresolved");
  const candidateRows = decisions.map((item) => `| ${escapeCell(item.characterKey)} | ${item.season} | ${escapeCell(item.episode)} | ${escapeCell(item.rawLabel)} | ${escapeCell(item.normalizedPlace)} | ${item.depiction} | ${item.reviewStatus} | ${escapeCell(item.reason)} | ${item.sources.map((source) => `[${escapeCell(source.title)}](${source.url})`).join("; ")} |`).join("\n");
  const characterRows = characters.map((character) => {
    const status = published.has(character.key) ? "audited-runtime" : "ledger-only";
    const reason = published.has(character.key)
      ? "Has at least one accepted audited stop"
      : character.seriesSlug === "house-of-the-dragon"
        ? "No defensible accepted stop through S3E8"
        : "No defensible published route under the fail-closed policy";
    return `| ${escapeCell(character.key)} | ${escapeCell(character.name)} | ${escapeCell(character.journeyCoverage.throughEpisode)} | ${status} | ${reason} |`;
  }).join("\n");
  const cityRows = MAJOR_CITY_AUDIT.map(([name, placeId, status, reason]) => `| ${name} | ${placeId} | ${status} | ${reason} |`).join("\n");
  const coordinateRows = placeAnchors.map((place) => {
    const acceptedCoordinate = runtimePlaces.has(place.id);
    const status = acceptedCoordinate ? "accepted" : "unresolved";
    const normalized = acceptedCoordinate
      ? `${(place.x / 1484).toFixed(6)}, ${(place.y / 1060).toFixed(6)}`
      : "—";
    const reason = acceptedCoordinate
      ? "Reviewed overlay anchor retained for an accepted meaningful destination"
      : "Unused in the current routes";
    return `| ${place.id} | ${escapeCell(place.name)} | ${status} | ${acceptedCoordinate ? `${place.x}, ${place.y}` : "—"} | ${normalized} | ${reason} |`;
  }).join("\n");
  const downgradedGot = deferred.filter((character) => character.seriesSlug === "game-of-thrones");

  return `# Character Journey Audit\n\nAudit date: ${AUDIT_DATE}  \nReviewer: ${REVIEWER}  \nMap coordinate space: immutable 1484 x 1060 background\n\nThis is the publication ledger. Raw scene labels are candidates only. A rejected or unresolved record cannot reach runtime. Community scene indexes identify scene candidates; HBO/WBD episode material is the primary episode source. An accepted inferred endpoint never claims an exact road, sea lane, or intermediate stop.\n\n## Frozen Coverage\n\n- Game of Thrones: all 73 episodes, 100 catalogue characters, through S8E6.\n- A Knight of the Seven Kingdoms: 26 catalogue characters, through S1E6.\n- House of the Dragon: all 26 Season 1-3 episodes, 77 catalogue characters, through the final project cutoff S3E8.\n\n## Totals\n\n| Measure | Total |\n|---|---:|\n| Catalogue characters | ${characters.length} |\n| Audited runtime characters | ${published.size} |\n| Ledger-only characters | ${deferred.length} |\n| Accepted candidate records | ${accepted.length} |\n| Officially inferred records | ${inferred.length} |\n| Rejected candidate records | ${rejected.length} |\n| Unresolved major-city coordinates | ${unresolvedCities.length} |\n| Deferred outside House of the Dragon | ${downgradedKnight.length + downgradedGot.length} |\n| House of the Dragon ledger-only characters | ${hotdLedgerOnly.length} |\n\n## Character Review Status\n\n| Stable key | Character | Episode cutoff | Status | Reason |\n|---|---|---|---|---|\n${characterRows}\n\n## Major-City Coordinate Audit\n\nThe journey shows only stops and the carried origin of the selected path. Unresolved rows deliberately have no coordinate. Printed seats use their original symbols. Other locations use approximate geographical anchors. Normalized positions are stored with each runtime city record.\n\n| City | Place ID | Status | Reason |\n|---|---|---|---|\n${cityRows}\n\n## All Existing Coordinate Decisions\n\nEvery one of the ${placeAnchors.length} existing overlays is listed below. Accepted rows use the immutable 1484 x 1060 artwork as the source map, reviewer \`${REVIEWER}\`, and audit date ${AUDIT_DATE}. Unresolved rows deliberately expose no normalized runtime coordinate.\n\n| Place ID | Label | Status | Pixel position | Normalized position | Reason |\n|---|---|---|---|---|---|\n${coordinateRows}\n\n## Game of Thrones Candidate Decisions\n\n| Character key | Season | Episode | Raw scene label | Normalized place | Depiction | Decision | Reason | Sources |\n|---|---:|---|---|---|---|---|---|---|\n${candidateRows}\n\n## A Knight of the Seven Kingdoms Review\n\nAshford participants share a single tournament stop. The episode credits identify the cast and do not establish where each person traveled. Ser Arlan has a separate memorial marker on the road to Ashford. No roads between tents are inferred.\n\n## House of the Dragon Deferred Roster\n\nAll ${hotd.length} characters are accounted for through the final project cutoff S3E8 as audited runtime data or ledger-only records. Raventree Hall and Riverrun identify the seats of Benjicot and Grover. Neither is treated as a confirmed visit. No rider association is treated as evidence of a dragon flight, and no book-only outcome is treated as television canon. The character review table above is the master per-character ledger; \`CHARACTER_JOURNEY_MAPPINGS.md\` remains the detailed research template.\n`;
}

async function loadPlaceAnchors() {
  const source = await readFile(placesPath, "utf8");
  const placeBlock = source.split("export const PLACES = Object.freeze({")[1]?.split("\n});")[0] ?? "";
  const pattern = /^\s+(?:"([^"]+)"|([a-z][a-z0-9-]*)): Object\.freeze\(\{ name: "([^"]+)", x: (\d+), y: (\d+) \}\),$/gm;
  const places = [...placeBlock.matchAll(pattern)].map((match) => ({
    id: match[1] ?? match[2],
    name: match[3],
    x: Number(match[4]),
    y: Number(match[5]),
  }));
  if (!places.length) throw new Error("No place anchors found");
  return places;
}

async function loadSceneDataset() {
  const sourceArgument = process.argv.find((argument) => argument.startsWith("--got-source="));
  if (sourceArgument) {
    return JSON.parse(await readFile(sourceArgument.slice("--got-source=".length), "utf8"));
  }

  const response = await fetch(GOT_SCENE_SOURCE, {
    headers: { "user-agent": "ASOIAF-journey-builder/1.0" },
  });
  if (!response.ok) throw new Error(`GoT scene source returned ${response.status}`);
  return response.json();
}

function loadCharacters() {
  const database = new Database(databasePath, { readonly: true, fileMustExist: true });
  const rows = database.prepare(`
    SELECT r.id, r.record_json, d.path AS document_path
    FROM records AS r
    JOIN json_documents AS d ON d.id = r.document_id
    WHERE d.path IN (
      'gameofthrone.json',
      'houseofthedragon.json',
      'knightofthesevenkingdoms.json'
    )
    ORDER BY r.id
  `).all();
  database.close();

  return rows.map((row) => {
    const raw = JSON.parse(row.record_json);
    const series = SERIES[row.document_path];
    const name = raw.fullName ?? raw.name;
    const characterSlug = toCharacterSlug(name);
    const sources = Array.isArray(raw.sources) ? raw.sources : [];
    const wikiSource = sources.find((source) => source.provider === "Wiki of Westeros");
    return {
      key: `${series.slug}/${characterSlug}`,
      name,
      characterSlug,
      seriesSlug: series.slug,
      seriesName: series.name,
      totalSeasons: series.totalSeasons,
      journeyStatus: series.journeyStatus,
      journeyCoverage: series.coverage,
      dragons: Array.isArray(raw.dragons) ? raw.dragons.filter(Boolean) : [],
      wikiSource,
    };
  });
}

async function main() {
  const characters = loadCharacters();
  const bySeries = characters.reduce((groups, character) => {
    const group = groups.get(character.seriesSlug) ?? [];
    group.push(character);
    groups.set(character.seriesSlug, group);
    return groups;
  }, new Map());
  const gotCharacters = bySeries.get("game-of-thrones") ?? [];
  const hotdCharacters = bySeries.get("house-of-the-dragon") ?? [];
  const knightCharacters = bySeries.get("a-knight-of-the-seven-kingdoms") ?? [];

  if (characters.length !== 203 || gotCharacters.length !== 100 || hotdCharacters.length !== 77 || knightCharacters.length !== 26) {
    throw new Error("Character inventory changed; review the Stage 1 publication contract before regenerating");
  }

  const sceneDataset = await loadSceneDataset();
  const placeAnchors = await loadPlaceAnchors();
  if (sceneDataset.episodes?.length !== 73) {
    throw new Error("The GoT scene source must contain all 73 aired episodes");
  }

  const journeyConfigs = [];
  const decisions = [];
  for (const character of gotCharacters) {
    const result = buildGotJourney(character, sceneDataset.episodes);
    decisions.push(...result.decisions);
    if (result.journey) journeyConfigs.push(result.journey);
  }
  for (const character of knightCharacters) {
    const journey = SINGLE_SITES[character.key]
      ? singleSiteJourney(character, SINGLE_SITES[character.key]) : buildKnightJourney(character);
    if (journey) journeyConfigs.push(journey);
  }
  for (const character of hotdCharacters) {
    const journey = SINGLE_SITES[character.key]
      ? singleSiteJourney(character, SINGLE_SITES[character.key]) : buildHotdJourney(character);
    if (journey) journeyConfigs.push(journey);
  }

  applySceneReviews(journeyConfigs);
  const publishedKeys = new Set(journeyConfigs.map((journey) => `${journey.seriesSlug}/${journey.characterSlug}`));
  const tempCharactersRoot = `${charactersRoot.slice(0, -1)}-audit-tmp/`;
  await rm(tempCharactersRoot, { recursive: true, force: true });
  await mkdir(tempCharactersRoot, { recursive: true });

  for (const journey of journeyConfigs) {
    const directory = `${tempCharactersRoot}${journey.seriesSlug}/`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}${journey.characterSlug}.js`, moduleSource(journey));
  }

  if (publishedKeys.size !== journeyConfigs.length || journeyConfigs.length !== characters.length) {
    throw new Error("Audited journey output failed uniqueness/completeness validation");
  }

  await writeFile(catalogPath, catalogSource(characters.map((character) => ({
    key: character.key,
    seriesSlug: character.seriesSlug,
    seriesName: character.seriesName,
    characterSlug: character.characterSlug,
    characterName: character.name,
    journeyStatus: publishedKeys.has(character.key) ? "published" : "deferred",
    journeyCoverage: character.journeyCoverage,
  }))));

  await rm(charactersRoot, { recursive: true, force: true });
  await rename(tempCharactersRoot, charactersRoot);

  await mkdir(new URL("../../md/", import.meta.url), { recursive: true });
  await writeFile(backlogPath, buildBacklog(hotdCharacters.filter((character) => !publishedKeys.has(character.key))));
  await writeFile(auditPath, buildAuditLedger({
    characters,
    decisions,
    placeAnchors,
    publishedKeys: [...publishedKeys],
    journeyConfigs,
  }));

  console.log(`Generated ${publishedKeys.size} audited runtime journeys and ${characters.length - publishedKeys.size} ledger-only records.`);
}

await main();
