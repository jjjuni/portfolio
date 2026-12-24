import { motion } from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { FolderDockIcon, SkillsIcon, VelogIcon } from "../../assets/svgs";
import { PROFILE } from "../../constants/About";
import { PROJECTS } from "../../constants/Projects";
import useWindowStore from "../../stores/useWindowStore";

const DESKTOP_ICONS = [
  {
    title: "About",
    icon: <img src={"/mimo.png"} alt="" width={40} height={40} />,
  },
  {
    title: "Skills",
    icon: <SkillsIcon className={`size-10`} />,
  },
  {
    title: "Projects",
    icon: <FolderDockIcon className={`size-10`} />,
  },
  {
    title: "Velog",
    icon: <VelogIcon className={`size-10`} />,
    href: "https://velog.io/@jjjjuni",
  },
];

const FEATURED = [
  { title: "소도시로", note: "강원도 소도시 기반 AI 일정 추천 서비스" },
  { title: "Colbrush", note: "오픈소스 개발자 대회 기업 대표상" },
];

export default function Content() {
  const { openProject, openWindow } = useWindowStore();
  // set when a drag starts so the release that ends the drag is not treated as a click
  const dragged = useRef(false);
  const desktopRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={desktopRef}
      className="
        relative z-100 h-dvh w-screen overflow-hidden
        flex flex-col gap-8 p-6
        md:p-12 lg:flex-row lg:items-start lg:justify-between
      "
    >
      <div className={`flex flex-wrap gap-2 md:gap-6`}>
        {DESKTOP_ICONS.map((item) => {
          // external sites are real links: window.open is silently dropped by popup blockers
          const Tag = (
            item.href ? motion.a : motion.button
          ) as typeof motion.button;
          const tagProps = item.href
            ? {
                href: item.href,
                target: "_blank",
                rel: "noreferrer",
                onClick: (e: MouseEvent) => {
                  if (dragged.current) e.preventDefault();
                  dragged.current = false;
                },
              }
            : {
                type: "button" as const,
                onTap: () =>
                  !dragged.current &&
                  openWindow(item.title as "About" | "Skills" | "Projects"),
              };
          return (
            <Tag
              key={item.title}
              {...tagProps}
              drag
              dragMomentum={false}
              dragConstraints={desktopRef}
              dragElastic={0}
              onPointerDown={() => (dragged.current = false)}
              onDragStart={() => (dragged.current = true)}
              className={`
              flex w-18 md:w-20 cursor-pointer flex-col items-center gap-1 px-2 pb-1.5
              rounded-md transition-colors duration-100
              hover:bg-black/5 focus-visible:bg-black/10 focus-visible:outline-2 focus-visible:outline-white
            `}
            >
              <div className={`p-1.5 pointer-events-none`}>{item.icon}</div>
              <div
                className={`text-white leading-[1.2] text-[14px] drop-shadow`}
              >
                {item.title}
              </div>
            </Tag>
          );
        })}
      </div>

      <aside
        className="
          w-full md:w-80 flex flex-col gap-5 p-5
          rounded-2xl border border-white/30 bg-white/60 backdrop-blur-xl
          shadow-[0_8px_32px_rgba(0,0,0,0.15)]
        "
      >
        <div className={`flex flex-row items-center gap-4`}>
          <img
            src={"/profile.webp"}
            alt={`${PROFILE.name} 프로필 사진`}
            className={`size-14 rounded-full object-cover object-top`}
          />
          <div className={`flex flex-col`}>
            <h1 className={`text-[20px] font-bold text-text-primary`}>
              {PROFILE.name}
            </h1>
            <p className={`text-[14px] text-text-secondary`}>{PROFILE.role}</p>
          </div>
        </div>
        <p className={`text-[14px] leading-relaxed text-text-secondary`}>
          {PROFILE.overview}
        </p>
        <div className={`flex flex-col gap-1`}>
          <p className={`px-2 text-[12px] font-semibold text-text-muted`}>
            대표 프로젝트
          </p>
          {FEATURED.map(({ title, note }) => {
            const Icon = PROJECTS.find((p) => p.title === title)!.icon;
            return (
              <button
                key={title}
                type="button"
                onClick={() => openProject(title)}
                className={`
                  flex flex-row items-center gap-3 rounded-lg px-2 py-2 text-left cursor-pointer
                  hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-text-primary
                `}
              >
                <Icon className={`size-8 shrink-0`} />
                <span className={`flex flex-col`}>
                  <span
                    className={`text-[14px] font-semibold text-text-primary`}
                  >
                    {title}
                  </span>
                  <span className={`text-[12px] text-text-muted`}>{note}</span>
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
