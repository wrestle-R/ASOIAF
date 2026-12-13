import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "game-of-thrones",
  "seriesName": "Game of Thrones",
  "characterSlug": "three-eyed-raven",
  "characterName": "Three-Eyed Raven",
  "totalSeasons": 8,
  "coverage": {
    "throughEpisode": "S8E6",
    "throughDate": "2019-05-19",
    "completionReason": "series-complete"
  },
  "seasons": [
    {
      "season": 4,
      "title": "Season 4",
      "summary": "",
      "stops": [
        {
          "placeId": "three-eyed-raven-cave",
          "appearances": [
            {
              "episode": "S4E10",
              "scene": "North of the Wall — The Three-Eyed Raven; scene begins 0:40:00.",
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
    },
    {
      "season": 6,
      "title": "Season 6",
      "summary": "",
      "stops": [
        {
          "placeId": "three-eyed-raven-cave",
          "appearances": [
            {
              "episode": "S6E2",
              "scene": "North of the Wall — The Three-Eyed Raven; scene begins 0:04:53.",
              "source": {
                "title": "Game of Thrones S6E2: “Home” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-6/2-home"
              },
              "evidence": {
                "title": "Scene-level location index for S6E2",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            },
            {
              "episode": "S6E3",
              "scene": "North of the Wall — The Three-Eyed Raven; scene begins 0:20:27.",
              "source": {
                "title": "Game of Thrones S6E3: “Oathbreaker” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-6/3-oathbreaker"
              },
              "evidence": {
                "title": "Scene-level location index for S6E3",
                "url": "https://github.com/jeffreylancaster/game-of-thrones/blob/master/data/episodes.json"
              }
            },
            {
              "episode": "S6E5",
              "scene": "North of the Wall — The Three-Eyed Raven; scene begins 0:19:49.",
              "source": {
                "title": "Game of Thrones S6E5: “The Door” — HBO",
                "url": "https://www.hbo.com/game-of-thrones/season-6/5-the-door"
              },
              "evidence": {
                "title": "Scene-level location index for S6E5",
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
