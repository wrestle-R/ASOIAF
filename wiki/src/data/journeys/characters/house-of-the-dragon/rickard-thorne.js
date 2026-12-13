import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "rickard-thorne",
  "characterName": "Rickard Thorne",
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
          "placeId": "kings-landing",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene and setting",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E3",
              "scene": "Rickard escorts Alicent to the Grand Sept. Her talk with Rhaenyra inside takes place away from her guards.",
              "source": {
                "title": "House of the Dragon S2E3 • Wiki of Westeros, Rickard Thorne",
                "url": "https://gameofthrones.fandom.com/wiki/Rickard_Thorne"
              },
              "evidence": {
                "title": "ScreenScripts, scene 27",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e03_the_burning_mill/#S27"
              }
            },
            {
              "episode": "S2E6",
              "scene": "Rickard escorts the queens away from the Grand Sept when the crowd turns on them.",
              "source": {
                "title": "House of the Dragon S2E6 • ScreenScripts, scene 22",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e06_smallfolk/#S22"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/Smallfolk_(episode)"
              }
            }
          ]
        },
        {
          "placeId": "kingswood",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E7",
              "scene": "Rickard camps with Alicent in the Kingswood during her retreat from court.",
              "source": {
                "title": "House of the Dragon S2E7 • Wiki of Westeros, Rickard Thorne",
                "url": "https://gameofthrones.fandom.com/wiki/Rickard_Thorne"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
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
              "episode": "S2E8",
              "scene": "Rickard reports the return of Aemond to Alicent and Helaena before leaving for Dragonstone.",
              "source": {
                "title": "House of the Dragon S2E8 • Wiki of Westeros, Rickard Thorne",
                "url": "https://gameofthrones.fandom.com/wiki/Rickard_Thorne"
              },
              "evidence": {
                "title": "ScreenScripts, scene 7",
                "url": "https://screenscripts.com/house-of-the-dragon/s02e08_the_queen_who_ever_was/#S7"
              }
            }
          ]
        },
        {
          "placeId": "dragonstone",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S2E8",
              "scene": "Rickard accompanies Alicent on her secret crossing. The private audience is Alicent’s. The following episode shows the pair returning together.",
              "source": {
                "title": "House of the Dragon S2E8 • Wiki of Westeros, Rickard Thorne",
                "url": "https://gameofthrones.fandom.com/wiki/Rickard_Thorne"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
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
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Rickard returns with Alicent from Dragonstone in the morning.",
              "source": {
                "title": "House of the Dragon S3E1 • Wiki of Westeros, Rickard Thorne",
                "url": "https://gameofthrones.fandom.com/wiki/Rickard_Thorne"
              },
              "evidence": {
                "title": "House of the Dragon Timeline, episode chronology",
                "url": "https://houseofthedragontimeline.com/"
              }
            },
            {
              "episode": "S3E2",
              "scene": "Rickard confronts the arriving royal couple at the Red Keep before the Gold Cloaks intervene.",
              "source": {
                "title": "House of the Dragon S3E2 • ScreenScripts, scene 16",
                "url": "https://screenscripts.com/house-of-the-dragon/s03e02_queens_landing/#S16"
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
