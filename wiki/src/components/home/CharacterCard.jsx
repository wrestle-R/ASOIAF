import { memo } from "react";
import { Link } from "react-router-dom";
import { Portrait } from "./Portrait.jsx";

export const CharacterCard = memo(function CharacterCard({ character, index }) {
  return (
    <article
      className="character-card"
      style={{ "--entry-delay": `${(index < 4 ? index * 30 : 0)}ms` }}
    >
      <Link to={character.journeyUrl} aria-label={`Explore ${character.name}'s journey`}>
        <figure>
          <Portrait src={character.portrait?.url} name={character.name} />
          <figcaption>{character.seriesName}</figcaption>
        </figure>
        <div className="character-card-copy">
          <div>
            <h2>{character.name}</h2>
            <p>{character.title || character.family || "Season journey"}</p>
          </div>
          <span className="character-explore" aria-hidden="true">
            Explore
            <svg
              viewBox="0 0 38 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 10C14 21 17 0 35 7" strokeDasharray="1 4" />
              <path d="m30 2 6 5-7 4" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
});
