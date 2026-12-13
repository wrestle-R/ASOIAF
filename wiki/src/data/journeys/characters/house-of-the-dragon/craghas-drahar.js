import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "craghas-drahar",
  "characterName": "Craghas Drahar",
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
          "placeId": "stepstones",
          "depiction": "depicted",
          "evidenceType": "Siege of Bloodstone",
          "reviewStatus": "accepted",
          "auditDate": "2026-12-13",
          "reviewer": "ASOIAF map audit",
          "appearances": [
            {
              "episode": "S1E3",
              "scene": "Daemon confronts the Crabfeeder on Bloodstone. The map shows the Stepstones island group.",
              "source": {
                "title": "House of the Dragon S1E3 episode recap",
                "url": "https://www.sky.com/watch/house-of-the-dragon/season-1-episode-3"
              },
              "evidence": {
                "title": "Craghas Drahar • Siege of Bloodstone",
                "url": "https://www.radiotimes.com/tv/fantasy/house-dragon-episode-3-recap/"
              }
            }
          ]
        }
      ]
    }
  ]
});
