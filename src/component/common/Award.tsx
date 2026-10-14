type AwardProps = {
  className?: string;
  Icon: React.FunctionComponent<
    React.SVGProps<SVGSVGElement> & { title?: string }
  >;
  iconClassName: string;
  title: string;
  result: string;
};

const Award = ({
  className,
  Icon,
  iconClassName,
  title,
  result,
}: AwardProps) => {
  return (
    <div className={`${className} flex flex-row gap-4 items-center`}>
      <Icon className={`${iconClassName}`} />
      <div>
        <p
          className={`@max-window-lg:text-[12px] text-[14px] truncate text-text-primary`}
        >
          {title}
        </p>
        <p className={`@max-window-lg:text-[12px] text-[14px] text-text-muted`}>
          {result}
        </p>
      </div>
    </div>
  );
};

export default Award;
