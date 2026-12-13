import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "prince-aegon-targaryen",
  "characterName": "Prince Aegon Targaryen",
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
              "episode": "S1E2",
              "scene": "Dunk and Egg seek equipment at the tourney",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E2: “Hard Salt Beef” — HBO",
                "url": "https://press.wbd.com/na/property/knight-seven-kingdoms/synopses"
              },
              "evidence": {
                "title": "Prince Aegon Targaryen — episode cast",
                "url": "https://www.tvmaze.com/episodes/3391838/a-knight-of-the-seven-kingdoms-1x02-hard-salt-beef"
              }
            }
          ]
        }
      ]
    }
  ]
});
