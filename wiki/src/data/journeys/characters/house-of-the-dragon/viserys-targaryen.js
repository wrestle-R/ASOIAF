import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "viserys-targaryen",
  "characterName": "Viserys Targaryen",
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
              "episode": "S1E8",
              "scene": "Rhaenyra introduces her sons Aegon and Viserys to their grandfather in the king’s chambers.",
              "source": {
                "title": "House of the Dragon S1E8 • ScreenScripts, scene 9",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e08_the_lord_of_the_tides/#S9"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Lord_of_the_Tides"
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
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E3",
              "scene": "Rhaenyra entrusts her two youngest sons to Rhaena. They leave Dragonstone by ship with the Vale party.",
              "source": {
                "title": "House of the Dragon S2E3 • Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/The_Burning_Mill"
              },
              "evidence": {
                "title": "NPR, departure for the Vale",
                "url": "https://www.kpcw.org/npr-top-stories/2024-06-30/house-of-the-dragon-season-2-episode-3-make-it-make-sense"
              }
            }
          ]
        },
        {
          "placeId": "eyrie",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E6",
              "scene": "The younger princes play with Stormcloud in Jeyne’s household. Use the episode showing them there, not the earlier discussion of their arrival.",
              "source": {
                "title": "House of the Dragon S2E6 • Dexerto, Stormcloud at the Eyrie",
                "url": "https://www.dexerto.com/tv-movies/house-of-the-dragon-stormcloud-and-riders-explained-2832865/"
              },
              "evidence": {
                "title": "Wiki of Westeros, Viserys Targaryen",
                "url": "https://gameofthrones.fandom.com/wiki/Viserys_Targaryen_(son_of_Rhaenyra)"
              }
            }
          ]
        },
        {
          "placeId": "bloody-gate",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E7",
              "scene": "Jeyne sees the younger boys’ party leave through the Bloody Gate. Their intended destination is not shown.",
              "source": {
                "title": "House of the Dragon S2E7 • Winter Is Coming, departure through the Bloody Gate",
                "url": "https://winteriscoming.net/posts/house-of-the-dragon-episode-207-the-red-sowing-easter-eggs-and-secrets-01j3y0f34rgr"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            }
          ]
        }
      ]
    }
  ]
});
