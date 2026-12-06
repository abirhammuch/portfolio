import { useCallback, useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const AUTO_PLAY_INTERVAL = 4000;
const INACTIVITY_RESUME_DELAY = 5000;

const ProjectMarquee = ({ projects }) => {
  const viewportRef = useRef(null);
  const setRefs = useRef([]);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const draggingRef = useRef(false);
  const manualUntilRef = useRef(0);
  const autoScrollingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const [dragging, setDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const scheduleManualPause = useCallback(() => {
    manualUntilRef.current = Date.now() + INACTIVITY_RESUME_DELAY;
  }, []);

  const getSetWidth = useCallback(() => {
    const viewport = viewportRef.current;
    const set = setRefs.current[1];
    if (!viewport || !set) return viewport?.clientWidth || 0;
    return set.getBoundingClientRect().width;
  }, []);

  const getCardStep = useCallback(() => {
    const viewport = viewportRef.current;
    const card = viewport?.querySelector("[data-project-card]");
    if (!viewport || !card) return 0;

    const set = card.parentElement;
    const gap = parseFloat(window.getComputedStyle(set).gap) || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const scrollToNext = useCallback((direction = 1) => {
    const viewport = viewportRef.current;
    const step = getCardStep();
    if (!viewport || !step) return;

    autoScrollingRef.current = true;
    viewport.scrollTo({
      left: viewport.scrollLeft + step * direction,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.setTimeout(() => {
      autoScrollingRef.current = false;
    }, prefersReducedMotion ? 50 : 700);
  }, [getCardStep, prefersReducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const initializePosition = () => {
      const setWidth = getSetWidth();
      if (setWidth) viewport.scrollLeft = setWidth;
    };

    initializePosition();
    window.addEventListener("resize", initializePosition);
    return () => window.removeEventListener("resize", initializePosition);
  }, [projects, getSetWidth]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      const canAutoPlay =
        !hoverRef.current &&
        !focusRef.current &&
        !draggingRef.current &&
        Date.now() >= manualUntilRef.current;

      if (canAutoPlay) scrollToNext(1);
    }, AUTO_PLAY_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, scrollToNext]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const handleScroll = () => {
      if (!autoScrollingRef.current) scheduleManualPause();

      const setWidth = getSetWidth();
      if (!setWidth) return;

      if (viewport.scrollLeft <= setWidth * 0.25) {
        viewport.scrollLeft += setWidth;
      } else if (viewport.scrollLeft >= setWidth * 1.75) {
        viewport.scrollLeft -= setWidth;
      }
    };

    const handleWheel = () => scheduleManualPause();
    const handleTouch = () => scheduleManualPause();

    viewport.addEventListener("scroll", handleScroll, { passive: true });
    viewport.addEventListener("wheel", handleWheel, { passive: true });
    viewport.addEventListener("touchstart", handleTouch, { passive: true });
    viewport.addEventListener("touchmove", handleTouch, { passive: true });

    return () => {
      viewport.removeEventListener("scroll", handleScroll);
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("touchstart", handleTouch);
      viewport.removeEventListener("touchmove", handleTouch);
    };
  }, [getSetWidth, scheduleManualPause]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const handlePointerDown = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      draggingRef.current = true;
      setDragging(true);
      scheduleManualPause();
      dragStartRef.current = {
        x: event.clientX,
        scrollLeft: viewport.scrollLeft,
      };
      viewport.setPointerCapture?.(event.pointerId);
    };

    const handlePointerMove = (event) => {
      if (!draggingRef.current) return;
      const delta = event.clientX - dragStartRef.current.x;
      viewport.scrollLeft = dragStartRef.current.scrollLeft - delta;
      scheduleManualPause();
    };

    const handlePointerUp = (event) => {
      if (!draggingRef.current) return;

      draggingRef.current = false;
      setDragging(false);
      scheduleManualPause();
      viewport.releasePointerCapture?.(event.pointerId);
    };

    viewport.addEventListener("pointerdown", handlePointerDown);
    viewport.addEventListener("pointermove", handlePointerMove);
    viewport.addEventListener("pointerup", handlePointerUp);
    viewport.addEventListener("pointercancel", handlePointerUp);

    return () => {
      viewport.removeEventListener("pointerdown", handlePointerDown);
      viewport.removeEventListener("pointermove", handlePointerMove);
      viewport.removeEventListener("pointerup", handlePointerUp);
      viewport.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [scheduleManualPause]);

  const handleManualNavigation = (direction) => {
    scheduleManualPause();
    scrollToNext(direction);
  };

  const handleMouseEnter = () => {
    hoverRef.current = true;
  };

  const handleMouseLeave = () => {
    hoverRef.current = false;
    scheduleManualPause();
  };

  const handleFocusCapture = () => {
    focusRef.current = true;
  };

  const handleBlurCapture = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      focusRef.current = false;
      scheduleManualPause();
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div
        className="project-marquee relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
      >
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => handleManualNavigation(-1)}
          className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-lg backdrop-blur transition hover:scale-105 hover:border-sky-400 hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-800/95 dark:text-white md:left-0"
        >
          <FiChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Next project"
          onClick={() => handleManualNavigation(1)}
          className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-lg backdrop-blur transition hover:scale-105 hover:border-sky-400 hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-800/95 dark:text-white md:right-0"
        >
          <FiChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={viewportRef}
          className={`project-marquee-viewport overflow-x-auto overflow-y-hidden pb-4 ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          aria-label="Featured projects carousel"
        >
          <div className="flex w-full">
            {[0, 1, 2].map((setIndex) => (
              <div
                key={setIndex}
                ref={(element) => {
                  setRefs.current[setIndex] = element;
                }}
                aria-hidden={setIndex !== 1 ? "true" : undefined}
                className="flex min-w-full shrink-0 gap-6"
              >
                {projects.map((project) => (
                  <article
                    data-project-card
                    key={`${setIndex}-${project.title}`}
                    className="group w-full shrink-0 select-none overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(56,189,248,0.2)] dark:bg-slate-800/70 md:basis-[calc((100%_-_1.5rem)/2)] lg:basis-[calc((100%_-_3rem)/3)]"
                  >
                    <div className="relative h-44 overflow-hidden bg-gradient-to-br from-sky-500/20 to-violet-500/20">
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          draggable="false"
                          aria-label={`Visit ${project.title}`}
                          className="block h-full"
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            draggable="false"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </a>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          draggable="false"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"></div>
                    </div>

                    <div className="p-5">
                      <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                        {project.live ? (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            draggable="false"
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
                              draggable="false"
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
                              draggable="false"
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
    </div>
  );
};

export default ProjectMarquee;
