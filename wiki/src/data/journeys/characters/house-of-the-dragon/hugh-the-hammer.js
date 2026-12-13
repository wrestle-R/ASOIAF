import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "hugh-the-hammer",
  "characterName": "Hugh the Hammer",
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
              "episode": "S2E1",
              "scene": "Hugh addresses Aegon about payment for the smiths during petitions in the Red Keep.",
              "source": {
                "title": "House of the Dragon S2E1 • ScreenScripts, scene 15",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S15"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/A_Son_for_a_Son"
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
              "episode": "S2E7",
              "scene": "Hugh the Hammer — S2E7, dragonstone.",
              "source": {
                "title": "House of the Dragon S2E7 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Hugh the Hammer — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Hugh_the_Hammer"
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
          "placeId": "isle-of-faces",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Addam, Hugh and Ulf wait for Vhagar near Harrenhal. The island marker represents their camp on the Gods Eye.",
              "source": {
                "title": "House of the Dragon S3E1 • Comicon, campsite on the Gods Eye",
                "url": "https://comicon.com/2026/06/26/fire-blood-files-the-significance-of-the-dragonseeds-campsite/"
              },
              "evidence": {
                "title": "GamesRadar+, island ambush",
                "url": "https://www.gamesradar.com/entertainment/fantasy-shows/house-of-the-dragon-season-3-isle-of-faces/"
              }
            }
          ]
        },
        {
          "placeId": "gullet",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E2",
              "scene": "Hugh and Ulf attack the remaining Triarchy ships at the Gullet before returning to Dragonstone.",
              "source": {
                "title": "House of the Dragon S3E2 • Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Queen's_Landing"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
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
              "episode": "S3E2",
              "scene": "Daemon confronts Hugh and Ulf on Dragonstone before they escort the royal couple to King’s Landing.",
              "source": {
                "title": "House of the Dragon S3E2 • ScreenScripts, scene 13",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e02_queens_landing/#S13"
              },
              "evidence": {
                "title": "Sky episode guide",
                "url": "https://www.sky.com/watch/house-of-the-dragon/season-3-episode-2-explained"
              }
            }
          ]
        },
        {
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E2",
              "scene": "Hugh the Hammer — S3E2, kings landing.",
              "source": {
                "title": "House of the Dragon S3E2 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E2: “Queen's Landing\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Queen's_Landing"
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
              "scene": "Hugh the Hammer — S3E6, tumbleton.",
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
