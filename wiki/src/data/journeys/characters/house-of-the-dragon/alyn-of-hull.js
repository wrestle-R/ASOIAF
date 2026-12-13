import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "alyn-of-hull",
  "characterName": "Alyn of Hull",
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
          "placeId": "driftmark",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E2",
              "scene": "Alyn of Hull — S2E2, driftmark.",
              "source": {
                "title": "House of the Dragon S2E2 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Alyn of Hull — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Alyn_of_Hull"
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
          "placeId": "gullet",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Alyn directs his crew during the naval battle in the Gullet.",
              "source": {
                "title": "House of the Dragon S3E1 • ScreenScripts, scene 28",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e01_salt_and_sea_fire_and_blood/#S28"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Salt_and_Sea%2C_Fire_and_Blood"
              }
            }
          ]
        },
        {
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E3",
              "scene": "Alyn attends Rhaenyra’s dinner with Corlys and Addam in the capital. Corlys acknowledges the brothers as his sons.",
              "source": {
                "title": "House of the Dragon S3E3 • Sky episode guide",
                "url": "https://www.sky.com/watch/house-of-the-dragon/season-3-episode-3-explained"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Rhaenyra_Triumphant"
              }
            }
          ]
        }
      ]
    }
  ]
});
