import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "game-of-thrones",
  "seriesName": "Game of Thrones",
  "characterSlug": "benjen-stark",
  "characterName": "Benjen Stark",
  "totalSeasons": 8,
  "coverage": {
    "throughEpisode": "S8E6",
    "throughDate": "2019-05-19",
    "completionReason": "series-complete"
  },
  "seasons": [
    {
      "season": 1,
      "title": "Season 1",
      "summary": "",
      "stops": [
        {
          "placeId": "winterfell",
          "appearances": [
            {
              "episode": "S1E1",
              "scene": "The North — Winterfell; scene begins 0:41:19.",
              "source": {
                "title": "Game of Thrones S1E1: “Winter Is Coming” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-1/1-winter-is-coming"
              },
              "evidence": {
                "title": "Scene-level location index for S1E1",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            },
            {
              "episode": "S1E2",
              "scene": "The North — Winterfell; scene begins 0:20:07.",
              "source": {
                "title": "Game of Thrones S1E2: “The Kingsroad” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-1/2-the-kingsroad"
              },
              "evidence": {
                "title": "Scene-level location index for S1E2",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            }
          ],
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "scene-level depiction",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13"
        },
        {
          "placeId": "castle-black",
          "appearances": [
            {
              "episode": "S1E3",
              "scene": "The Wall — Castle Black; scene begins 0:38:17.",
              "source": {
                "title": "Game of Thrones S1E3: “Lord Snow” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-1/3-lord-snow"
              },
              "evidence": {
                "title": "Scene-level location index for S1E3",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            }
          ],
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "scene-level depiction",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13"
        }
      ]
    },
    {
      "season": 6,
      "title": "Season 6",
      "summary": "",
      "stops": [
        {
          "placeId": "haunted-forest",
          "appearances": [
            {
              "episode": "S6E10",
              "scene": "North of the Wall — The Haunted Forest; scene begins 0:56:05.",
              "source": {
                "title": "Game of Thrones S6E10: “The Winds of Winter” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-6/10-the-winds-of-winter"
              },
              "evidence": {
                "title": "Scene-level location index for S6E10",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            }
          ],
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "scene-level depiction",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13"
        }
      ]
    },
    {
      "season": 7,
      "title": "Season 7",
      "summary": "",
      "stops": [
        {
          "placeId": "haunted-forest",
          "appearances": [
            {
              "episode": "S7E6",
              "scene": "North of the Wall — The Haunted Forest; scene begins 0:58:03.",
              "source": {
                "title": "Game of Thrones S7E6: “Beyond the Wall” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-7/6-beyond-the-wall"
              },
              "evidence": {
                "title": "Scene-level location index for S7E6",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            }
          ],
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "scene-level depiction",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13"
        }
      ]
    }
  ]
});
