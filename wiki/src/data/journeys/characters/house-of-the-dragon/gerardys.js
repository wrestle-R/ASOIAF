import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "gerardys",
  "characterName": "Gerardys",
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
              "episode": "S1E8",
              "scene": "Gerardys tutors Jace in High Valyrian at Dragonstone before the journey to court.",
              "source": {
                "title": "House of the Dragon S1E8 • ScreenScripts, scene 4",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e08_the_lord_of_the_tides/#S4"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Lord_of_the_Tides"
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
              "scene": "Gerardys attends the Black Council when Rhaenyra returns from searching for Luke. The individual account identifies the attendee and the episode establishes Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Gerardys",
                "url": "https://gameofthrones.fandom.com/wiki/Gerardys"
              },
              "evidence": {
                "title": "ScreenScripts, scene 20",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S20"
              }
            },
            {
              "episode": "S2E2",
              "scene": "Gerardys reports the news of Jaehaerys’s death to Rhaenyra at Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E2 • ScreenScripts, scene 9",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e02_rhaenyra_the_cruel/#S9"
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
              "scene": "Gerardys and Bartimos raise their objections on Dragonstone as Rhaenyra and Daemon prepare to fly to the capital.",
              "source": {
                "title": "House of the Dragon S3E2 • ScreenScripts, scene 19",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e02_queens_landing/#S19"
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
