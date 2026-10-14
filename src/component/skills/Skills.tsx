import { useLayoutEffect, useRef, useState, type SyntheticEvent } from "react";
import { createPortal } from "react-dom";
import {
  BACKEND_SKILLS,
  FRONTEND_SKILLS,
  INFRA_SKILLS,
} from "../../constants/Skills";

type Tip = {
  title: string;
  descList: string[];
  x: number;
  y: number;
  below: boolean;
};

export default function Skills() {
  const [tip, setTip] = useState<Tip | null>(null);

  const showTip = (
    e: SyntheticEvent<HTMLElement>,
    { title, descList }: { title: string; descList: string[] },
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // keep the popover on screen: clamp its center, and open below when the chip is near the top
    const below = rect.top < 160;
    setTip({
      title,
      descList,
      x: Math.min(
        Math.max(rect.left + rect.width / 2, 160),
        window.innerWidth - 160,
      ),
      y: below ? rect.bottom : rect.top,
      below,
    });
  };
  const hideTip = () => setTip(null);

  return (
    <section
      id="Skills"
      className={`w-full h-full flex flex-col gap-10 p-6 @window-md:p-10 pb-20 overflow-auto scrollbar-custom`}
    >
      <h2 className={`font-bold text-32-40 text-text-primary`}>Skills</h2>

      <div className={`flex flex-col gap-4`}>
        <SectionTitle title="Frontend" desc="실무 수준으로 다루는 주력 기술" />
        <div className={`grid grid-cols-1 @window-lg:grid-cols-2 gap-3`}>
          {FRONTEND_SKILLS.map(({ Logo, title, descList }) => (
            <div
              key={title}
              className={`flex flex-row gap-4 rounded-xl bg-white/70 p-4`}
            >
              <Logo className={`size-10 shrink-0`} />
              <div className={`flex flex-col gap-1.5`}>
                <p className={`text-14-16 font-semibold text-text-primary`}>
                  {title}
                </p>
                <ul className={`flex flex-col gap-0.5`}>
                  {descList.map((desc) => (
                    <li
                      key={desc}
                      className={`flex flex-row gap-2 text-12-14 text-text-secondary`}
                    >
                      <span
                        className={`mt-[0.6em] size-1 shrink-0 rounded-full bg-text-muted`}
                      />
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`flex flex-col gap-4`}>
        <SectionTitle
          title="Backend & Infra"
          desc="프로젝트에서 직접 사용해 본 기술"
        />
        <ul className={`flex flex-wrap gap-2`}>
          {[...BACKEND_SKILLS, ...INFRA_SKILLS].map(
            ({ Logo, title, descList }) => (
              <li
                key={title}
                tabIndex={0}
                aria-describedby={
                  tip?.title === title ? "skill-tip" : undefined
                }
                onPointerEnter={(e) => showTip(e, { title, descList })}
                onPointerLeave={hideTip}
                onFocus={(e) => showTip(e, { title, descList })}
                onBlur={hideTip}
                className={`
                  cursor-pointer flex flex-row items-center gap-2 rounded-full
                  bg-white/70 py-1.5 pl-1.5 pr-3.5
                  transition-colors hover:bg-white
                  focus-visible:outline-2 focus-visible:outline-text-primary
                `}
              >
                <BalancedLogo Logo={Logo} />
                <span className={`text-12-14 text-text-primary`}>{title}</span>
              </li>
            ),
          )}
        </ul>
      </div>

      {/* portal: the window backdrop blur would otherwise trap and clip a fixed popover */}
      {tip &&
        createPortal(
          <div
            id="skill-tip"
            role="tooltip"
            style={{
              left: tip.x,
              top: tip.y,
              transform: `translate(-50%, ${tip.below ? "8px" : "calc(-100% - 8px)"})`,
            }}
            className="
              pointer-events-none fixed z-1001 flex w-max max-w-72 flex-col gap-1.5
              rounded-xl bg-[#f6f6f6]/90 px-3.5 py-3 backdrop-blur-xl
              ring-1 ring-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.18)]
            "
          >
            <p className="text-[13px] font-semibold text-text-primary">
              {tip.title}
            </p>
            <ul className="flex flex-col gap-1">
              {tip.descList.map((desc) => (
                <li
                  key={desc}
                  className="flex flex-row gap-2 text-[12px] leading-snug text-text-secondary"
                >
                  <span className="mt-[0.45em] size-1 shrink-0 rounded-full bg-text-muted" />
                  {desc}
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </section>
  );
}

const SectionTitle = ({ title, desc }: { title: string; desc: string }) => (
  <div className={`flex flex-col`}>
    <h3 className={`text-18-20 font-bold text-text-primary`}>{title}</h3>
    <p className={`text-12-14 text-text-muted`}>{desc}</p>
  </div>
);

// logos fill their 100x100 canvas very differently (solid circles vs thin marks),
// so re-frame each one by its drawn area to make them read as the same size
const BalancedLogo = ({ Logo }: { Logo: SkillType["Logo"] }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current?.querySelector("svg");
    if (!svg) return;
    const { x, y, width: w, height: h } = svg.getBBox();
    if (!w || !h) return;
    // equal area (geometric mean) sets the size; the long side may never overflow
    const side = Math.max(Math.sqrt(w * h) / 0.78, Math.max(w, h) / 0.96);
    svg.setAttribute(
      "viewBox",
      `${x + w / 2 - side / 2} ${y + h / 2 - side / 2} ${side} ${side}`,
    );
  }, []);

  return (
    <span ref={ref} className={`flex size-6 shrink-0`}>
      <Logo className={`size-6`} />
    </span>
  );
};
