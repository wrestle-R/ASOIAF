import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "sharako-lohar",
  "characterName": "Sharako Lohar",
  "totalSeasons": 3,
  "coverage": {
    "throughEpisode": "S3E8",
    "throughDate": "2026-08-09",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 2,
      "stops": [
        {
          "placeId": "western-essos",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Regional placement",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E8",
              "scene": "Tyland meets Admiral Lohar in Essos before the fleet sails for the Gullet. The marker represents the region.",
              "source": {
                "title": "House of the Dragon S2E8 • Nerdist, the Triarchy and the Gullet",
                "url": "https://nerdist.com/article/house-of-the-dragon-battle-of-the-gullet-explained-spoiler-free/"
              },
              "evidence": {
                "title": "GamesRadar+, the Triarchy in the season finale",
                "url": "https://www.gamesradar.com/entertainment/fantasy-shows/who-are-the-triarchy-lohar-in-the-house-of-the-dragon-season-2-finale-explained/"
              }
            }
          ]
        }
      ]
    },
    {
      "season": 3,
      "stops": [
        {
          "placeId": "gullet",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Sharako Lohar — S3E1, gullet.",
              "source": {
                "title": "House of the Dragon S3E1 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E1: “Salt and Sea, Fire and Blood\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Salt_and_Sea%2C_Fire_and_Blood"
              }
            }
          ]
        }
      ]
    }
  ]
});
