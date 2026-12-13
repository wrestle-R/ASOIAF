import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "alfred-broome",
  "characterName": "Alfred Broome",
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
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E2",
              "scene": "Alfred challenges the reports surrounding Jaehaerys’s death at the council on Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E2 • ScreenScripts, scene 9",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e02_rhaenyra_the_cruel/#S9"
              },
              "evidence": {
                "title": "Wiki of Westeros, Alfred Broome",
                "url": "https://gameofthrones.fandom.com/wiki/Alfred_Broome"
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
              "episode": "S2E8",
              "scene": "Alfred arrives at Harrenhal to speak privately with Daemon about the succession.",
              "source": {
                "title": "House of the Dragon S2E8 • ScreenScripts, scene 6",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e08_the_queen_who_ever_was/#S6"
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
