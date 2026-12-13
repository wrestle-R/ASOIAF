import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "oscar-tully",
  "characterName": "Oscar Tully",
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
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E7",
              "scene": "Oscar Tully — S2E7, harrenhal.",
              "source": {
                "title": "House of the Dragon S2E7 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Oscar Tully — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Oscar_Tully"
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
          "placeId": "red-fork",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Daemon and Oscar survey the aftermath of the Riverlords’ ambush at the Red Fork. The later Lakeshore battle is a separate event.",
              "source": {
                "title": "House of the Dragon S3E1 • ScreenScripts, scene 8",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e01_salt_and_sea_fire_and_blood/#S8"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            }
          ]
        },
        {
          "placeId": "tumbleton",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E8",
              "scene": "Oscar Tully — S3E8, tumbleton.",
              "source": {
                "title": "House of the Dragon S3E8 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E8: “The Treasons at Tumbleton\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/The_Treasons_at_Tumbleton"
              }
            }
          ]
        }
      ]
    }
  ]
});
