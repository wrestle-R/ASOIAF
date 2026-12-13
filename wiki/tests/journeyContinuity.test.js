import { beforeAll, describe, expect, it } from "vitest";
import { sizePins } from "../src/components/journey/RouteLabels.jsx";
import { PLACES, loadAllPublishedJourneys } from "../src/data/journeys/publishedJourneys.js";

let journeys;

beforeAll(async () => {
  journeys = await loadAllPublishedJourneys();
});

describe("published journey path continuity", () => {
  it("uses one consecutive SVG subpath per season", () => {
    for (const journey of journeys) {
      for (const season of journey.seasons) {
        expect.soft(
          season.path.match(/\bM\b/g),
          `${journey.characterName}: season ${season.season}`,
        ).toHaveLength(1);
      }
    }
  });

  it("replays the same bends and endpoints in the complete overview", () => {
    for (const journey of journeys) {
      for (const season of journey.seasons) {
        const trace = season.routeSegments.map(({ path }, index) =>
          index ? path.replace(/^M [\d.]+ [\d.]+ /, "") : path,
        ).join(" ");
        expect(trace, journey.key + " S" + season.season).toBe(season.path);
      }
    }
  });

  it("keeps characters at physical stops and excludes unrelated cities", () => {
    const places = (name, season) => journeys.find(j => j.key === "game-of-thrones/" + name)
      .seasons.find(s => s.season === season).stops.map(s => s.placeId);
    expect(places("daenerys-targaryen", 1)).toEqual(["pentos", "vaes-dothrak", "lhazar", "red-waste"]);
    expect(places("daenerys-targaryen", 3)).toEqual(["astapor", "yunkai"]);
    expect(places("daenerys-targaryen", 4)).toEqual(["meereen"]);
    expect(places("daenerys-targaryen", 8).at(-1)).toBe("kings-landing");
    expect(places("brandon-stark", 6)).toEqual(["three-eyed-raven-cave", "haunted-forest"]);
    expect(places("jon-snow", 8).at(-1)).toBe("haunted-forest");
    expect(places("arya-stark", 4)).toEqual(["bloody-gate", "vale-road", "saltpans"]);
    for (const slug of ["brienne-of-tarth", "podrick-payne", "sandor-clegane"]) {
      expect(places(slug, 4).at(-1)).toBe("vale-road");
    }
    expect(places("arya-stark", 8).at(-1)).toBe("sunset-sea");
  });

  it("includes the restored seasons and the two council returns", () => {
    expect(journeys.reduce((sum, j) => sum + j.seasons.length - 1, 0)).toBe(398);
    for (const slug of ["robin-arryn", "edmure-tully", "gendry-baratheon", "yara-greyjoy", "yohn-royce"]) {
      const last = journeys.find(j => j.key === "game-of-thrones/" + slug).seasons.at(-1);
      expect(last.season).toBe(8);
      expect(last.stops.at(-1).placeId).toBe("kings-landing");
    }
  });

  it("distinguishes reported locations and memorials from travel", () => {
    for (const [slug, id, type] of [
      ["benjicot-blackwood", "raventree-hall", "context"],
      ["grover-tully", "riverrun", "context"],
      ["craghas-drahar", "stepstones", "depicted"],
      ["ser-arlan-of-pennytree", "road-to-ashford", "memorial"],
    ]) {
      const [season] = journeys.find(j => j.characterSlug === slug).seasons;
      expect(season.stops).toHaveLength(1);
      expect(season.stops[0]).toMatchObject({ placeId: id, depiction: type });
      expect(season.distance).toBe(0);
    }
    for (const slug of ["tywin-lannister", "myrcella-baratheon", "walder-frey"]) {
      const last = journeys.find(j => j.characterSlug === slug).seasons.at(-1);
      expect(last.stops.at(-1).depiction).toBe(slug === "walder-frey" ? "context" : "memorial");
    }
  });

  it("keeps the Wall climb, ships and ambush distinct from neighboring settlements", () => {
    const ids = (slug, number) => journeys.find(j => j.characterSlug === slug)
      .seasons.find(s => s.season === number).stops.map(t => t.placeId);
    for (const slug of ["jon-snow", "ygritte", "tormund-giantsbane"]) expect(ids(slug, 3)).toContain("wall-crossing");
    for (const slug of ["jaime-lannister", "bronn"]) expect(ids(slug, 5)).toContain("off-tarth");
    for (const slug of ["ulf-the-white", "hugh-the-hammer", "addam-of-hull"]) expect(ids(slug, 3)[0]).toBe("isle-of-faces");
    expect(ids("daemon-targaryen", 1)).toContain("stepstones");
  });

  it("does not manufacture a move into Storm's End when the camp sequence continues", () => {
    for (const journey of journeys.filter(j => j.seriesSlug === "game-of-thrones")) {
      const ids = journey.seasons.find(s => s.season === 2)?.stops.map(t => t.placeId) || [];
      if (ids.includes("renlys-camp")) expect(ids).not.toContain("storms-end");
    }
  });

  it("places the parley between the Fist and Castle Black and fits closely spaced markers", () => {
    const camp = PLACES["wildling-camp"];
    expect(camp.y).toBeGreaterThan(PLACES["the-fist"].y);
    expect(camp.y).toBeLessThan(PLACES["castle-black"].y);
    for (const gap of [12, 15, 16, 18, 24, 31]) {
      const [origin, stop] = sizePins([{ id: "a", x: 0, y: 0 }, { id: "b", x: gap, y: 0 }], "a");
      expect(origin.radius + stop.radius + 4).toBeLessThanOrEqual(gap);
      expect(origin.radius).toBeGreaterThanOrEqual(stop.radius);
    }
  });

  it("takes the ship from Dorne east of the Stormlands coast", () => {
    const last = journeys.find(j => j.characterSlug === "myrcella-baratheon").seasons.at(-1);
    const nodes = last.path.split(" C ").slice(1).map(c => c.split(" ").map(Number));
    expect(nodes.some(([, , , , x, y]) => x > 520 && y > 720 && y < 870)).toBe(true);
  });

  it("shows the search flights over the Vale without claiming an Eyrie landing", () => {
    for (const slug of ["baela-targaryen", "addam-of-hull"]) {
      const last = journeys.find(j => j.characterSlug === slug).seasons.at(-1);
      const search = last.stops.findIndex(t => t.episode === "S3E6");
      expect(last.stops.slice(search - 1, search + 2).map(t => t.placeId))
        .toEqual(["riverlands", "vale", "riverlands"]);
    }
  });

  it("carries every season endpoint into the next season origin", () => {
    for (const journey of journeys) {
      for (let index = 1; index < journey.seasons.length; index += 1) {
        const previous = journey.seasons[index - 1];
        const current = journey.seasons[index];
        expect.soft(
          current.continuity?.originPlaceId,
          `${journey.characterName}: seasons ${previous.season}-${current.season}`,
        ).toBe(previous.stops.at(-1).placeId);
      }
    }
  });
});
