const ProjectLogo = ({
  title,
  className,
}: {title: string, className?: string}) => {

  return (
    <p className={`min-w-0 text-[60px] @max-window-md:text-[40px] @max-window-sm:text-[32px] @max-window-sm:bg-none! @max-window-sm:text-text-primary! leading-none ${className}`}>{title}</p>
  )
}

export default ProjectLogo;