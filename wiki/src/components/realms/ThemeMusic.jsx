import { useEffect, useRef, useState } from "react";
import { Music2Icon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { playGuitarTheme } from "../../audio/guitarTheme.js";

export function ThemeMusic() {
  const toggle = useRef(null);
  const button = useRef(null);
  const [status, setStatus] = useState("waiting");

  useEffect(() => {
    let audio;
    let started = false;
    // Mute only applies to this visit. A fresh map always requests music.
    let muted = false;

    function sync() {
      const running = audio.state === "running";
      if (running && !started) {
        started = true;
        playGuitarTheme(audio);
      }
      setStatus(muted ? "muted" : running ? "playing" : "waiting");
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
          setStatus("unavailable");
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

  if (status === "unavailable") return null;
  const Icon = status === "playing" ? Volume2Icon : status === "muted" ? VolumeXIcon : Music2Icon;
  const label = status === "playing" ? "Mute Game of Thrones guitar theme" : "Play Game of Thrones guitar theme";
  return (
    <button type="button" ref={button} className="theme-music"
      title={label} aria-label={label} onClick={() => toggle.current?.()}>
      <Icon aria-hidden="true" />
      <span>Music</span>
    </button>
  );
}
