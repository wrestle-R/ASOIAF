import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "willem-blackwood",
  "characterName": "Willem Blackwood",
  "totalSeasons": 3,
  "coverage": {
    "throughEpisode": "S3E8",
    "throughDate": "2026-08-09",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 1,
      "stops": [
        {
          "placeId": "storms-end",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E4",
              "scene": "Willem presents his suit to Rhaenyra at Storm’s End and duels a Bracken after leaving the line.",
              "source": {
                "title": "House of the Dragon S1E4 • Wiki of Westeros, Willem Blackwood",
                "url": "https://gameofthrones.fandom.com/wiki/Willem_Blackwood"
              },
              "evidence": {
                "title": "ScreenScripts, scene 2",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e04_king_of_the_narrow_sea/#S2"
              }
            }
          ]
        }
      ]
    },
    {
      "season": 2,
      "stops": [
        {
          "placeId": "harrenhal",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E4",
              "scene": "Willem meets Daemon at Harrenhal in his capacity as regent for Benjicot.",
              "source": {
                "title": "House of the Dragon S2E4 • ScreenScripts, scene 14",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e04_the_red_dragon_and_the_gold/#S14"
              },
              "evidence": {
                "title": "Wiki of Westeros, Willem Blackwood",
                "url": "https://gameofthrones.fandom.com/wiki/Willem_Blackwood"
              }
            }
          ]
        }
      ]
    }
  ]
});
