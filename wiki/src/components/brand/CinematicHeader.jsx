import { AtlasNav } from "./AtlasNav.jsx";
import { NavLink } from "react-router-dom";
import { BrandMark } from "./BrandMark.jsx";
import { cn } from "../../lib/utils.js";

export function CinematicHeader({ children, actions }) {
  return (
    <header className={cn("cinematic-header", children && "has-back-link")}>
      {children || (
        <NavLink className="cinematic-brand" to="/home" aria-label="A Map of Ice and Fire home">
          <BrandMark />
          <span><strong>A Map of Ice and Fire</strong></span>
        </NavLink>
      )}
      {children && <span className="cinematic-emblem" aria-hidden="true"><BrandMark /><span>A Map of Ice and Fire</span></span>}
      <AtlasNav hasCharacterLink={!children}>{actions}</AtlasNav>
    </header>
  );
}
