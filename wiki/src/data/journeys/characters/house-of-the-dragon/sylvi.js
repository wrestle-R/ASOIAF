import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "sylvi",
  "characterName": "Sylvi",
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
              "episode": "S1E9",
              "scene": "Aemond and Criston question Sylvi on the Street of Silk during the search for Aegon.",
              "source": {
                "title": "House of the Dragon S1E9 • ScreenScripts, scene 9",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e09_the_green_council/#S9"
              },
              "evidence": {
                "title": "Wiki of Westeros, Sylvi",
                "url": "https://gameofthrones.fandom.com/wiki/Sylvi"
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E2",
              "scene": "Sylvi speaks privately with Aemond in her rooms in King’s Landing.",
              "source": {
                "title": "House of the Dragon S2E2 • ScreenScripts, scene 23",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e02_rhaenyra_the_cruel/#S23"
              },
              "evidence": {
                "title": "Wiki of Westeros, Sylvi",
                "url": "https://gameofthrones.fandom.com/wiki/Sylvi"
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E7",
              "scene": "Sylvi — S3E7, kings landing.",
              "source": {
                "title": "House of the Dragon S3E7 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E7: “The Dragon in Winter\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/The_Dragon_in_Winter"
              }
            }
          ]
        }
      ]
    }
  ]
});
