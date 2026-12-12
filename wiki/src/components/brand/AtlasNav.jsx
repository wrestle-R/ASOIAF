import { MapIcon, UsersIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

export function AtlasNav({ hasCharacterLink = true, children }) {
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
      {children}
    </nav>
  );
}
