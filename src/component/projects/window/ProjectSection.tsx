import type { ReactNode } from "react";

const ProjectSection = ({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={`${className} flex flex-col gap-2 @max-window-sm:px-3 px-5`}
    >
      <p
        className={`@max-window-sm:text-[18px] @max-window-md:text-[20px] text-[24px] font-bold text-text-primary`}
      >
        {label}
      </p>
      {children}
    </div>
  );
};

export default ProjectSection;
