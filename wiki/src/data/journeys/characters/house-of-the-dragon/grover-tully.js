import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "grover-tully",
  "characterName": "Grover Tully",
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
          "placeId": "riverrun",
          "depiction": "context",
          "evidenceType": "Reported offscreen",
          "reviewStatus": "accepted",
          "auditDate": "2026-12-13",
          "reviewer": "ASOIAF map audit",
          "appearances": [
            {
              "episode": "S2E6",
              "scene": "News of Lord Grover’s death reaches Harrenhal. Riverrun marks his seat, not a journey to Harrenhal.",
              "source": {
                "title": "House of the Dragon S2E6 episode recap",
                "url": "https://www.sky.com/watch/house-of-the-dragon/season-2-episode-6"
              },
              "evidence": {
                "title": "Grover Tully • Reported offscreen",
                "url": "https://www.washingtonpost.com/entertainment/tv/2024/07/22/house-dragon-recap-season-two-episode-six/"
              }
            }
          ]
        }
      ]
    }
  ]
});
