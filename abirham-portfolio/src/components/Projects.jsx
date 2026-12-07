import projects from "../data/projects";
import ProjectMarquee from "./ProjectMarquee";

const Projects = () => (
  <section
    id="projects"
    className="relative overflow-hidden bg-slate-100 py-20 text-slate-900 dark:bg-[#080b1b] dark:text-white"
  >
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(124,58,237,0.10),transparent_35%),radial-gradient(ellipse_at_100%_100%,rgba(79,70,229,0.12),transparent_36%)] dark:bg-[radial-gradient(ellipse_at_8%_0%,rgba(124,58,237,0.22),transparent_35%),radial-gradient(ellipse_at_100%_100%,rgba(79,70,229,0.24),transparent_36%)]"></div>

    <div className="relative mx-auto mb-12 max-w-6xl px-6 text-center md:px-10">
      <div className="mb-4 inline-flex items-center rounded-full border border-violet-500/50 bg-violet-500/5 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
        My Projects
      </div>

      <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl dark:text-white">
        Featured{" "}
        <span className="bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
          Projects
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg dark:text-slate-400">
        A showcase of my recent work, demonstrating skills in building modern,
        scalable, and user-friendly applications.
      </p>
    </div>

    <ProjectMarquee projects={projects} />
  </section>
);

export default Projects;
