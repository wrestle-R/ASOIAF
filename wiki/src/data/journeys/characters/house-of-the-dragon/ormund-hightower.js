import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "ormund-hightower",
  "characterName": "Ormund Hightower",
  "totalSeasons": 3,
  "coverage": {
    "throughEpisode": "S3E8",
    "throughDate": "2026-08-09",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 3,
      "stops": [
        {
          "placeId": "tumbleton",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E3",
              "scene": "Ormund Hightower — S3E3, tumbleton.",
              "source": {
                "title": "House of the Dragon S3E3 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E3: “Rhaenyra Triumphant\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Rhaenyra_Triumphant"
              }
            }
          ]
        }
      ]
    }
  ]
});
