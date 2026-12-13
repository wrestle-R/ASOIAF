import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "harwin-strong",
  "characterName": "Harwin Strong",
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
              "scene": "Harwin carries Rhaenyra out of the crowd during the disturbance at the wedding feast.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 28",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S28"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/We_Light_the_Way"
              }
            }
          ]
        },
        {
          "placeId": "harrenhal",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E6",
              "scene": "Harwin returns to Harrenhal with his father. They die in the castle fire.",
              "source": {
                "title": "House of the Dragon S1E6 • ScreenScripts, scene 39",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e06_the_princess_and_the_queen/#S39"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Princess_and_the_Queen"
              }
            }
          ]
        }
      ]
    }
  ]
});
