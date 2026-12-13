import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "game-of-thrones",
  "seriesName": "Game of Thrones",
  "characterSlug": "jojen-reed",
  "characterName": "Jojen Reed",
  "totalSeasons": 8,
  "coverage": {
    "throughEpisode": "S8E6",
    "throughDate": "2019-05-19",
    "completionReason": "series-complete"
  },
  "seasons": [
    {
      "season": 3,
      "title": "Season 3",
      "summary": "",
      "stops": [
        {
          "placeId": "the-gift",
          "appearances": [
            {
              "episode": "S3E9",
              "scene": "The North — The Gift; scene begins 0:14:44.",
              "source": {
                "title": "Game of Thrones S3E9: “The Rains of Castamere” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-3/9-the-rains-of-castamere"
              },
              "evidence": {
                "title": "Scene-level location index for S3E9",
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
          "placeId": "nightfort",
          "appearances": [
            {
              "episode": "S3E10",
              "scene": "The Wall — Nightfort; scene begins 0:12:54.",
              "source": {
                "title": "Game of Thrones S3E10: “Mhysa” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-3/10-mhysa"
              },
              "evidence": {
                "title": "Scene-level location index for S3E10",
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
      "season": 4,
      "title": "Season 4",
      "summary": "",
      "stops": [
        {
          "placeId": "crasters-keep",
          "appearances": [
            {
              "episode": "S4E4",
              "scene": "North of the Wall — Craster's Keep; scene begins 0:45:49.",
              "source": {
                "title": "Game of Thrones S4E4: “Oathkeeper” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-4/4-oathkeeper"
              },
              "evidence": {
                "title": "Scene-level location index for S4E4",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            },
            {
              "episode": "S4E5",
              "scene": "North of the Wall — Craster's Keep; scene begins 0:36:57.",
              "source": {
                "title": "Game of Thrones S4E5: “First of His Name” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-4/5-first-of-his-name"
              },
              "evidence": {
                "title": "Scene-level location index for S4E5",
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
          "placeId": "three-eyed-raven-cave",
          "appearances": [
            {
              "episode": "S4E10",
              "scene": "North of the Wall — The Three-Eyed Raven; scene begins 0:34:31.",
              "source": {
                "title": "Game of Thrones S4E10: “The Children” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-4/10-the-children"
              },
              "evidence": {
                "title": "Scene-level location index for S4E10",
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
