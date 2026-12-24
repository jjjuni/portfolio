import { motion } from "framer-motion";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  EmailDockIcon,
  FolderDockIcon,
  GithubIcon,
  LinkedinIcon,
  SkillsIcon,
} from "../../assets/svgs";
import { PROJECTS } from "../../constants/Projects";
import useWindowStore, { type WindowKey } from "../../stores/useWindowStore";

export default function Dock() {
  const {
    open,
    minimized,
    fullscreen,
    order,
    currentProject,
    openWindow,
    setMinimized,
  } = useWindowStore();

  // like macOS full screen: while a visible window fills the screen the Dock tucks away,
  // and slides back up when the pointer reaches the bottom edge (or focus moves into it)
  const [peek, setPeek] = useState(false);
  const autoHide = order.some((k) => open[k] && !minimized[k] && fullscreen[k]);
  const hidden = autoHide && !peek;
  const stripRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  // hide only once the pointer has left both the Dock and the strip around it
  const hideUnlessMovingWithin = (e: PointerEvent) => {
    const to = e.relatedTarget as Node | null;
    if (stripRef.current?.contains(to) || dockRef.current?.contains(to)) return;
    setPeek(false);
  };

  const APP_ICONS = {
    About: <img src={"/mimo.png"} alt="" width={40} height={40} />,
    Skills: <SkillsIcon width={40} height={40} />,
    Projects: <FolderDockIcon width={40} height={40} />,
  };

  const DOCK_ITEMS: {
    title: string;
    icon: ReactNode;
    onClick?: () => void;
    href?: string;
  }[] = [
    ...(["About", "Skills", "Projects"] as const).map((name) => ({
      title: name,
      icon: APP_ICONS[name],
      onClick: () => openWindow(name),
    })),
    {
      title: "Email",
      icon: <EmailDockIcon width={40} height={40} />,
      onClick: () => {
        window.location.assign("mailto:0210leejun@gmail.com");
      },
    },
    {
      title: "LinkedIn",
      // the mark fills its viewBox, so it is inset to match the other 40px icons
      icon: <LinkedinIcon width={40} height={40} className="p-1" />,
      href: "https://www.linkedin.com/in/junheelee0210/",
    },
    {
      title: "GitHub",
      icon: <GithubIcon color={"#2d2d2d"} width={40} height={40} />,
      href: "https://github.com/jjjuni",
    },
  ];

  // minimized windows wait to the right of a divider, like macOS, in the order they were stacked
  const ProjectIcon = PROJECTS.find((p) => p.title === currentProject)?.icon;
  const iconFor = (key: WindowKey) =>
    key === "project"
      ? ProjectIcon && <ProjectIcon width={40} height={40} />
      : APP_ICONS[key];
  const MINIMIZED_ITEMS = order
    .filter((key) => open[key] && minimized[key])
    .map((key) => ({
      key,
      title: key === "project" ? (currentProject ?? "") : key,
      icon: iconFor(key),
    }));

  return (
    <>
      {autoHide && (
        <div
          ref={stripRef}
          aria-hidden
          // thin edge to reveal; while revealed it grows behind the Dock so moving up to it keeps it open
          className={`fixed inset-x-0 bottom-0 z-998 ${peek ? "h-28" : "h-2"}`}
          onPointerEnter={() => setPeek(true)}
          onPointerLeave={hideUnlessMovingWithin}
        />
      )}
      <div
        className={`
        fixed bottom-5 left-1/2 z-999
        -translate-x-1/2
        transition-transform duration-300 ease-out
        ${hidden ? "translate-y-[calc(100%+1.5rem)]" : ""}

        flex items-center

        rounded-[22px]
        border border-white/20

        bg-white/[0.12]

        p-2

        shadow-[0_8px_32px_rgba(0,0,0,0.25)]
        backdrop-blur-2xl

        before:pointer-events-none
        before:absolute
        before:inset-[1px]
        before:rounded-[20px]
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
      `}
        onClick={(e) => e.stopPropagation()}
        ref={dockRef}
        onPointerLeave={hideUnlessMovingWithin}
        onFocus={() => setPeek(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPeek(false);
        }}
      >
        <div className="relative flex items-end gap-2 max-md:gap-1.5">
          {DOCK_ITEMS.map((item) => (
            <DockButton
              key={item.title}
              label={item.title}
              icon={item.icon}
              onClick={item.onClick}
              href={item.href}
            />
          ))}
          {MINIMIZED_ITEMS.length > 0 && (
            <span
              aria-hidden
              className="mx-1 h-10 w-px self-center bg-white/40"
            />
          )}
          {MINIMIZED_ITEMS.map((item) => (
            <DockButton
              key={item.key}
              label={`${item.title} 창 다시 열기`}
              icon={item.icon}
              onClick={() => setMinimized(item.key, false)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

const DockButton = ({
  label,
  icon,
  onClick,
  href,
}: {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  href?: string;
}) => {
  // external sites are real links: window.open is silently dropped by popup blockers
  const Tag = (href ? motion.a : motion.button) as typeof motion.button;
  const tagProps = href
    ? { href, target: "_blank", rel: "noreferrer" }
    : { type: "button" as const };

  return (
    <Tag
      {...tagProps}
      aria-label={label}
      title={label}
      whileHover={{
        scale: 1.2,
        y: -8,
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20,
      }}
      className="
      relative
      flex h-14 w-14 max-md:h-11 max-md:w-11 max-md:[&>span>*]:size-8
      items-center justify-center

      rounded-2xl

      border border-white/20

      bg-white/[0.15]

      shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]
      backdrop-blur-xl

      transition-colors
      hover:bg-white/[0.28]
    "
    >
      <span className="drop-shadow-sm">{icon}</span>
    </Tag>
  );
};
