import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "ser-roland-crakehall",
  "characterName": "Ser Roland Crakehall",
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
              "episode": "S1E2",
              "scene": "Roland Crakehall accompanies the royal party to the tourney. Dunk approaches the Kingsguard at Ashford.",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E2 • Sky episode guide",
                "url": "https://www.sky.com/watch/a-knight-of-the-seven-kingdoms/season-1-episode-2"
              },
              "evidence": {
                "title": "Wiki of Westeros, Ser Roland Crakehall",
                "url": "https://gameofthrones.fandom.com/wiki/Roland_Crakehall"
              }
            }
          ]
        }
      ]
    }
  ]
});
