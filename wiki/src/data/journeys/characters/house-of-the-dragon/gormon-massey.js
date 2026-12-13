import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "gormon-massey",
  "characterName": "Gormon Massey",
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
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene and setting",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "Gormon Massey attends the Black Council when Rhaenyra returns from searching for Luke. The individual account identifies the attendee and the episode establishes Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Gormon Massey",
                "url": "https://gameofthrones.fandom.com/wiki/Gormon_Massey"
              },
              "evidence": {
                "title": "ScreenScripts, scene 20",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S20"
              }
            },
            {
              "episode": "S2E3",
              "scene": "Gormon responds to Simon’s request to fortify Rook’s Rest during the council meeting on Dragonstone.",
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
