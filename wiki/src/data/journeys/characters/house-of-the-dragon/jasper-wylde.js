import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "jasper-wylde",
  "characterName": "Jasper Wylde",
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
              "episode": "S1E6",
              "scene": "Jasper discusses the boundary dispute during the king’s small council meeting.",
              "source": {
                "title": "House of the Dragon S1E6 • Wiki of Westeros, Jasper Wylde",
                "url": "https://gameofthrones.fandom.com/wiki/Jasper_Wylde"
              },
              "evidence": {
                "title": "ScreenScripts, scene 26",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e06_the_princess_and_the_queen/#S26"
              }
            },
            {
              "episode": "S1E8",
              "scene": "Jasper sits on the small council during Alicent’s regency as the court prepares to hear the succession claims.",
              "source": {
                "title": "House of the Dragon S1E8 • Wiki of Westeros, Jasper Wylde",
                "url": "https://gameofthrones.fandom.com/wiki/Jasper_Wylde"
              },
              "evidence": {
                "title": "TVmaze episode credits",
                "url": "https://www.tvmaze.com/episodes/2304473/house-of-the-dragon-1x08-the-lord-of-the-tides"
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
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E5",
              "scene": "Jasper, addressed as Ironrod, takes part in the small council debate over who will act as regent.",
              "source": {
                "title": "House of the Dragon S2E5 • ScreenScripts, scene 17",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e05_regent/#S17"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Regent_(episode)"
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
              "episode": "S3E1",
              "scene": "Jasper, also called Ironrod, interrupts Aemond to report that Larys is missing from the capital.",
              "source": {
                "title": "House of the Dragon S3E1 • ScreenScripts, scene 1",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e01_salt_and_sea_fire_and_blood/#S1"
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
