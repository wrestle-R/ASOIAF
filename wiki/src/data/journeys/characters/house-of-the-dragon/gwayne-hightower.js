import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "gwayne-hightower",
  "characterName": "Gwayne Hightower",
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
              "episode": "S1E1",
              "scene": "Daemon chooses Gwayne as his opponent at the heir’s tourney in the capital.",
              "source": {
                "title": "House of the Dragon S1E1 • The Heirs of the Dragon, shooting script",
                "url": "https://tvwriting.co.uk/tv_scripts/2021/Drama/House_of_the_Dragon_1x01_-_The_Heirs_of_the_Dragon.pdf"
              },
              "evidence": {
                "title": "ScreenScripts, scene 13",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e01_the_heirs_of_the_dragon/#S13"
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
              "episode": "S2E3",
              "scene": "Gwayne Hightower — S2E3, kings landing.",
              "source": {
                "title": "House of the Dragon S2E3 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Gwayne Hightower — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Gwayne_Hightower"
              }
            }
          ]
        },
        {
          "placeId": "rooks-rest",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E4",
              "scene": "Gwayne Hightower — S2E4, rooks rest.",
              "source": {
                "title": "House of the Dragon S2E4 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Gwayne Hightower — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Gwayne_Hightower"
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
          "placeId": "harrenhal",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E4",
              "scene": "Gwayne Hightower — S3E4, harrenhal.",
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
              "episode": "S3E6",
              "scene": "Gwayne Hightower — S3E6, tumbleton.",
              "source": {
                "title": "House of the Dragon S3E6 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E6: “Faceless Men\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Faceless_Men_(episode)"
              }
            }
          ]
        }
      ]
    }
  ]
});
