import { useEffect, useRef, useState } from "react";
import { Volume2Icon, VolumeXIcon } from "lucide-react";
import { playGuitarTheme } from "../../audio/guitarTheme.js";

const preference = "atlas-music-muted";

export function ThemeMusic() {
  const toggle = useRef(null);
  const button = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    let audio;
    let started = false;
    let muted = false;
    try {
      muted = localStorage.getItem(preference) === "true";
    } catch { /* Storage is optional. */ }

    function sync() {
      const running = audio.state === "running";
      if (running && !started) {
        started = true;
        playGuitarTheme(audio);
      }
      setPlaying(running);
    }

    function update() {
      if (muted || document.hidden) {
        audio?.suspend().catch(() => {});
        return;
      }
      if (!audio) {
        try {
          audio = new AudioContext();
        } catch {
          setAvailable(false);
          return;
        }
        audio.onstatechange = sync;
      }
      // A browser can leave resume() pending until a user gesture. Never
      // put it on the map's critical path or claim that audio has started.
      if (audio.state === "running") sync();
      else audio.resume().catch(() => {});
    }

    function unlock(event) {
      if (muted || audio?.state === "running" || button.current?.contains(event.target)) return;
      if (event.type === "keydown" && ![" ", "ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      if (event.target.closest?.("a") || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      update();
    }

    toggle.current = () => {
      muted = audio?.state === "running";
      try {
        localStorage.setItem(preference, String(muted));
      } catch { /* Keep the choice for this visit. */ }
      update();
    };
    update();
    window.addEventListener("pointerup", unlock);
    window.addEventListener("keydown", unlock);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.removeEventListener("pointerup", unlock);
      window.removeEventListener("keydown", unlock);
      document.removeEventListener("visibilitychange", update);
      if (audio) {
        audio.onstatechange = null;
        audio.close().catch(() => {});
      }
    };
  }, []);

  if (!available) return null;
  const label = playing ? "Mute Game of Thrones guitar theme" : "Play Game of Thrones guitar theme";
  return (
    <button type="button" ref={button} className="theme-music"
      title={label} aria-label={label} onClick={() => toggle.current?.()}>
      {playing ? <Volume2Icon aria-hidden="true" /> : <VolumeXIcon aria-hidden="true" />}
      <span>Music</span>
    </button>
  );
}
