// frosted chip on the dark header; on light content it uses the same gray as the period/team text
const Part = ({ part }: { part: string }) => {
  return (
    <div
      className="
        rounded-full px-2.5 py-1
        text-[12px] font-semibold leading-none
        @max-window-md:px-2 @max-window-md:text-[11px]

        bg-white/12 ring-1 ring-inset ring-white/20 backdrop-blur-md text-white/90
        @max-window-sm:bg-black/[0.04] @max-window-sm:ring-text-muted/60 @max-window-sm:text-text-muted
      "
    >
      {part}
    </div>
  );
};

export default Part;
