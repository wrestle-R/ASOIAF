import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "roderick-dustin",
  "characterName": "Roderick Dustin",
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
          "placeId": "red-fork",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Roderick joins Daemon and Oscar after the Red Fork fighting, presenting the outcome of the Winter Wolves’ pursuit.",
              "source": {
                "title": "House of the Dragon S3E1 • Wiki of Westeros, Roderick Dustin",
                "url": "https://gameofthrones.fandom.com/wiki/Roderick_Dustin"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            }
          ]
        },
        {
          "placeId": "tumbleton",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E8",
              "scene": "Roderick Dustin — S3E8, tumbleton.",
              "source": {
                "title": "House of the Dragon S3E8 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E8: “The Treasons at Tumbleton\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/The_Treasons_at_Tumbleton"
              }
            }
          ]
        }
      ]
    }
  ]
});
