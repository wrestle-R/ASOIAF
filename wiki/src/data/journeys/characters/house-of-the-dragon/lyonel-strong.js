import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "lyonel-strong",
  "characterName": "Lyonel Strong",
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
              "episode": "S1E1",
              "scene": "Lyonel advises Viserys at the Red Keep’s small council table as master of laws.",
              "source": {
                "title": "House of the Dragon S1E1 • The Heirs of the Dragon, shooting script",
                "url": "https://tvwriting.co.uk/tv_scripts/2021/Drama/House_of_the_Dragon_1x01_-_The_Heirs_of_the_Dragon.pdf"
              },
              "evidence": {
                "title": "ScreenScripts, scene 5",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e01_the_heirs_of_the_dragon/#S5"
              }
            }
          ]
        },
        {
          "placeId": "harrenhal",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E6",
              "scene": "Lyonel Strong — S1E6, harrenhal.",
              "source": {
                "title": "House of the Dragon S1E6 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Lyonel Strong — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Lyonel_Strong"
              }
            }
          ]
        }
      ]
    }
  ]
});
