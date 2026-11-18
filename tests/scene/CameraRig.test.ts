import { describe, expect, it } from "vitest";
import { getFocusFrame } from "@/components/scene/CameraRig";

describe("CameraRig focus framing", () => {
  it("raises the selected node into the safe area when the mobile observatory sheet overlays the canvas", () => {
    const frame = getFocusFrame({ x: 10, y: 24, z: -4 }, true);

    expect(frame.target.y).toBe(16);
    expect(frame.position.y).toBe(-6);
  });

  it("keeps the desktop focus framing centered", () => {
    const frame = getFocusFrame({ x: 10, y: 24, z: -4 }, false);

    expect(frame.target.y).toBe(25.5);
    expect(frame.position.y).toBe(-6);
  });
});
