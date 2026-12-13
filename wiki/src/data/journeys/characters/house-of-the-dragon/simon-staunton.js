import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "simon-staunton",
  "characterName": "Simon Staunton",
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
              "scene": "Simon Staunton debates the war with Bartimos at the Black Council on Dragonstone.",
              "source": {
                "title": "House of the Dragon S1E10 • ScreenScripts, scene 19",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e10_the_black_queen/#S19"
              },
              "evidence": {
                "title": "Wiki of Westeros, Simon Staunton",
                "url": "https://gameofthrones.fandom.com/wiki/Simon_Staunton"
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
              "scene": "Simon Staunton attends the Black Council when Rhaenyra returns from searching for Luke. The individual account identifies the attendee and the episode establishes Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Simon Staunton",
                "url": "https://gameofthrones.fandom.com/wiki/Simon_Staunton"
              },
              "evidence": {
                "title": "ScreenScripts, scene 20",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S20"
              }
            },
            {
              "episode": "S2E3",
              "scene": "Simon asks the queen for permission to fortify Rook’s Rest after Baela reports Cole’s movements.",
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
    }
  ]
});
