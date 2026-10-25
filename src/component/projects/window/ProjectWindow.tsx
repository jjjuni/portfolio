import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  COLBRUSH_DETAIL,
  EMOTREE_DETAIL,
  ONIER_DETAIL,
  PHARMQUEST_DETAIL,
  PORTFOLIO_DETAIL,
  SODOSIRO_DETAIL,
  BFMARKET_DETAIL,
  TRAVLOOM_DETAIL,
} from "../../../constants/Projects";
import { LIGHTEN_ON_DARK, STACK_ICONS } from "../../../constants/Stack";
import useWindowStore, { windowZIndex } from "../../../stores/useWindowStore";
import ResizeHandles from "../../window/ResizeHandles";
import {
  startWindowMove,
  toggleMaximize,
  windowAnimation,
} from "../../window/windowGestures";
import Award from "../../common/Award";
import WindowTitleBar from "../../window/WindowTitleBar";
import Part from "../part/Part";
import BgLabel from "./BgLabel";
import Divider from "./Divider";
import ImageSlider from "./ImageSlider";
import ProjectSection from "./ProjectSection";

const ProjectWindow = () => {
  const {
    open,
    minimized,
    order,
    currentProject,
    focusWindow,
    closeWindow,
    setMinimized,
    toggleFullscreen,
  } = useWindowStore();
  const isMinimized = minimized.project;

  const windowRef = useRef<HTMLDivElement>(null);

  const [projectDetail, setProjectDetail] = useState<ProjectDetail | null>(
    null,
  );

  useEffect(() => {
    switch (currentProject) {
      case "어디약":
        setProjectDetail(PHARMQUEST_DETAIL);
        break;

      case "떠나,봄":
        setProjectDetail(TRAVLOOM_DETAIL);
        break;

      case "Colbrush":
        setProjectDetail(COLBRUSH_DETAIL);
        break;

      case "EMOTree":
        setProjectDetail(EMOTREE_DETAIL);
        break;

      case "ONIER":
        setProjectDetail(ONIER_DETAIL);
        break;

      case "Portfolio":
        setProjectDetail(PORTFOLIO_DETAIL);
        break;

      case "소도시로":
        setProjectDetail(SODOSIRO_DETAIL);
        break;

      case "절친마켓":
        setProjectDetail(BFMARKET_DETAIL);
        break;

      default:
        setProjectDetail(null);
        break;
    }
  }, [currentProject]);

  return (
    <AnimatePresence>
      {projectDetail && open.project && (
        <motion.div
          id="Project-modal"
          ref={windowRef}
          onPointerDown={() => focusWindow("project")}
          style={{ zIndex: windowZIndex(order, "project") }}
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={windowAnimation(isMinimized)}
          inert={isMinimized}
          exit={{
            opacity: 0,
            scale: 0.9,
          }}
          transition={{
            duration: 0.2,
            ease: "easeInOut",
          }}
          className={`
            absolute
            left-[15%]
            top-[15%]
            max-md:left-[3%]
            max-md:top-[14%]

            flex
            h-7/10
            w-7/10
            max-md:h-[72%]
            max-md:w-[94%]

            flex-col

            overflow-hidden

            rounded-xl

            border
            border-white/20

            bg-white/[0.60]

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
            title={currentProject}
            onMoveStart={(e) => startWindowMove(e, windowRef.current)}
            onClose={() => closeWindow("project")}
            onMinimize={() => setMinimized("project", true)}
            onMaximize={() => {
              toggleMaximize(windowRef.current);
              toggleFullscreen("project");
            }}
          />

          {/* Browser Content */}
          <div
            className="
              h-full
              w-full

              overflow-auto

              scrollbar-custom

              rounded-b-xl

              @container
            "
          >
            {/* Project Header */}
            <div className="flex w-full flex-col">
              <div className="relative flex w-full flex-col justify-end">
                <div className="relative w-full">
                  <img
                    src={projectDetail.background}
                    className="block w-full"
                    draggable={false}
                    alt={`${projectDetail.title} 대표 이미지`}
                  />

                  {/* dark fade under the overlaid info; not needed once the info moves below */}
                  <div
                    className="
                      absolute
                      bottom-0
                      h-2/3
                      w-full

                      bg-gradient-to-t
                      from-[#232323]
                      to-[#23232300]

                      pointer-events-none
                      @max-window-sm:hidden
                    "
                  />
                </div>

                {/* Project Info: over the image on wide windows, as regular content below it on narrow ones */}

                <div
                  className="
                    absolute
                    bottom-0
                    z-10

                    flex
                    w-full
                    flex-row
                    justify-between
                    gap-6

                    px-12
                    py-8

                    @max-window-md:px-8
                    @max-window-md:py-6

                    @max-window-sm:static
                    @max-window-sm:flex-col
                    @max-window-sm:gap-3
                    @max-window-sm:px-7
                    @max-window-sm:pt-6
                    @max-window-sm:pb-0
                  "
                >
                  {/* Left */}

                  <div
                    className="
                      flex
                      min-w-0
                      flex-col

                      gap-4

                      @max-window-md:gap-2
                    "
                  >
                    <div className="flex flex-col">
                      {/* on narrow windows the links sit at the right end of the title row */}
                      <div className="flex items-center justify-between gap-3">
                        {projectDetail.logo}
                        <ProjectLinks
                          links={projectDetail.links}
                          className="hidden @max-window-sm:flex"
                        />
                      </div>

                      <p
                        className="
                          truncate
                          px-1

                          text-12-14-16
                          font-light
                          text-border
                          @max-window-sm:whitespace-normal
                          @max-window-sm:text-text-secondary
                        "
                      >
                        {projectDetail.desc}
                      </p>
                    </div>

                    {/* Skills: techs without an icon yet are left out */}
                    <ul className="flex flex-row flex-wrap gap-3">
                      {projectDetail.skills.map((name) => {
                        const Icon = STACK_ICONS[name];
                        return (
                          Icon && (
                            <li key={name} title={name}>
                              <Icon
                                role="img"
                                aria-label={name}
                                className={`size-7 @max-window-md:size-5 ${LIGHTEN_ON_DARK.has(name) ? "logo-on-dark" : ""}`}
                              />
                            </li>
                          )
                        );
                      })}
                    </ul>
                  </div>

                  {/* Right */}
                  <div className="flex shrink-0 flex-col justify-between gap-3">
                    <ProjectLinks
                      links={projectDetail.links}
                      className="flex justify-end @max-window-sm:hidden"
                    />

                    {/* Project Info */}
                    <div
                      className="
                        flex
                        flex-col
                        items-end

                        gap-2.5

                        text-end
                        text-[14px]
                        leading-none
                        text-border

                        @max-window-md:gap-2
                        @max-window-md:text-[12px]

                        @max-window-sm:items-start
                        @max-window-sm:text-start
                        @max-window-sm:text-text-muted
                      "
                    >
                      <p>{projectDetail.period}</p>

                      <p>{projectDetail.team}</p>

                      <div className="flex flex-row flex-wrap gap-1">
                        {projectDetail.parts.map((part, i) => (
                          <Part key={i} part={part} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex w-full flex-col gap-8 px-7 pb-12 @max-window-md:px-4">
                {/* Overview */}
                <ProjectSection label="프로젝트 개요" className={`pt-8`}>
                  <div className="text-12-14-16 leading-relaxed text-text-secondary">
                    {projectDetail.intro}
                  </div>
                </ProjectSection>

                {/* Award */}

                {projectDetail.award && (
                  <>
                    <Divider />

                    <ProjectSection label="Award">
                      {projectDetail.award.map((award, i) => {
                        const Icon = award.icon;

                        return (
                          <Award
                            key={i}
                            Icon={Icon}
                            iconClassName="size-5"
                            title={award.title}
                            result={award.result}
                          />
                        );
                      })}
                    </ProjectSection>
                  </>
                )}

                {/* Development */}

                <Divider />

                <ProjectSection
                  label={projectDetail.developmentLabel || "Development"}
                >
                  <div className="grid grid-cols-1 gap-6 @window-lg:grid-cols-3 @window-lg:gap-3">
                    {projectDetail.development.map((item, i) => (
                      <DevelopmentCard key={item.key} index={i} item={item} />
                    ))}
                  </div>
                </ProjectSection>

                {/* Trouble Shooting */}

                <Divider />

                <ProjectSection label="Trouble Shooting">
                  <div className="flex flex-col gap-4">
                    {projectDetail.troubleShooting.map((item, i) => (
                      <div key={i} className="flex flex-col gap-2">
                        {item.label && <BgLabel text={item.label} />}

                        {item.desc.map((desc, j) =>
                          desc.outcome ? (
                            <TroubleFlow key={j} item={desc} />
                          ) : (
                            <TroubleItem
                              key={j}
                              trouble={desc.trouble}
                              solution={desc.solution}
                            />
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                </ProjectSection>

                {/* Images */}

                {projectDetail.images && projectDetail.images.length > 0 && (
                  <>
                    <Divider />

                    <ProjectSection
                      label={projectDetail.imageLabel || "Service UI"}
                    >
                      <ImageSlider images={projectDetail.images} />
                    </ProjectSection>
                  </>
                )}
              </div>
            </div>
          </div>
          <ResizeHandles target={windowRef} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectWindow;

const ProjectLinks = ({
  links,
  className,
}: {
  links: ProjectDetail["links"];
  className: string;
}) => (
  <div className={`${className} flex-row gap-3`}>
    {links.map((link, i) => {
      const Icon = link.icon;
      return (
        <a
          key={i}
          href={link.link}
          target="_blank"
          rel="noreferrer"
          aria-label={linkLabel(link.link)}
          title={linkLabel(link.link)}
          className="text-white transition-opacity hover:opacity-70 @max-window-sm:text-text-primary"
        >
          <Icon className="size-8 cursor-pointer @max-window-md:size-6" />
        </a>
      );
    })}
  </div>
);

const linkLabel = (url: string) => {
  if (url.includes("github.com")) return "GitHub";
  if (url.includes("npmjs.com")) return "npm";
  if (url.includes("youtu")) return "YouTube 시연 영상";
  if (url.includes("onestore")) return "원스토어";
  if (url.includes("notion.site")) return "Notion 문서";
  return "서비스 바로가기";
};

// same layout as the Development cards in the PDF portfolio
const DevelopmentCard = ({
  index,
  item,
}: {
  index: number;
  item: DevelopmentItem;
}) => {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoomed(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1 px-1">
        <p className="flex flex-row gap-4 text-[12px] text-text-muted">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{item.key}</span>
        </p>
        <p className="text-14-16 font-semibold text-text-primary">
          {item.summary}
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-4 rounded-xl bg-white p-5">
        <div className="flex flex-col gap-0.5">
          <p className="text-14-16 font-semibold text-text-primary">
            {item.title}
          </p>
          <p className="text-12-14 text-text-muted">{item.desc}</p>
        </div>
        {item.img && (
          <button
            type="button"
            aria-label={`${item.title} 구조도 크게 보기`}
            onClick={() => setZoomed(true)}
            className="mt-auto cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-text-primary"
          >
            <img
              src={item.img}
              alt={`${item.title} 구조도`}
              loading="lazy"
              draggable={false}
              className="w-full"
            />
          </button>
        )}
      </div>

      <AnimatePresence>
        {zoomed && item.img && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} 구조도`}
            className="fixed inset-0 top-9 z-50 flex items-center justify-center bg-black/70 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
          >
            <img
              src={item.img}
              alt={`${item.title} 구조도`}
              draggable={false}
              className="max-h-full max-w-full rounded-xl bg-white p-4"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// problem → solution → outcome, same structure as the PDF portfolio
const TroubleFlow = ({ item }: { item: TroubleSolution }) => (
  <div className="grid grid-cols-1 gap-2 not-last:mb-5 @window-md:grid-cols-3 @window-md:gap-3">
    <FlowBox label="문제" className="border border-border bg-white/60">
      <p>{item.trouble}</p>
      {item.cause && (
        <p>
          <span className="font-bold text-text-primary">원인 : </span>
          {item.cause}
        </p>
      )}
    </FlowBox>
    <FlowBox label="해결" className="bg-black/5">
      <p>{item.solution}</p>
    </FlowBox>
    <FlowBox label="결과" className="bg-[#1e1e1e] text-[#d5d5d5]" dark>
      <p className="font-bold text-white">{item.outcome!.title}</p>
      <p>{item.outcome!.desc}</p>
    </FlowBox>
  </div>
);

const FlowBox = ({
  label,
  className,
  dark,
  children,
}: {
  label: string;
  className: string;
  dark?: boolean;
  children: ReactNode;
}) => (
  <div
    className={`${className} flex flex-col gap-1.5 rounded-lg px-4 py-3.5 text-[14px] leading-relaxed @max-window-md:text-[12px] ${dark ? "" : "text-text-secondary"}`}
  >
    <p
      className={`text-[12px] font-semibold ${dark ? "text-[#9c9c9c]" : "text-text-muted"}`}
    >
      {label}
    </p>
    {children}
  </div>
);

const TroubleItem = ({
  trouble,
  solution,
}: {
  trouble: string;
  solution: string;
}) => (
  <div className="flex flex-col gap-2 px-1.5">
    <TroubleBlock title="문제점" text={trouble} />

    <TroubleBlock title="해결" text={solution} />
  </div>
);

const TroubleBlock = ({ title, text }: { title: string; text: string }) => (
  <div className="flex flex-col gap-1">
    <p className="text-[16px] font-bold @max-window-md:text-[14px]">{title}</p>

    <p className="text-[14px] @max-window-md:text-[12px] text-text-secondary">
      {text}
    </p>
  </div>
);
