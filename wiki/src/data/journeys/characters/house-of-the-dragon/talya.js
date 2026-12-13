import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "talya",
  "characterName": "Talya",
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E6",
              "scene": "Alicent asks Talya to fetch a cushion for Rhaenyra in the queen’s apartments.",
              "source": {
                "title": "House of the Dragon S1E6 • ScreenScripts, scene 5",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e06_the_princess_and_the_queen/#S5"
              },
              "evidence": {
                "title": "Wiki of Westeros, Talya",
                "url": "https://gameofthrones.fandom.com/wiki/Talya"
              }
            }
          ]
        }
      ]
    }
  ]
});
