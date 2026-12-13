import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "bartimos-celtigar",
  "characterName": "Bartimos Celtigar",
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
              "scene": "Bartimos reports news of Corlys and discusses the ravens at the Black Council on Dragonstone.",
              "source": {
                "title": "House of the Dragon S1E10 • ScreenScripts, scene 8",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e10_the_black_queen/#S8"
              },
              "evidence": {
                "title": "Wiki of Westeros, Bartimos Celtigar",
                "url": "https://gameofthrones.fandom.com/wiki/Bartimos_Celtigar"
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
              "scene": "Bartimos Celtigar attends the Black Council when Rhaenyra returns from searching for Luke. The individual account identifies the attendee and the episode establishes Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Bartimos Celtigar",
                "url": "https://gameofthrones.fandom.com/wiki/Bartimos_Celtigar"
              },
              "evidence": {
                "title": "ScreenScripts, scene 20",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S20"
              }
            },
            {
              "episode": "S2E3",
              "scene": "Bartimos warns the queen that Cole could call on a dragon after Baela reports to the council.",
              "source": {
                "title": "House of the Dragon S2E3 • ScreenScripts, scene 23",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e03_the_burning_mill/#S23"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Burning_Mill"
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
