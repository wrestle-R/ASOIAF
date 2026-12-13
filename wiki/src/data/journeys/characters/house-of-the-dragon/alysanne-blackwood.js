import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "alysanne-blackwood",
  "characterName": "Alysanne Blackwood",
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
          "evidenceType": "Scene and setting",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Alysanne joins the Riverlands campaign and witnesses the arrival of the Winter Wolves.",
              "source": {
                "title": "House of the Dragon S3E1 • Wiki of Westeros, Alysanne Blackwood",
                "url": "https://gameofthrones.fandom.com/wiki/Alysanne_Blackwood"
              },
              "evidence": {
                "title": "TVmaze episode credits",
                "url": "https://www.tvmaze.com/episodes/3605061/house-of-the-dragon-3x01-salt-and-sea-fire-and-blood"
              }
            }
          ]
        },
        {
          "placeId": "tumbleton",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E8",
              "scene": "Alysanne commands Riverlanders with Oscar during the attack on a gate at Tumbleton.",
              "source": {
                "title": "House of the Dragon S3E8 • Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Treasons_at_Tumbleton"
              },
              "evidence": {
                "title": "Natalie Bochenski, Tumbleton recap",
                "url": "https://www.nataliebochenski.com/season-three-recaps-1/2026/8/14/s3e8-the-treasons-at-tumbleton"
              }
            }
          ]
        }
      ]
    }
  ]
});
