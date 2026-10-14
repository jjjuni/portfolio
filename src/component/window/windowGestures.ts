import type { PointerEvent } from "react";

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// follow the pointer until release; capture keeps events coming even outside the element
export const track = (
  e: PointerEvent<HTMLElement>,
  onMove: (ev: globalThis.PointerEvent) => void,
) => {
  const handle = e.currentTarget;
  handle.setPointerCapture(e.pointerId);
  const end = () => {
    handle.removeEventListener("pointermove", onMove);
    handle.removeEventListener("pointerup", end);
    handle.removeEventListener("pointercancel", end);
  };
  handle.addEventListener("pointermove", onMove);
  handle.addEventListener("pointerup", end);
  handle.addEventListener("pointercancel", end);
};

// move a window by its title bar, always keeping it fully on screen
export const startWindowMove = (
  e: PointerEvent<HTMLElement>,
  el: HTMLElement | null,
) => {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const [offsetX, offsetY] = [e.clientX - rect.left, e.clientY - rect.top];

  track(e, (ev) => {
    el.style.left = `${clamp(ev.clientX - offsetX, 0, window.innerWidth - el.offsetWidth)}px`;
    el.style.top = `${clamp(ev.clientY - offsetY, 0, window.innerHeight - el.offsetHeight)}px`;
  });
};

// green button: fill the whole screen like macOS full screen (the Dock hides),
// or go back to the size and place before that
export const toggleMaximize = (el: HTMLElement | null) => {
  if (!el) return;
  el.style.transition =
    "left 200ms ease, top 200ms ease, width 200ms ease, height 200ms ease";
  setTimeout(() => (el.style.transition = ""), 220);

  const saved = el.dataset.restore;
  if (saved) {
    Object.assign(el.style, JSON.parse(saved));
    delete el.dataset.restore;
    return;
  }
  const { left, top, width, height } = el.style;
  el.dataset.restore = JSON.stringify({ left, top, width, height });
  // percentages keep it filling the screen if the browser is resized
  Object.assign(el.style, {
    left: "0px",
    top: "0px",
    width: "100%",
    height: "100%",
  });
};

// yellow button: shrink down toward the Dock; the window stays mounted so it comes back as it was
export const windowAnimation = (minimized: boolean) =>
  minimized
    ? { opacity: 0, scale: 0.2, y: "45vh" }
    : { opacity: 1, scale: 1, y: 0 };
