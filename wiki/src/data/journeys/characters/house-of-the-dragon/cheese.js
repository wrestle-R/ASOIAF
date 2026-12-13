import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "cheese",
  "characterName": "Cheese",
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
              "scene": "Blood and Cheese enter the royal apartments through the palace passages and find Helaena with the twins.",
              "source": {
                "title": "House of the Dragon S2E1 • ScreenScripts, scene 30",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e01_a_son_for_a_son/#S30"
              },
              "evidence": {
                "title": "TIME, the twins in the Red Keep",
                "url": "https://time.com/6988172/house-of-the-dragon-season-2-premiere-jaehaerys-blood-and-cheese/"
              }
            }
          ]
        }
      ]
    }
  ]
});
