import { create } from "zustand";

// About / Skills / Projects each have their own window, plus one for a project's details
export type WindowKey = "About" | "Skills" | "Projects" | "project";

const closed: Record<WindowKey, boolean> = {
  About: false,
  Skills: false,
  Projects: false,
  project: false,
};

type WindowState = {
  open: Record<WindowKey, boolean>;
  // a minimized window stays mounted (keeping its size and position) and waits in the Dock
  minimized: Record<WindowKey, boolean>;
  // full screen windows hide the Dock until the pointer reaches the bottom edge
  fullscreen: Record<WindowKey, boolean>;
  // back to front; a window's place here is its stacking order
  order: WindowKey[];
  currentProject: string | null;

  openWindow: (key: WindowKey) => void;
  closeWindow: (key: WindowKey) => void;
  focusWindow: (key: WindowKey) => void;
  setMinimized: (key: WindowKey, value: boolean) => void;
  toggleFullscreen: (key: WindowKey) => void;
  openProject: (title: string) => void;
};

const toFront = (order: WindowKey[], key: WindowKey) => [
  ...order.filter((k) => k !== key),
  key,
];

const useWindowStore = create<WindowState>((set) => ({
  open: closed,
  minimized: closed,
  fullscreen: closed,
  order: [],
  currentProject: null,

  openWindow(key) {
    set((state) => ({
      open: { ...state.open, [key]: true },
      minimized: { ...state.minimized, [key]: false },
      order: toFront(state.order, key),
    }));
  },
  closeWindow(key) {
    set((state) => ({
      open: { ...state.open, [key]: false },
      minimized: { ...state.minimized, [key]: false },
      fullscreen: { ...state.fullscreen, [key]: false },
      order: state.order.filter((k) => k !== key),
    }));
  },
  focusWindow(key) {
    set((state) =>
      state.order.at(-1) === key ? state : { order: toFront(state.order, key) },
    );
  },
  setMinimized(key, value) {
    set((state) => ({
      minimized: { ...state.minimized, [key]: value },
      // restoring a window also brings it to the front
      ...(value ? {} : { order: toFront(state.order, key) }),
    }));
  },
  toggleFullscreen(key) {
    set((state) => ({
      fullscreen: { ...state.fullscreen, [key]: !state.fullscreen[key] },
    }));
  },
  openProject(title) {
    set((state) => ({
      currentProject: title,
      open: { ...state.open, project: true },
      minimized: { ...state.minimized, project: false },
      order: toFront(state.order, "project"),
    }));
  },
}));

// windows sit above the desktop (z-100) and below the Dock (z-999)
export const windowZIndex = (order: WindowKey[], key: WindowKey) =>
  101 + order.indexOf(key);

export default useWindowStore;
