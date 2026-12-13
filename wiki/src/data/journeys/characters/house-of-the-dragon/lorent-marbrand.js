import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "lorent-marbrand",
  "characterName": "Lorent Marbrand",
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
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E10",
              "scene": "Lorent announces Rhaenys’s arrival to Rhaenyra and escorts her in on Dragonstone.",
              "source": {
                "title": "House of the Dragon S1E10 • ScreenScripts, scene 2",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e10_the_black_queen/#S2"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Black_Queen"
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
          "evidenceType": "Scene and setting",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "Lorent Marbrand attends the Black Council when Rhaenyra returns from searching for Luke. The individual account identifies the attendee and the episode establishes Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Lorent Marbrand",
                "url": "https://gameofthrones.fandom.com/wiki/Lorent_Marbrand"
              },
              "evidence": {
                "title": "ScreenScripts, scene 20",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S20"
              }
            },
            {
              "episode": "S2E2",
              "scene": "Lorent guards the queen’s chambers during the attack by Arryk. Elinda brings him back to the room.",
              "source": {
                "title": "House of the Dragon S2E2 • ScreenScripts, scene 39",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e02_rhaenyra_the_cruel/#S39"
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
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E2",
              "scene": "Lorent offers his life to Rhaenyra on Dragonstone after Baela returns with Jace’s body.",
              "source": {
                "title": "House of the Dragon S3E2 • ScreenScripts, scene 3",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e02_queens_landing/#S3"
              },
              "evidence": {
                "title": "Wiki of Westeros, Lorent Marbrand",
                "url": "https://gameofthrones.fandom.com/wiki/Lorent_Marbrand"
              }
            }
          ]
        }
      ]
    }
  ]
});
