import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "ser-arlan-of-pennytree",
  "characterName": "Ser Arlan of Pennytree",
  "totalSeasons": 1,
  "coverage": {
    "throughEpisode": "S1E6",
    "throughDate": "2026-02-22",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 1,
      "stops": [
        {
          "placeId": "road-to-ashford",
          "depiction": "memorial",
          "evidenceType": "Burial area",
          "reviewStatus": "accepted",
          "auditDate": "2026-12-13",
          "reviewer": "ASOIAF map audit",
          "appearances": [
            {
              "episode": "S1E1",
              "scene": "Dunk buries his mentor on a hillside before reaching Ashford. The exact site is unknown.",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E1 episode recap",
                "url": "https://www.sky.com/watch/a-knight-of-the-seven-kingdoms/season-1-episode-1"
              },
              "evidence": {
                "title": "Ser Arlan of Pennytree • Burial area",
                "url": "https://winteriscoming.net/a-knight-of-the-seven-kingdoms-season-1-episode-1-recap-review-the-hedge-knight"
              }
            }
          ]
        }
      ]
    }
  ]
});
