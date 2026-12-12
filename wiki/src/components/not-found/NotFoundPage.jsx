import { useEffect } from "react";
import { ArrowLeftIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../ui/button.jsx";
import { SiteHeader } from "../brand/SiteHeader.jsx";
import { SiteFooter } from "../brand/SiteFooter.jsx";

export function NotFoundPage() {

  useEffect(() => {
    document.title = "Page Not Found | A Map of Ice and Fire";
  }, []);

  return (
    <main className="not-found-page site-theme">
      <SiteHeader />
      <section className="not-found-card" aria-labelledby="not-found-title">
        <p className="eyebrow">Off the map</p>
        <strong className="not-found-code" aria-hidden="true"><span>4</span><span>0</span><span>4</span></strong>
        <h1 id="not-found-title">This page has been lost to history.</h1>
        <p className="not-found-copy">
          Try the realm map or look up a character to find their route.
        </p>
        <nav className="not-found-actions" aria-label="Page not found navigation">
          <Link to="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
            <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
            Realm Map
          </Link>
          <Link to="/home" className={buttonVariants({ size: "lg" })}>
            <UsersIcon data-icon="inline-start" aria-hidden="true" />
            Explore Characters
          </Link>
        </nav>
      </section>
      <SiteFooter />
    </main>
  );
}
