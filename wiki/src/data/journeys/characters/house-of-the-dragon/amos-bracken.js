import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "amos-bracken",
  "characterName": "Amos Bracken",
  "totalSeasons": 3,
  "coverage": {
    "throughEpisode": "S3E8",
    "throughDate": "2026-08-09",
    "completionReason": "season-complete"
  },
  "seasons": [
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
              "episode": "S2E7",
              "scene": "Amos appears with his son before Oscar and Daemon at Harrenhal for the judgment of Willem Blackwood.",
              "source": {
                "title": "House of the Dragon S2E7 • ScreenScripts, scene 10",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e07_the_red_sowing/#S10"
              },
              "evidence": {
                "title": "Wiki of Westeros, Amos Bracken",
                "url": "https://gameofthrones.fandom.com/wiki/Amos_Bracken"
              }
            }
          ]
        }
      ]
    }
  ]
});
