import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "kat",
  "characterName": "Kat",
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E2",
              "scene": "Kat and Hugh discuss their sick daughter and the city’s shortages at home in King’s Landing.",
              "source": {
                "title": "House of the Dragon S2E2 • ScreenScripts, scene 23",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e02_rhaenyra_the_cruel/#S23"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Rhaenyra_the_Cruel"
              }
            }
          ]
        }
      ]
    },
    {
      "season": 3,
      "stops": [
        {
          "placeId": "tumbleton",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E4",
              "scene": "Kat petitions the Footlys in occupied Tumbleton about the treatment of her household.",
              "source": {
                "title": "House of the Dragon S3E4 • ScreenScripts, scene 16",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e04_tumbleton/#S16"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            }
          ]
        }
      ]
    }
  ]
});
