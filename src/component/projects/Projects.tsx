import { PROJECTS } from "../../constants/Projects";
import useWindowStore from "../../stores/useWindowStore";

export default function Projects() {
  const { openProject } = useWindowStore();

  return (
    <section id="Projects" className="flex h-full w-full overflow-hidden">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 border-r border-border p-4 @max-window-md:hidden">
        <p className="mb-3 px-2 text-12-14 font-semibold text-text-muted">
          Projects
        </p>

        <nav className="flex flex-col gap-1">
          {PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <button
                key={project.id}
                type="button"
                className="
                  flex items-center gap-2
                  rounded-md
                  px-3 py-2
                  text-left text-sm cursor-pointer
                  hover:bg-black/5
                  transition-all duration-100
                "
                onClick={() => openProject(project.title)}
              >
                <Icon className="size-4 shrink-0" />
                <div className={`text-12-14 text-text-primary`}>
                  {project.title}
                </div>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 @window-md:p-8 overflow-auto scrollbar-custom">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => openProject(project.title)}
              className="
                group flex flex-col gap-3 rounded-xl p-2 text-left cursor-pointer
                hover:bg-black/5 transition-colors duration-100
                focus-visible:outline-2 focus-visible:outline-text-primary
              "
            >
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className="aspect-3/2 w-full rounded-lg object-cover"
              />
              <div className="flex flex-col gap-1 px-1">
                <p className="text-14-16 font-semibold text-text-primary">
                  {project.title}
                </p>
                <p className="text-12-14 text-text-secondary">{project.desc}</p>
                <p className="text-12-14 text-text-muted">
                  {project.parts.join(", ")}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>
    </section>
  );
}
