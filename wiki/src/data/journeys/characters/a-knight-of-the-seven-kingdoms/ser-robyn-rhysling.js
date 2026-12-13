import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "ser-robyn-rhysling",
  "characterName": "Ser Robyn Rhysling",
  "totalSeasons": 1,
  "coverage": {
    "throughEpisode": "S1E6",
    "throughDate": "2026-02-22",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 1,
      "title": "Season 1 at Ashford",
      "summary": "",
      "stops": [
        {
          "placeId": "ashford-meadow",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E5",
              "scene": "Robyn fights for Dunk at Ashford and unhorses Daeron in the first charge.",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E5 • The Ringer, trial participants at Ashford Meadow",
                "url": "https://www.theringer.com/2026/02/06/a-knight-of-the-seven-kingdoms/a-knight-of-the-seven-kingdoms-episode-4-recap-trial-of-seven"
              },
              "evidence": {
                "title": "Wiki of Westeros, Ser Robyn Rhysling",
                "url": "https://gameofthrones.fandom.com/wiki/Robyn_Rhysling"
              }
            }
          ]
        }
      ]
    }
  ]
});
