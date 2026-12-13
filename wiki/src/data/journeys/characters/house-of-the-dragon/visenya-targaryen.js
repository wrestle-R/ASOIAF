import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "visenya-targaryen",
  "characterName": "Visenya Targaryen",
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
          "depiction": "memorial",
          "reviewStatus": "accepted",
          "evidenceType": "Birth and funeral",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E10",
              "scene": "Rhaenyra delivers a stillborn daughter at Dragonstone. This is a memorial site, not a journey.",
              "source": {
                "title": "House of the Dragon S1E10 • Sky episode guide",
                "url": "https://www.sky.com/watch/house-of-the-dragon/season-1-finale"
              },
              "evidence": {
                "title": "Wiki of Westeros, Visenya Targaryen",
                "url": "https://gameofthrones.fandom.com/wiki/Visenya_Targaryen_(daughter_of_Rhaenyra)"
              }
            }
          ]
        }
      ]
    }
  ]
});
