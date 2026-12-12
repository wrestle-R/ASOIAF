import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, CastleIcon, PauseIcon, PlayIcon, RotateCcwIcon, UsersIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { RealmLettering, RealmShading } from "./RealmShading.jsx";
import { sigils } from "../../data/blobAssets.json";
import { ThemeMusic } from "./ThemeMusic.jsx";
import { HouseAnnotation } from "./HouseAnnotation.jsx";
import { Button, buttonVariants } from "../ui/button.jsx";
import { useCinematicViewport } from "../../hooks/useCinematicViewport.js";
import { useRealmMotion } from "./useRealmMotion.js";
import { usePlaybackPaused } from "../../hooks/usePlaybackPaused.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { useCinematicLoadReady } from "../../hooks/usePageLoadReady.js";
import { getRealmCameraFrame, REALM_MAPS, REALM_TOUR } from "../../data/realmTour.js";
import { cn } from "../../lib/utils.js";
import { CinematicHeader } from "../brand/CinematicHeader.jsx";

const REALM_HOLD_MS = 420;

export function RealmTourPage() {
  const navigate = useNavigate();
  const phone = useMediaQuery("(max-width: 880px)");
  const [realmIndex, setRealmIndex] = useState(0);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(reduced);
  const [complete, setComplete] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));
  const frozen = usePlaybackPaused(paused);

  const realm = REALM_TOUR[realmIndex];
  const layout = phone ? "mobile" : "desktop";
  const map = REALM_MAPS[layout];
  const camera = realm.camera[layout];
  const {
    imageRef: mapImageRef,
    onImageError: handleMapImageError,
    onImageLoad: handleMapImageLoad,
    ready: autoplayReady,
  } = useCinematicLoadReady(map.image);

  useEffect(() => {
    document.title = "A Map of Ice and Fire";
  }, []);

  useEffect(() => {
    if (reduced) setPaused(true);
  }, [reduced]);

  const goToNext = useCallback(() => {
    if (complete) return;

    if (realmIndex === REALM_TOUR.length - 1) setComplete(true);
    else setRealmIndex((current) => current + 1);
  }, [complete, realmIndex]);

  const goToPrevious = useCallback(() => {
    if (!complete && realmIndex === 0) return;

    setComplete(false);
    setRealmIndex(complete
      ? REALM_TOUR.length - 1
      : (current) => Math.max(0, current - 1));
  }, [complete, realmIndex]);

  const stagePointerHandlers = useCinematicViewport({
    enabled: phone,
    onNext: goToNext,
    onPrevious: goToPrevious,
  });

  useLayoutEffect(() => {
    const updateViewport = () => setViewport({
      width: window.innerWidth,
      height: window.innerHeight,
    });
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    const handleArrowNavigation = (event) => {
      const target = event.target;
      if (
        event.defaultPrevented
        || event.altKey
        || event.ctrlKey
        || event.metaKey
        || event.shiftKey
        || target instanceof HTMLInputElement
        || target instanceof HTMLTextAreaElement
        || target instanceof HTMLSelectElement
        || target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "Escape") {
        event.preventDefault();
        navigate("/home");
        return;
      }

      if ((event.key === "ArrowRight" || event.key === "ArrowDown") && !complete) {
        event.preventDefault();
        goToNext();
      }

      if ((event.key === "ArrowLeft" || event.key === "ArrowUp") && (complete || realmIndex > 0)) {
        event.preventDefault();
        goToPrevious();
      }

      if ((event.key === " " || event.code === "Space") && !complete && !target.closest("button, a")) {
        event.preventDefault();
        setPaused((value) => !value);
      }
    };

    window.addEventListener("keydown", handleArrowNavigation);
    return () => window.removeEventListener("keydown", handleArrowNavigation);
  }, [complete, goToNext, goToPrevious, navigate, realmIndex]);

  useEffect(() => {
    if (complete || !autoplayReady || frozen || navigator.connection?.saveData) return;
    const next = REALM_TOUR[realmIndex + 1];
    if (!next) return;
    const preload = new Image();
    preload.fetchPriority = "low";
    preload.src = sigils[next.houseId].url;
    preload.decode().catch(() => {});
  }, [autoplayReady, complete, frozen, realmIndex]);

  const replay = useCallback(() => {
    setPaused(reduced);
    setComplete(false);
    setRealmIndex(0);
  }, [reduced]);

  const frame = useMemo(
    () => getRealmCameraFrame({
      viewportWidth: viewport.width,
      viewportHeight: viewport.height,
      map,
      camera,
      phone,
    }),
    [camera, map, phone, viewport.height, viewport.width],
  );

  const stageRef = useRealmMotion({
    shot: complete ? "overview" : realm.id, frame, viewport, complete, reduced,
    paused: frozen, ready: autoplayReady,
    duration: realm.duration + REALM_HOLD_MS, advance: goToNext,
  });
  const frameStyle = {
    width: `${frame.width}px`,
    height: `${frame.height}px`,
    left: `${frame.left}px`,
    top: `${frame.top}px`,
    transform: complete
      ? "translate3d(0, 0, 0) scale(1)"
      : `translate3d(${frame.translateX}px, ${frame.translateY}px, 0) scale(${frame.scale})`,
  };
  const marker = realm.marker[layout];
  const target = {
    x: frame.left + frame.translateX + frame.width * frame.scale * marker.x / map.width,
    y: frame.top + frame.translateY + frame.height * frame.scale * marker.y / map.height,
  };
  const noteBelow = phone && viewport.height > viewport.width
    ? realm.id === "north" || target.y < 205 || (viewport.height >= 780 && target.y < viewport.height * .52)
    : realm.id === "iron-islands" || (!phone && realm.id === "stormlands")
      || (target.y < viewport.height * .48 && target.x < viewport.width * .43);

  return (
    <main className="realm-tour">
      <section
        ref={stageRef}
        className={cn("realm-stage", complete && "is-complete", !autoplayReady && "is-loading")}
        aria-labelledby={complete ? undefined : "realm-title"}
        aria-label={complete ? "Complete map of the known world" : undefined}
        {...stagePointerHandlers}
      >
        <CinematicHeader actions={<ThemeMusic />} />
        <div className="realm-map-frame" style={frameStyle}>
          <img
            ref={mapImageRef}
            className="realm-map-image"
            src={map.image}
            alt="Political map of the nine realms of Westeros"
            width={map.width}
            height={map.height}
            fetchPriority="high"
            draggable="false"
            onError={handleMapImageError}
            onLoad={handleMapImageLoad}
          />
          {!complete && <RealmShading key={realm.id} realm={realm} map={map} layout={layout} />}
          {!complete && <RealmLettering realm={realm} map={map} layout={layout} />}
          <div className="realm-map-toning" aria-hidden="true" />
        </div>

        {!complete && (
          <>
            <div className="realm-vignette" aria-hidden="true" />
            <HouseAnnotation
              key={realm.id} realm={realm} target={target} viewport={viewport}
              noteBelow={noteBelow} layout={layout} mapScale={frame.width * frame.scale / map.width}
            />
            <div className={cn("realm-copy story-note", noteBelow && "note-below")} key={`copy-${realm.id}`}>
              <p className="story-tab">Fig. {String(realm.order).padStart(2, "0")}</p>
              <h1 id="realm-title">{realm.name}</h1>
              <div className="realm-details">
                <CastleIcon aria-hidden="true" strokeWidth={1.8} />{realm.seat}
              </div>
            </div>
          </>
        )}

        <div className={cn("realm-controls", complete && "realm-controls-complete")}>
          {complete ? (
            <>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="realm-control"
                onClick={replay}
              >
                <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />
                <span>Replay</span>
              </Button>
              <Link
                to="/home"
                className={buttonVariants({ size: "lg", className: "realm-control" })}
              >
                <UsersIcon data-icon="inline-start" aria-hidden="true" />
                <span>Explore Characters</span>
              </Link>
            </>
          ) : (
            <>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="realm-step-control"
                aria-label="Previous realm"
                disabled={realmIndex === 0}
                onClick={goToPrevious}
              >
                <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="realm-control"
                onClick={() => setPaused((value) => !value)}
              >
                {paused
                  ? <PlayIcon data-icon="inline-start" aria-hidden="true" />
                  : <PauseIcon data-icon="inline-start" aria-hidden="true" />}
                <span>{paused ? "Continue" : "Pause"}</span>
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="realm-step-control"
                aria-label="Next realm"
                onClick={goToNext}
              >
                <ArrowRightIcon data-icon="inline-start" aria-hidden="true" />
              </Button>
            </>
          )}
        </div>

        {!complete && (
          <nav className="realm-progress" aria-label="Jump to realm">
            {REALM_TOUR.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                title={item.name}
                onClick={() => setRealmIndex(index)}
                aria-current={realmIndex === index ? "step" : undefined}
                className={index < realmIndex ? "is-past" : index === realmIndex ? "is-current" : ""}
              >{String(item.order).padStart(2, "0")}<i /></button>
            ))}
          </nav>
        )}

        <p className="sr-only" aria-live="polite">
          {complete
            ? "Tour complete. The full map is now displayed."
            : `Realm ${realm.order}: ${realm.name}, ${realm.house}, ${realm.seat}`}
        </p>
      </section>
    </main>
  );
}
