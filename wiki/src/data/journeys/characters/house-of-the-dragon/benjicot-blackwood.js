import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "benjicot-blackwood",
  "characterName": "Benjicot Blackwood",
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
          "placeId": "raventree-hall",
          "depiction": "context",
          "evidenceType": "House seat only",
          "reviewStatus": "accepted",
          "auditDate": "2026-12-13",
          "reviewer": "ASOIAF map audit",
          "appearances": [
            {
              "episode": "S2E4",
              "scene": "Willem represents his nephew Benjicot. The marker identifies House Blackwood’s seat, not an appearance by Benjicot.",
              "source": {
                "title": "House of the Dragon S2E4 episode recap",
                "url": "https://reactormag.com/televsion-review-house-of-the-dragon-season-2-episode-4/"
              },
              "evidence": {
                "title": "Benjicot Blackwood • House seat only",
                "url": "https://www.westeros.org/BoD/Houses/Entry/House_blackwood"
              }
            }
          ]
        }
      ]
    }
  ]
});
