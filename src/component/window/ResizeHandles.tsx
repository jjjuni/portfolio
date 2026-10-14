import type { PointerEvent, RefObject } from "react";
import { clamp, track } from "./windowGestures";

const MIN_WIDTH = 360;
const MIN_HEIGHT = 260;

type Edges = { l?: boolean; r?: boolean; t?: boolean; b?: boolean };

// all four edges and corners; edges are thin so the title bar stays draggable
const HANDLES: { edges: Edges; cursor: string; className: string }[] = [
  {
    edges: { t: true },
    cursor: "ns-resize",
    className: "top-0 left-3 right-3 h-1.5",
  },
  {
    edges: { b: true },
    cursor: "ns-resize",
    className: "bottom-0 left-3 right-3 h-2",
  },
  {
    edges: { l: true },
    cursor: "ew-resize",
    className: "left-0 top-3 bottom-3 w-2",
  },
  {
    edges: { r: true },
    cursor: "ew-resize",
    className: "right-0 top-3 bottom-3 w-2",
  },
  {
    edges: { t: true, l: true },
    cursor: "nwse-resize",
    className: "top-0 left-0 size-3",
  },
  {
    edges: { t: true, r: true },
    cursor: "nesw-resize",
    className: "top-0 right-0 size-3",
  },
  {
    edges: { b: true, l: true },
    cursor: "nesw-resize",
    className: "bottom-0 left-0 size-4",
  },
  {
    edges: { b: true, r: true },
    cursor: "nwse-resize",
    className: "bottom-0 right-0 size-4",
  },
];

export default function ResizeHandles({
  target,
}: {
  target: RefObject<HTMLDivElement | null>;
}) {
  const start = (e: PointerEvent<HTMLDivElement>, { l, r, t, b }: Edges) => {
    const el = target.current;
    if (!el) return;
    e.stopPropagation();
    e.preventDefault();

    // the desktop fills the viewport from 0,0, so viewport coords are the window's left/top
    const rect = el.getBoundingClientRect();
    const [startX, startY] = [e.clientX, e.clientY];

    track(e, (ev) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      // the opposite edge stays put; nothing may cross the screen edge
      if (r) {
        el.style.width = `${clamp(rect.width + dx, MIN_WIDTH, window.innerWidth - rect.left)}px`;
      }
      if (l) {
        const left = clamp(rect.left + dx, 0, rect.right - MIN_WIDTH);
        el.style.left = `${left}px`;
        el.style.width = `${rect.right - left}px`;
      }
      if (b) {
        el.style.height = `${clamp(rect.height + dy, MIN_HEIGHT, window.innerHeight - rect.top)}px`;
      }
      if (t) {
        const top = clamp(rect.top + dy, 0, rect.bottom - MIN_HEIGHT);
        el.style.top = `${top}px`;
        el.style.height = `${rect.bottom - top}px`;
      }
    });
  };

  return (
    <>
      {HANDLES.map(({ edges, cursor, className }) => (
        <div
          key={className}
          aria-hidden
          // inline cursor: the global custom cursor rule on div would override a utility class
          style={{ cursor, touchAction: "none" }}
          className={`absolute z-10 ${className}`}
          onPointerDown={(e) => start(e, edges)}
        />
      ))}
    </>
  );
}
