import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "joffrey-velaryon",
  "characterName": "Joffrey Velaryon",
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
              "episode": "S1E6",
              "scene": "Joffrey Velaryon — S1E6, kings landing.",
              "source": {
                "title": "House of the Dragon S1E6 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Joffrey Velaryon — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Joffrey_Velaryon"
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
              "episode": "S1E8",
              "scene": "Joffrey leaves the lesson room at his mother’s request when Daemon arrives on Dragonstone.",
              "source": {
                "title": "House of the Dragon S1E8 • ScreenScripts, scene 5",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e08_the_lord_of_the_tides/#S5"
              },
              "evidence": {
                "title": "Wiki of Westeros, Joffrey Velaryon",
                "url": "https://gameofthrones.fandom.com/wiki/Joffrey_Velaryon"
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
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "At Luke’s funeral on Dragonstone, Joffrey offers his brother’s toy horse while Jace holds him.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Joffrey Velaryon",
                "url": "https://gameofthrones.fandom.com/wiki/Joffrey_Velaryon"
              },
              "evidence": {
                "title": "Wiki of Thrones, Luke’s funeral",
                "url": "https://wikiofthrones.com/things-missed-house-of-the-dragon-season-2-episode-1"
              }
            }
          ]
        },
        {
          "placeId": "eyrie",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E6",
              "scene": "Joffrey walks with Rhaena in the Vale outside the castle. The Eyrie is his place of residence, not the exact position of the walk.",
              "source": {
                "title": "House of the Dragon S2E6 • Dexerto, Joffrey’s walk with Rhaena",
                "url": "https://www.dexerto.com/tv-movies/house-of-the-dragon-season-2-episode-6-recap-2831870/"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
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
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E5",
              "scene": "Joffrey returns from the Vale to the Red Keep. His mother visits his chambers after he falls asleep.",
              "source": {
                "title": "House of the Dragon S3E5 • ScreenScripts, scene 8",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e05_unbowed_and_unbent/#S8"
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
