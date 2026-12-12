import { BookOpenIcon, MapIcon, UsersIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

export function AtlasNav({ hasCharacterLink = true }) {
  return (
    <nav className="atlas-nav" aria-label="Primary navigation">
      <NavLink to="/" end aria-label="Realm map">
        <MapIcon aria-hidden="true" /><span>Realm map</span>
      </NavLink>
      {hasCharacterLink && (
        <NavLink to="/home" aria-label="Characters">
          <UsersIcon aria-hidden="true" /><span>Characters</span>
        </NavLink>
      )}
      <NavLink to="/docs" aria-label="The archives">
        <BookOpenIcon aria-hidden="true" /><span>The archives</span>
      </NavLink>
    </nav>
  );
}
