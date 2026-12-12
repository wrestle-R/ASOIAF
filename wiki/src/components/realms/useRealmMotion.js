import { useLayoutEffect, useRef } from "react";
import { realmFlight } from "../../lib/mapMotion.js";

// Keep the collage's 30 fps choreography and scale the entire shot together,
// including the progress bar and the reading hold.
const HOUSE_SPEED = 1.5;
const ms = frames => frames * 1000 / (30 * HOUSE_SPEED);

export function useRealmMotion({ shot, frame, viewport, paused, ready, reduced, complete, duration, advance }) {
  const stage = useRef(null);
  const last = useRef(null);
  const animations = useRef([]);
  const timer = useRef(null);
  const frozen = useRef(paused);

  useLayoutEffect(() => {
    frozen.current = paused;
    for (const animation of [timer.current, ...animations.current]) {
      if (!animation) continue;
      if (animation.playState === "finished") continue;
      if (paused) animation.pause();
      else animation.play();
    }
  }, [paused]);

  useLayoutEffect(() => {
    if (!ready || complete) return;
    // Use a separate timeline so resizing never restarts the hold.
    const progress = stage.current.querySelector(".realm-progress .is-current i");
    const clock = progress.animate(reduced ? [] : [{ scale: "0 1" }, { scale: "1 1" }], duration / HOUSE_SPEED);
    timer.current = clock;
    clock.onfinish = advance;
    if (frozen.current) clock.pause();
    return () => {
      timer.current = null;
      clock.onfinish = null;
      clock.cancel();
    };
  }, [advance, complete, duration, ready, reduced, shot]);

  useLayoutEffect(() => {
    const root = stage.current;
    const camera = root.querySelector(".realm-map-frame");
    const previous = last.current;
    const sameSize = previous?.viewport === viewport;
    const changed = previous?.shot !== shot;
    if (!ready) return;
    const current = { shot, frame, viewport, complete, transform: camera.style.transform };
    last.current = current;
    const active = [];
    animations.current = active;
    const animate = (node, keyframes, options) => {
      const animation = node.animate(keyframes, options);
      active.push(animation);
      return animation;
    };
    if (changed && !reduced && !frozen.current && camera.animate) {
      if (complete) {
        animate(camera, [{ transform: previous?.transform ?? "none" }, { transform: camera.style.transform }],
          { duration: ms(30), easing: "cubic-bezier(.3,0,.16,1)" });
      } else {
        const opening = !previous;
        if (opening || previous.complete || !sameSize) {
          // Start from a centred, edge-to-edge overview. With no previous
          // destination to leave, a single push avoids a stationary pullback.
          const scale = Math.max((viewport.width + 1) / frame.width, (viewport.height + 1) / frame.height);
          const x = (viewport.width - frame.width * scale) / 2 - frame.left;
          const y = (viewport.height - frame.height * scale) / 2 - frame.top;
          animate(camera, [
            { transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})` },
            { transform: camera.style.transform },
          ], { delay: opening ? ms(8) : 0, duration: ms(30), easing: "cubic-bezier(.3,0,.16,1)", fill: "backwards" });
        } else {
          animate(camera, realmFlight(previous.frame, frame, viewport.width, viewport.height), ms(30));
        }

        // Stagger the first page behind the raven's flight without extending
        // the shot or delaying input. Subsequent stops keep their usual pace.
        const cue = frames => ms(frames + (opening ? 8 : 0));
        animate(root.querySelector(".pencil-pass"), [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }],
          { delay: cue(15), duration: ms(33), easing: "steps(40)", fill: "backwards" });
        const title = root.querySelector(".realm-copy h1");
        const land = (selector, delay) => animate(root.querySelector(selector), [
          { transform: "translateY(-8px) scale(.92)", opacity: 0 },
          { transform: "translateY(1px) scale(1.035)", opacity: 1, offset: .7 },
          { transform: "none", opacity: 1 },
        ], { delay: cue(delay), duration: ms(8), fill: "backwards" });
        land(".realm-copy", opening ? 10 : 2);
        land(".story-tab", opening ? 13 : 5);
        animate(title, [{ clipPath: "inset(-20% 100% -20% -8%)" }, { clipPath: "inset(-20% -8% -20% -8%)" }],
          { delay: cue(opening ? 15 : 8), duration: ms(title.textContent.length), easing: `steps(${title.textContent.length})`, fill: "backwards" });
        land(".realm-details", opening ? 25 : 21);
        land(".realm-sigil", 29);
        land(".house-ink", 33);
        root.querySelectorAll(".story-stroke").forEach((stroke, index) => {
          animate(stroke, [{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }], {
            delay: cue([37, 47, 50][index]), duration: ms([10, 3, 8][index]),
            easing: "steps(12)", fill: "backwards",
          });
        });
      }
    }
    return () => {
      // When Next interrupts a flight, resume from the actual on-screen
      // position. Reading the computed matrix once avoids per-frame layout.
      const flight = active.find(animation => animation.effect.target === camera);
      if (flight && flight.playState !== "finished") {
        current.transform = getComputedStyle(camera).transform;
        const pose = new DOMMatrixReadOnly(current.transform);
        current.frame = { ...frame, scale: pose.a, translateX: pose.e, translateY: pose.f };
      }
      for (const animation of active) {
        animation.onfinish = null;
        animation.cancel();
      }
      animations.current = [];
    };
  }, [complete, frame, ready, reduced, shot, viewport]);

  return stage;
}
