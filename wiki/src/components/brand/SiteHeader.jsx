import { AtlasNav } from "./AtlasNav.jsx";
import { NavLink } from "react-router-dom";
import { useDismissOpening } from "./Opening.jsx";
import { BrandMark } from "./BrandMark.jsx";

export function SiteHeader() {
  useDismissOpening();
  return (
    <header className="site-header">
      <NavLink
        to="/home"
        className="site-brand"
        aria-label="A Map of Ice and Fire home"
      >
        <BrandMark />
        <span className="site-wordmark">
          <strong>A Map of Ice and Fire</strong>
        </span>
      </NavLink>
      <AtlasNav />
    </header>
  );
}
