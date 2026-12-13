import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "orwyle",
  "characterName": "Orwyle",
  "totalSeasons": 3,
  "coverage": {
    "throughEpisode": "S3E8",
    "throughDate": "2026-08-09",
    "completionReason": "season-complete"
  },
  "seasons": [
    {
      "season": 1,
      "stops": [
        {
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E6",
              "scene": "Orwyle attends the Red Keep council as Grand Maester during the Blackwood and Bracken dispute.",
              "source": {
                "title": "House of the Dragon S1E6 • Wiki of Westeros, Orwyle",
                "url": "https://gameofthrones.fandom.com/wiki/Orwyle"
              },
              "evidence": {
                "title": "The Ringer, changes to the small council",
                "url": "https://www.theringer.com/2022/09/27/house-of-the-dragon/house-of-the-dragon-episode-6-breakdown"
              }
            }
          ]
        }
      ]
    },
    {
      "season": 2,
      "stops": [
        {
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E4",
              "scene": "Orwyle personally delivers the requested tea to Alicent in the Red Keep.",
              "source": {
                "title": "House of the Dragon S2E4 • ScreenScripts, scene 5",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e04_the_red_dragon_and_the_gold/#S5"
              },
              "evidence": {
                "title": "Radio Times, Orwyle and Alicent",
                "url": "https://www.radiotimes.com/tv/fantasy/house-of-dragon-season-2-episode-4-alicent-drink-explained/"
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E4",
              "scene": "Orwyle — S3E4, kings landing.",
              "source": {
                "title": "House of the Dragon S3E4 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "House of the Dragon S3E4: “Tumbleton\" — televised episode record",
                "url": "https://gameofthrones.fandom.com/wiki/Tumbleton_(episode)"
              }
            }
          ]
        }
      ]
    }
  ]
});
