import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "laena-velaryon",
  "characterName": "Laena Velaryon",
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
              "scene": "Young Laena watches the tourney with her brother Laenor.",
              "source": {
                "title": "House of the Dragon S1E1 • The Heirs of the Dragon, shooting script",
                "url": "https://tvwriting.co.uk/tv_scripts/2021/Drama/House_of_the_Dragon_1x01_-_The_Heirs_of_the_Dragon.pdf"
              },
              "evidence": {
                "title": "ScreenScripts, scene 15",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e01_the_heirs_of_the_dragon/#S15"
              }
            }
          ]
        },
        {
          "placeId": "driftmark",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E5",
              "scene": "Laena greets the king’s delegation at High Tide before the wedding.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 6",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S6"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/We_Light_the_Way"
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
              "scene": "Laena dances with Daemon at the wedding celebrations in the capital.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 26",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S26"
              },
              "evidence": {
                "title": "Wiki of Westeros, Laena Velaryon",
                "url": "https://gameofthrones.fandom.com/wiki/Laena_Velaryon"
              }
            }
          ]
        },
        {
          "placeId": "pentos",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E6",
              "scene": "Laena Velaryon — S1E6, pentos.",
              "source": {
                "title": "House of the Dragon S1E6 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Laena Velaryon — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Laena_Velaryon"
              }
            }
          ]
        }
      ]
    }
  ]
});
