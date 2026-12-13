import reviews from "../scripts/journey-scene-reviews.json";
import { beforeAll, describe, expect, it } from "vitest";
import { loadAllPublishedJourneys } from "../src/data/journeys/publishedJourneys.js";

let byKey;
beforeAll(async () => {
  byKey = new Map((await loadAllPublishedJourneys()).map(j => [j.key, j]));
});
function stops(slug, number) {
  return byKey.get("house-of-the-dragon/" + slug).seasons.find(s => s.season === number).stops;
}
function path(slug, number) {
  return stops(slug, number).map(s => s.placeId);
}

describe("episode-level location corrections", () => {
  it("publishes each reviewed scene at its intended stop with two separate source hosts", () => {
    const pending = new Set(Object.keys(reviews));
    for (const [key, journey] of byKey) {
      for (const season of journey.seasons) {
        for (const stop of season.stops) {
          for (const scene of stop.appearances) {
            const id = [key, scene.episode, stop.placeId].join("/");
            if (!reviews[id]) continue;
            expect(pending.delete(id), id).toBe(true);
            expect(scene.scene).toContain(reviews[id].note.replace(/\.$/, ""));
            expect(scene.source.url).toBe(reviews[id].source);
            expect(scene.evidence.url).toBe(reviews[id].evidence);
            expect(new URL(scene.source.url).hostname).not.toBe(new URL(scene.evidence.url).hostname);
          }
        }
      }
    }
    expect([...pending]).toEqual([]);
  });

  it("shows both riders returning to Dragonstone before the fall of the capital", () => {
    for (const slug of ["hugh-the-hammer", "ulf-the-white"]) {
      expect(path(slug, 3).slice(0, 4)).toEqual(["isle-of-faces", "gullet", "dragonstone", "kings-landing"]);
    }
  });

  it("separates the royal children's departure from Rhaena's search", () => {
    for (const child of ["aegon-targaryen", "viserys-targaryen"]) {
      expect(stops(child, 2).map(t => [t.episode, t.placeId])).toEqual([
        ["S2E3", "dragonstone"], ["S2E6", "eyrie"], ["S2E7", "bloody-gate"],
      ]);
    }
    expect(path("rhaena-targaryen", 2).slice(-2)).toEqual(["bloody-gate", "vale"]);
    expect(path("rhaena-targaryen", 3).slice(0, 4)).toEqual(["vale", "gullet", "vale", "eyrie"]);
    expect(path("joffrey-velaryon", 2)).not.toContain("bloody-gate");
  });

  it("accounts for the return to court and the Kingswood escort", () => {
    expect(path("hobert-hightower", 1)).toEqual(["kings-landing", "kingswood", "kings-landing"]);
    for (const slug of ["rickard-thorne", "alicent-hightower"]) {
      expect(path(slug, 2).slice(-4)).toEqual(["kings-landing", "kingswood", "kings-landing", "dragonstone"]);
    }
    expect(stops("rickard-thorne", 3)[0].episode).toBe("S3E1");
  });

  it("keeps the Red Fork campaign distinct from the siege at Tumbleton", () => {
    expect(path("alysanne-blackwood", 3)).toEqual(["red-fork", "tumbleton"]);
    expect(stops("jon-roxton", 3)[0].episode).toBe("S3E4");
  });

  it("distinguishes a birth and funeral from travel", () => {
    expect(stops("visenya-targaryen", 1)).toMatchObject([{ placeId: "dragonstone", depiction: "memorial" }]);
  });
});

describe("episode order across the catalogue", () => {
  it("never moves backwards in time between consecutive stops", () => {
    for (const journey of byKey.values()) {
      for (const season of journey.seasons) {
        const numbers = season.stops.flatMap(stop => stop.appearances.map(a => Number(a.episode.split("E")[1])));
        expect(numbers, journey.key + " S" + season.season).toEqual([...numbers].sort((a, b) => a - b));
      }
    }
  });

  it("keeps the Dragonstone sighting off the blockade route", () => {
    const [blockade, island] = stops("mysaria", 2);
    expect(blockade.appearances.map(a => a.episode)).toEqual(["S2E1"]);
    expect(island.appearances.map(a => a.episode)).toEqual(["S2E1", "S2E2"]);
  });

  it("starts Lohar and Tyland's voyage in western Essos", () => {
    for (const slug of ["tyland-lannister", "sharako-lohar"]) {
      expect(stops(slug, 2).at(-1)).toMatchObject({ placeId: "western-essos", episode: "S2E8" });
      expect(path(slug, 3)[0]).toBe("gullet");
    }
  });

  it("keeps the inn distinct from journeys along the Kingsroad", () => {
    const visits = [...byKey.values()].flatMap(j => j.seasons.flatMap(s =>
      s.stops.filter(stop => stop.placeId === "crossroads-inn").map(stop => [j.characterSlug, stop.episode])));
    expect(visits).toHaveLength(18);
    expect(visits).toContainEqual(["arya-stark", "S7E2"]);
    expect(visits).toContainEqual(["tyrion-lannister", "S1E4"]);
  });

  it("keeps the missing seasons at the sites where their scenes take place", () => {
    for (const [season, placeId, slugs] of [
      [1, "green-fork", ["shae", "kevan-lannister", "tywin-lannister"]],
      [2, "kingsroad", ["yoren"]],
      [3, "the-gift", ["rickon-stark", "osha"]],
      [4, "wildling-camp", ["mance-rayder"]],
      [6, "riverlands", ["beric-dondarrion", "thoros-of-myr"]],
      [7, "castle-black", ["eddison-tollett", "brandon-stark", "meera-reed"]],
      [7, "southern-narrow-sea", ["nymeria-sand", "obara-sand"]],
    ]) {
      for (const slug of slugs) {
        const route = byKey.get("game-of-thrones/" + slug).seasons.find(s => s.season === season);
        expect(route?.stops.map(stop => stop.placeId), slug).toContain(placeId);
      }
    }
  });
});
