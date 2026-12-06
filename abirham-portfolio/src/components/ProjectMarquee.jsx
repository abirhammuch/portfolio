import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const ProjectMarquee = ({ projects }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    let frameId;
    let scrollOffset = 0;
    let startedAt = window.performance.now();

    const updateScrollOffset = () => {
      const section = container.closest("section");
      const sectionRect = (section || container).getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.9;
      const end = viewportHeight * 0.15;
      const progress = Math.min(
        1,
        Math.max(0, (start - sectionRect.top) / (sectionRect.height + start - end))
      );
      scrollOffset = progress * 0.5;
    };

    const animate = (now) => {
      const distance = track.scrollWidth / 2;
      if (!distance) {
        frameId = window.requestAnimationFrame(animate);
        return;
      }

      const timeProgress = (now - startedAt) / 48000;
      const combinedProgress =
        (timeProgress + scrollOffset) % 1;
      track.style.transform = `translate3d(${-combinedProgress * distance}px, 0, 0)`;
      frameId = window.requestAnimationFrame(animate);
    };

    const requestScrollUpdate = () => updateScrollOffset();

    updateScrollOffset();
    frameId = window.requestAnimationFrame(animate);
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);

    return () => {
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, [projects]);

  return (
    <div className="mx-auto max-w-6xl px-6" ref={containerRef}>
      <div className="project-marquee @container overflow-hidden">
        <div ref={trackRef} className="project-marquee-track flex w-max will-change-transform">
        {[false, true].map((isDuplicate) => (
          <div
            key={String(isDuplicate)}
            aria-hidden={isDuplicate}
            inert={isDuplicate ? true : undefined}
            className="flex shrink-0 gap-6 pr-6"
          >
            {projects.map((project) => (
              <article
                key={project.title}
                className="group w-[100cqw] shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(56,189,248,0.2)] dark:bg-slate-800/70 sm:w-[calc((100cqw-1.5rem)/2)] lg:w-[calc((100cqw-3rem)/3)]"
              >
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-sky-500/20 to-violet-500/20">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="block h-full"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </a>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"></div>
                </div>

                <div className="p-5">
                  <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-sky-500"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.showCode && project.github) || project.live ? (
                    <div className="flex gap-3">
                      {project.showCode && project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                        >
                          <FaGithub className="h-4 w-4" />
                          <span>Code</span>
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-violet-500 px-4 py-2 text-sm font-medium text-white transition-shadow hover:shadow-lg hover:shadow-sky-500/25"
                        >
                          <FiExternalLink className="h-4 w-4" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectMarquee;
