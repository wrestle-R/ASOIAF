import { AtlasNav } from "./AtlasNav.jsx";
import { NavLink } from "react-router-dom";
import { BrandMark } from "./BrandMark.jsx";

export function CinematicHeader({ children, actions }) {
  return (
    <header className="cinematic-header">
      {children || (
        <NavLink className="cinematic-brand" to="/home" aria-label="A Map of Ice and Fire home">
          <BrandMark />
          <span><strong>A Map of Ice and Fire</strong></span>
        </NavLink>
      )}
      <AtlasNav hasCharacterLink={!children}>{actions}</AtlasNav>
    </header>
  );
}
