import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "jaehaera-targaryen",
  "characterName": "Jaehaera Targaryen",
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E1",
              "scene": "Jaehaera is in the Red Keep nursery with her twin brother when the intruders enter.",
              "source": {
                "title": "House of the Dragon S2E1 • Wiki of Westeros, Jaehaera Targaryen",
                "url": "https://gameofthrones.fandom.com/wiki/Jaehaera_Targaryen"
              },
              "evidence": {
                "title": "TIME, the twins in the Red Keep",
                "url": "https://time.com/6988172/house-of-the-dragon-season-2-premiere-jaehaerys-blood-and-cheese/"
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
              "episode": "S3E2",
              "scene": "Jaehaera is with Alicent and Helaena during their failed escape from the capital.",
              "source": {
                "title": "House of the Dragon S3E2 • Wiki of Westeros, Jaehaera Targaryen",
                "url": "https://gameofthrones.fandom.com/wiki/Jaehaera_Targaryen"
              },
              "evidence": {
                "title": "Television season synopsis",
                "url": "https://en.wikipedia.org/wiki/House_of_the_Dragon_season_3#Episodes"
              }
            }
          ]
        }
      ]
    }
  ]
});
