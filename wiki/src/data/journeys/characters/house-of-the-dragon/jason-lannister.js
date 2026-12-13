import { createJourney } from "../../builders.js";

export default createJourney({
  "seriesSlug": "house-of-the-dragon",
  "seriesName": "House of the Dragon",
  "characterSlug": "jason-lannister",
  "characterName": "Jason Lannister",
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
          "placeId": "kingswood",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "television episode and character record",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S1E3",
              "scene": "Jason Lannister — S1E3, kingswood.",
              "source": {
                "title": "House of the Dragon S1E3 — HBO/WBD synopsis",
                "url": "https://press.wbd.com/us/property/house-dragon/synopses"
              },
              "evidence": {
                "title": "Jason Lannister — television character record",
                "url": "https://gameofthrones.fandom.com/wiki/Jason_Lannister"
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
              "scene": "The herald announces Jason as the Lannisters enter the wedding feast.",
              "source": {
                "title": "House of the Dragon S1E5 • ScreenScripts, scene 18",
                "url": "https://screenscripts.com/house-of-the-dragon/s01e05_we_light_the_way/#S18"
              },
              "evidence": {
                "title": "Wiki of Westeros, episode synopsis",
                "url": "https://gameofthrones.fandom.com/wiki/We_Light_the_Way"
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
          "placeId": "red-fork",
          "depiction": "depicted",
          "reviewStatus": "accepted",
          "evidenceType": "Scene cross-check",
          "reviewer": "ASOIAF map audit",
          "auditDate": "2026-12-13",
          "appearances": [
            {
              "episode": "S3E1",
              "scene": "Jason’s force breaks at the Red Fork. The regional pin includes the retreat and does not locate his exact death.",
              "source": {
                "title": "House of the Dragon S3E1 • Wiki of Westeros, Jason Lannister",
                "url": "https://gameofthrones.fandom.com/wiki/Jason_Lannister"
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
