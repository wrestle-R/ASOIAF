import { describe, expect, it } from "vitest";
import { getRealmCameraFrame, REALM_MAPS, REALM_TOUR } from "../src/data/realmTour.js";
import { realmFlight } from "../src/lib/mapMotion.js";

describe("realm flights", () => {
  it.each([[1440, 900], [390, 844], [844, 390], [320, 568]])(
    "stays inside the original artwork in both directions at %i × %i", (width, height) => {
      const phone = width <= 880;
      const layout = phone ? "mobile" : "desktop";
      const frames = REALM_TOUR.map(realm => getRealmCameraFrame({
        viewportWidth: width,
        viewportHeight: height,
        map: REALM_MAPS[layout],
        camera: realm.camera[layout],
        phone,
      }));
      const visits = [...frames, ...frames.slice(0, -1).reverse()];
      for (const [index, from] of visits.slice(0, -1).entries()) {
        const to = visits[index + 1];
        const poses = realmFlight(from, to, width, height).map(({ transform }) => {
          const [, x, y, z] = transform.match(/translate3d\(([^p]+)px, ([^p]+)px, 0\) scale\(([^)]+)\)/);
          return { x: Number(x), y: Number(y), scale: Number(z) };
        });
        for (const [pose, frame] of [[poses[0], from], [poses.at(-1), to]]) {
          expect(pose.x).toBeCloseTo(frame.translateX);
          expect(pose.y).toBeCloseTo(frame.translateY);
          expect(pose.scale).toBeCloseTo(frame.scale);
        }
        for (const pose of poses) {
          const left = from.left + pose.x;
          const top = from.top + pose.y;
          expect(left).toBeLessThanOrEqual(.01);
          expect(top).toBeLessThanOrEqual(.01);
          expect(left + from.width * pose.scale).toBeGreaterThanOrEqual(width - .01);
          expect(top + from.height * pose.scale).toBeGreaterThanOrEqual(height - .01);
        }
      }
    },
  );
});
