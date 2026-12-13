import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "dyana",
  "characterName": "Dyana",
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
              "episode": "S1E8",
              "scene": "Dyana describes her encounter with Aegon to Alicent inside the Red Keep.",
              "source": {
                "title": "House of the Dragon S1E8 • ScreenScripts, scene 10",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e08_the_lord_of_the_tides/#S10"
              },
              "evidence": {
                "title": "Wiki of Westeros, Dyana",
                "url": "https://gameofthrones.fandom.com/wiki/Dyana"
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
          "evidenceType": "Scene and setting",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E3",
              "scene": "Dyana works at a tavern after leaving the Red Keep.",
              "source": {
                "title": "House of the Dragon S2E3 • Wiki of Westeros, Dyana",
                "url": "https://gameofthrones.fandom.com/wiki/Dyana"
              },
              "evidence": {
                "title": "TVmaze episode credits",
                "url": "https://www.tvmaze.com/episodes/2803513/house-of-the-dragon-2x03-the-burning-mill"
              }
            },
            {
              "episode": "S2E5",
              "scene": "Dyana recognizes Elinda at her door in King’s Landing. This contact follows Dyana’s earlier tavern appearance.",
              "source": {
                "title": "House of the Dragon S2E5 • Wiki of Westeros, Dyana",
                "url": "https://gameofthrones.fandom.com/wiki/Dyana"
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
