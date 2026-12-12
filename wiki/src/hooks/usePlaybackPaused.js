import { useEffect, useState } from "react";

// Hidden tabs must not consume a chapter or jump ahead on the next frame.
export function usePlaybackPaused(paused) {
  const [hidden, setHidden] = useState(() => document.hidden);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return paused || hidden;
}
