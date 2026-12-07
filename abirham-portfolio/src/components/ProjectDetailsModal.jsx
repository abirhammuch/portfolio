import { useEffect, useRef } from "react";
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectDetailsModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [project]);

  const closeDialog = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-details-title"
      aria-describedby="project-details-description"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeDialog();
        }
      }}
      className="project-details-dialog m-auto max-h-[90vh] w-[min(56rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-violet-200 bg-white p-0 text-slate-900 shadow-[0_30px_100px_rgba(15,23,42,0.25)] backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-violet-300/20 dark:bg-[#101326] dark:text-white dark:shadow-[0_30px_100px_rgba(0,0,0,0.65)] dark:backdrop:bg-black/75"
    >
      {project && (
        <div className="max-h-[90vh] overflow-y-auto">
          <div className="relative aspect-video max-h-[25rem] overflow-hidden bg-slate-950">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-black/20 dark:from-[#101326]" />
            <button
              type="button"
              autoFocus
              onClick={closeDialog}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur transition hover:border-violet-300/60 hover:bg-violet-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 pb-8 sm:px-9 sm:pb-10">
            <div className="-mt-5 relative">
              <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-lg dark:border-violet-300/25 dark:bg-[#17182f] dark:text-violet-200">
                {project.category}
              </span>
              <h2
                id="project-details-title"
                className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
              >
                {project.title}
              </h2>
            </div>

            <section className="mt-7" aria-labelledby="project-description-heading">
              <h3
                id="project-description-heading"
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                About the project
              </h3>
              <p
                id="project-details-description"
                className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300"
              >
                {project.fullDescription}
              </p>
            </section>

            <section className="mt-8" aria-labelledby="project-features-heading">
              <h3
                id="project-features-heading"
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                Key features
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700 dark:border-white/[0.07] dark:bg-white/[0.035] dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-8" aria-labelledby="project-technologies-heading">
              <h3
                id="project-technologies-heading"
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                Technologies used
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-gradient-to-r from-violet-500/10 to-sky-500/10 px-3.5 py-2 text-sm font-medium text-slate-700 dark:border-indigo-300/15 dark:text-slate-200"
                  >
                    <Code2
                      className="h-4 w-4 text-violet-300"
                      aria-hidden="true"
                    />
                    {technology}
                  </li>
                ))}
              </ul>
            </section>

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-9 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(99,64,200,0.28)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-violet-300/45 hover:bg-violet-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-100"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    GitHub Repository
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};

export default ProjectDetailsModal;
