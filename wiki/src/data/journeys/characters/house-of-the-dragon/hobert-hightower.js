import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "hobert-hightower",
  "characterName": "Hobert Hightower",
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
              "scene": "Hobert attends the oaths in the throne room at the Red Keep.",
              "source": {
                "title": "House of the Dragon S1E1 • Wiki of Westeros, Hobert Hightower",
                "url": "https://gameofthrones.fandom.com/wiki/Hobert_Hightower"
              },
              "evidence": {
                "title": "ScreenScripts, scene 26",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e01_the_heirs_of_the_dragon/#S26"
              }
            },
            {
              "episode": "S1E3",
              "scene": "Hobert presses Otto about Aegon’s claim before the party reaches the hunting camp.",
              "source": {
                "title": "House of the Dragon S1E3 • Wiki of Westeros, Hobert Hightower",
                "url": "https://gameofthrones.fandom.com/wiki/Hobert_Hightower"
              },
              "evidence": {
                "title": "A Wiki of Ice and Fire, TV episode summary",
                "url": "https://awoiaf.westeros.org/index.php/Second_of_His_Name"
              }
            }
          ]
        },
        {
          "placeId": "kingswood",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E3",
              "scene": "Hobert Hightower — S1E3, kingswood.",
              "source": {
                "title": "House of the Dragon S1E3 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Hobert Hightower — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Hobert_Hightower"
              }
            }
          ]
        },
        {
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E5",
              "scene": "The herald announces Hobert at the wedding feast in King’s Landing.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 18",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S18"
              },
              "evidence": {
                "title": "Wiki of Westeros, Hobert Hightower",
                "url": "https://gameofthrones.fandom.com/wiki/Hobert_Hightower"
              }
            }
          ]
        }
      ]
    }
  ]
});
