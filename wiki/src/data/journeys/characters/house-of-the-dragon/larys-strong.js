import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "larys-strong",
  "characterName": "Larys Strong",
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
              "episode": "S1E5",
              "scene": "Larys explains the significance of Alicent’s green dress at the Red Keep wedding feast.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 21",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S21"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/We_Light_the_Way"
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
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E2",
              "scene": "Larys Strong — S2E2, kings landing.",
              "source": {
                "title": "House of the Dragon S2E2 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Larys Strong — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Larys_Strong"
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
          "placeId": "rooks-rest",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E4",
              "scene": "Larys Strong — S3E4, rooks rest.",
              "source": {
                "title": "House of the Dragon S3E4 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E4: “Tumbleton\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Tumbleton_(episode)"
              }
            }
          ]
        }
      ]
    }
  ]
});
