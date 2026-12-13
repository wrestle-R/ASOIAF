import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "a-knight-of-the-seven-kingdoms",
  "seriesName": "A Knight of the Seven Kingdoms",
  "characterSlug": "ser-humfrey-beesbury",
  "characterName": "Ser Humfrey Beesbury",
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
              "scene": "Beesbury fights alongside his brother-in-law Hardyng on Dunk’s side. Dunk hears of both deaths after the trial.",
              "source": {
                "title": "A Knight of the Seven Kingdoms S1E5 • ScreenScripts, scene 20",
                "url": "https://screenscripts.com/a-knight-of-the-seven-kingdoms/s01e05_in_the_name_of_the_mother/#S20"
              },
              "evidence": {
                "title": "Wiki of Westeros, Ser Humfrey Beesbury",
                "url": "https://gameofthrones.fandom.com/wiki/Humfrey_Beesbury"
              }
            }
          ]
        }
      ]
    }
  ]
});
