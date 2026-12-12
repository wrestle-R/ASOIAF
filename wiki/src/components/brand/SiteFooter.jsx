import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark.jsx";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" to="/home"><BrandMark /><span>A Map of Ice and Fire</span></Link>
      <p>Westeros &amp; Essos</p>
      <Link to="/">Explore the realm map ↗</Link>
    </footer>
  );
}
