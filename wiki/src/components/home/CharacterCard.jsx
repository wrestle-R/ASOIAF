import { memo } from "react";
import { Link } from "react-router-dom";
import { Portrait } from "./Portrait.jsx";

export const CharacterCard = memo(function CharacterCard({ character, index }) {
  const available = character.journeyStatus === "published";
  const deferred = character.journeyStatus === "deferred";
  const actionLabel = available
    ? `Open ${character.name}'s season journey`
    : deferred
      ? `View ${character.name}'s journey status`
      : `Preview ${character.name}'s journey status`;

  return (
    <article
      className="character-card"
      data-journey-status={character.journeyStatus}
      style={{ "--entry-delay": `${(index < 4 ? index * 30 : 0)}ms` }}
    >
      <Link to={character.journeyUrl} aria-label={actionLabel}>
        <figure>
          <Portrait src={character.portrait?.url} name={character.name} />
          <span className="character-portrait-action" aria-hidden="true">
            ↗
          </span>
          <figcaption>{character.seriesName}</figcaption>
        </figure>
        <div className="character-card-copy">
          <div>
            <h2>{character.name}</h2>
            <p>{character.title || character.family || "Season journey"}</p>
          </div>
          <div className="character-card-footer">
            <span
              className="journey-status"
              data-status={character.journeyStatus}
            >
              {available
                ? `Journey ready · ${character.journeyCoverage?.throughEpisode || "Verified route"}`
                : "Route in progress"}
            </span>
            <span className="character-card-arrow" aria-hidden="true">
              {available
                ? "Explore ↗"
                : deferred
                  ? "View status ↗"
                  : "Preview ↗"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
});
