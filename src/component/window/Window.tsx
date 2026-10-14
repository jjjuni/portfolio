import { AnimatePresence, motion } from "framer-motion";
import { useRef } from "react";
import useWindowStore, { windowZIndex } from "../../stores/useWindowStore";
import About from "../about/About";
import Projects from "../projects/Projects";
import Skills from "../skills/Skills";
import ResizeHandles from "./ResizeHandles";
import {
  startWindowMove,
  toggleMaximize,
  windowAnimation,
} from "./windowGestures";
import WindowTitleBar from "./WindowTitleBar";

const CONTENT = { About, Skills, Projects };
type Name = keyof typeof CONTENT;

export default function Window({ name }: { name: Name }) {
  const {
    open,
    minimized,
    order,
    focusWindow,
    closeWindow,
    setMinimized,
    toggleFullscreen,
  } = useWindowStore();
  const isMinimized = minimized[name];
  const Content = CONTENT[name];

  const windowRef = useRef<HTMLDivElement>(null);

  return (
    <AnimatePresence>
      {open[name] && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={windowAnimation(isMinimized)}
          inert={isMinimized}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{
            duration: 0.2,
            ease: "easeInOut",
          }}
          ref={windowRef}
          onPointerDown={() => focusWindow(name)}
          style={{ zIndex: windowZIndex(order, name) }}
          className={`
            absolute
            flex flex-col
            left-[10%] top-[10%] h-4/5 w-4/5
            max-md:left-[3%] max-md:top-[14%] max-md:h-[72%] max-md:w-[94%]
            rounded-xl
            border border-white/20

            bg-white/[0.50]

            backdrop-blur-xl

            before:pointer-events-none
            before:absolute
            before:inset-[1px]
            before:rounded-xl
            before:border
            before:border-white/10
            before:content-['']

            after:pointer-events-none
            after:absolute
            after:left-[10%]
            after:right-[10%]
            after:top-0
            after:h-px
            after:bg-white/40
            after:blur-[1px]
            after:content-['']
            shadow-[0_20px_60px_rgba(0,0,0,0.3)]

            ${isMinimized ? "pointer-events-none" : ""}
          `}
        >
          {/* Header */}
          <WindowTitleBar
            title={name}
            onMoveStart={(e) => startWindowMove(e, windowRef.current)}
            onClose={() => closeWindow(name)}
            onMinimize={() => setMinimized(name, true)}
            onMaximize={() => {
              toggleMaximize(windowRef.current);
              toggleFullscreen(name);
            }}
          />
          {/* Browser Content */}
          <div className="@container w-full h-full overflow-auto scrollbar-custom rounded-b-xl">
            <Content />
          </div>
          <ResizeHandles target={windowRef} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
