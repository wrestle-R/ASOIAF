import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "ser-manfred-dondarrion",
  "characterName": "Ser Manfred Dondarrion",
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
          "evidenceType": "tournament scene and episode credit",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E1",
              "scene": "Dunk looks for a sponsor in the camp",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E1: “The Hedge Knight” — HBO",
                "url": "https://press.wbd.com/na/property/knight-seven-kingdoms/synopses"
              },
              "evidence": {
                "title": "Ser Manfred Dondarrion — episode cast",
                "url": "https://www.tvmaze.com/episodes/3391836/a-knight-of-the-seven-kingdoms-1x01-the-hedge-knight"
              }
            }
          ]
        }
      ]
    }
  ]
});
