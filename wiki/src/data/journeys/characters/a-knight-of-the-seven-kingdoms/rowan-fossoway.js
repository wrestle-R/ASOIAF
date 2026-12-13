import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "rowan-fossoway",
  "characterName": "Rowan Fossoway",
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
              "episode": "S1E1",
              "scene": "Dunk meets Red, later Rowan Fossoway, with Beony at Manfred’s camp at Ashford.",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E1 • ScreenScripts, scene 3",
                "url": "https://screenscripts.com/a-knight-of-the-seven-kingdoms/s01e01_the_hedge_knight/#S3"
              },
              "evidence": {
                "title": "Wiki of Westeros, Rowan Fossoway",
                "url": "https://gameofthrones.fandom.com/wiki/Rowan_Fossoway"
              }
            }
          ]
        }
      ]
    }
  ]
});
