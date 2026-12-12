import { lazy, Suspense } from "react";
import { PageLoading } from "./components/brand/Opening.jsx";
import { Navigate, Route, Routes } from "react-router-dom";

const HomePage = lazy(() =>
  import("./components/home/HomePage.jsx").then((module) => ({
    default: module.HomePage,
  })),
);
const CharacterJourneyPage = lazy(() =>
  import("./components/journey/CharacterJourneyPage.jsx").then((module) => ({
    default: module.CharacterJourneyPage,
  })),
);
const NotFoundPage = lazy(() =>
  import("./components/not-found/NotFoundPage.jsx").then((module) => ({
    default: module.NotFoundPage,
  })),
);
const RealmTourPage = lazy(() =>
  import("./components/realms/RealmTourPage.jsx").then((module) => ({
    default: module.RealmTourPage,
  })),
);

export default function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/" element={<RealmTourPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route
          path="/journeys/:seriesSlug/:characterSlug"
          element={<CharacterJourneyPage />}
        />
        <Route path="/wiki" element={<Navigate replace to="/home" />} />
        <Route
          path="/danerys"
          element={
            <Navigate
              replace
              to="/journeys/game-of-thrones/daenerys-targaryen"
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
