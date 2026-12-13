import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "erryk-cargyll",
  "characterName": "Erryk Cargyll",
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
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E9",
              "scene": "Erryk Cargyll — S1E9, kings landing.",
              "source": {
                "title": "House of the Dragon S1E9 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Erryk Cargyll — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Erryk_Cargyll"
              }
            }
          ]
        },
        {
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E10",
              "scene": "Erryk Cargyll — S1E10, dragonstone.",
              "source": {
                "title": "House of the Dragon S1E10 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Erryk Cargyll — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Erryk_Cargyll"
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
          "placeId": "gullet",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "Erryk boards a vessel caught in the Velaryon blockade and discovers Mysaria.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Erryk Cargyll",
                "url": "https://gameofthrones.fandom.com/wiki/Erryk_Cargyll"
              },
              "evidence": {
                "title": "Black Girl Nerds, blockade recap",
                "url": "https://blackgirlnerds.com/house-of-the-dragon-recap-s2-episode-1-a-son-for-a-son/"
              }
            }
          ]
        },
        {
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "Erryk brings the captured Mysaria before Daemon at Dragonstone after boarding the blockade runner.",
              "source": {
                "title": "House of the Dragon S2E1 • ScreenScripts, scene 19",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S19"
              },
              "evidence": {
                "title": "Wiki of Westeros, Erryk Cargyll",
                "url": "https://gameofthrones.fandom.com/wiki/Erryk_Cargyll"
              }
            }
          ]
        }
      ]
    }
  ]
});
