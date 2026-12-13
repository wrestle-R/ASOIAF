import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "jon-roxton",
  "characterName": "Jon Roxton",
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
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E4",
              "scene": "Roxton carries a message from Storm’s End to Ormund at the Footly residence in Tumbleton. His later mission takes him away from the town.",
              "source": {
                "title": "House of the Dragon S3E4 • Wiki of Westeros, Jon Roxton",
                "url": "https://gameofthrones.fandom.com/wiki/Jon_Roxton"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            },
            {
              "episode": "S3E6",
              "scene": "Jon Roxton — S3E6, tumbleton.",
              "source": {
                "title": "House of the Dragon S3E6 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E6: “Faceless Men\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Faceless_Men_(episode)"
              }
            }
          ]
        }
      ]
    }
  ]
});
