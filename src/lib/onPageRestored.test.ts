import { afterEach, describe, expect, it, vi } from "vitest";
import { onPageRestored } from "./onPageRestored";

const pageshow = (persisted: boolean) => Object.assign(new Event("pageshow"), { persisted });

afterEach(() => vi.unstubAllGlobals());

describe("onPageRestored", () => {
  it("runs only for a page restored by Back, until cleaned up", () => {
    const page = new EventTarget();
    vi.stubGlobal("window", page);
    const restored = vi.fn();
    const stop = onPageRestored(restored);
    page.dispatchEvent(pageshow(false));
    expect(restored).not.toHaveBeenCalled();
    page.dispatchEvent(pageshow(true));
    expect(restored).toHaveBeenCalledTimes(1);
    stop();
    page.dispatchEvent(pageshow(true));
    expect(restored).toHaveBeenCalledTimes(1);
  });
});
