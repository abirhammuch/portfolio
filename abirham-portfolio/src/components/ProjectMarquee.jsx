import { useCallback, useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import {
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiLayers,
  FiMove,
  FiPause,
  FiPlay,
} from "react-icons/fi";

const AUTO_PLAY_INTERVAL = 4000;
const INACTIVITY_RESUME_DELAY = 5000;

const setScrollPosition = (element, left) => {
  const previousBehavior = element.style.scrollBehavior;
  element.style.scrollBehavior = "auto";
  element.scrollLeft = left;
  element.style.scrollBehavior = previousBehavior;
};

const ProjectMarquee = ({ projects }) => {
  const viewportRef = useRef(null);
  const setRefs = useRef([]);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const draggingRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const manualUntilRef = useRef(0);
  const autoScrollingRef = useRef(false);
  const autoScrollTimeoutRef = useRef();
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });
  const [dragging, setDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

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

    const gap = parseFloat(window.getComputedStyle(card.parentElement).gap) || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const scrollByCard = useCallback((direction = 1) => {
    const viewport = viewportRef.current;
    const step = getCardStep();
    if (!viewport || !step) return;

    autoScrollingRef.current = true;
    viewport.scrollTo({
      left: viewport.scrollLeft + step * direction,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.clearTimeout(autoScrollTimeoutRef.current);
    autoScrollTimeoutRef.current = window.setTimeout(() => {
      autoScrollingRef.current = false;
    }, prefersReducedMotion ? 50 : 700);
  }, [getCardStep, prefersReducedMotion]);

  const scrollToProject = (index) => {
    const viewport = viewportRef.current;
    const step = getCardStep();
    const setWidth = getSetWidth();
    if (!viewport || !step || !setWidth) return;

    scheduleManualPause();
    autoScrollingRef.current = true;
    viewport.scrollTo({
      left: setWidth + step * index,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    window.clearTimeout(autoScrollTimeoutRef.current);
    autoScrollTimeoutRef.current = window.setTimeout(() => {
      autoScrollingRef.current = false;
    }, prefersReducedMotion ? 50 : 700);
  };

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
      if (setWidth) setScrollPosition(viewport, setWidth);
    };

    initializePosition();
    window.addEventListener("resize", initializePosition);
    return () => window.removeEventListener("resize", initializePosition);
  }, [projects, getSetWidth]);

  useEffect(() => {
    if (!autoPlay || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      const canAutoPlay =
        !hoverRef.current &&
        !focusRef.current &&
        !draggingRef.current &&
        Date.now() >= manualUntilRef.current;

      if (canAutoPlay) scrollByCard(1);
    }, AUTO_PLAY_INTERVAL);

    return () => window.clearInterval(intervalId);
  }, [autoPlay, prefersReducedMotion, scrollByCard]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const handleScroll = () => {
      if (!autoScrollingRef.current) scheduleManualPause();

      const setWidth = getSetWidth();
      const step = getCardStep();
      if (!setWidth || !step) return;

      if (viewport.scrollLeft <= setWidth * 0.25) {
        setScrollPosition(viewport, viewport.scrollLeft + setWidth);
      } else if (viewport.scrollLeft >= setWidth * 1.75) {
        setScrollPosition(viewport, viewport.scrollLeft - setWidth);
      }

      const currentIndex = Math.round((viewport.scrollLeft - setWidth) / step);
      setActiveIndex((currentIndex % projects.length + projects.length) % projects.length);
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
  }, [getCardStep, getSetWidth, projects.length, scheduleManualPause]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const handlePointerDown = (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      draggingRef.current = true;
      hasDraggedRef.current = false;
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
      if (Math.abs(delta) > 4) hasDraggedRef.current = true;
      if (hasDraggedRef.current) {
        viewport.scrollLeft = dragStartRef.current.scrollLeft - delta;
        scheduleManualPause();
      }
    };

    const handlePointerUp = (event) => {
      if (!draggingRef.current) return;

      draggingRef.current = false;
      setDragging(false);
      scheduleManualPause();
      viewport.releasePointerCapture?.(event.pointerId);
      window.setTimeout(() => {
        hasDraggedRef.current = false;
      }, 0);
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

  useEffect(() => () => window.clearTimeout(autoScrollTimeoutRef.current), []);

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

  const handleClickCapture = (event) => {
    if (hasDraggedRef.current) {
      event.preventDefault();
      event.stopPropagation();
      hasDraggedRef.current = false;
    }
  };

  return (
    <div className="relative mx-auto max-w-6xl px-6">
      <div
        className="project-marquee"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
      >
        <div className="mb-6 flex justify-end">
          <button
            type="button"
            aria-pressed={autoPlay && !prefersReducedMotion}
            onClick={() => {
              scheduleManualPause();
              setAutoPlay((playing) => !playing);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 shadow-[0_0_24px_rgba(124,58,237,0.12)] transition hover:border-violet-400/60 hover:bg-violet-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {autoPlay && !prefersReducedMotion ? (
              <FiPlay className="h-4 w-4 fill-current text-emerald-400" />
            ) : (
              <FiPause className="h-4 w-4 text-slate-400" />
            )}
            {prefersReducedMotion
              ? "Reduced Motion"
              : autoPlay
                ? "Auto-Scrolling"
                : "Auto-Scroll Paused"}
          </button>
        </div>

        <button
          type="button"
          aria-label="Previous project"
          onClick={() => {
            scheduleManualPause();
            scrollByCard(-1);
          }}
          className="absolute left-0 top-[48%] z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-400/25 bg-[#17182f]/90 text-white shadow-[0_0_24px_rgba(124,58,237,0.18)] backdrop-blur transition hover:scale-105 hover:border-violet-400 hover:bg-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 max-md:left-8 max-md:translate-x-0"
        >
          <FiChevronLeft className="h-6 w-6" />
        </button>

        <button
          type="button"
          aria-label="Next project"
          onClick={() => {
            scheduleManualPause();
            scrollByCard(1);
          }}
          className="absolute right-0 top-[48%] z-20 flex h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-violet-400/25 bg-[#17182f]/90 text-white shadow-[0_0_24px_rgba(124,58,237,0.18)] backdrop-blur transition hover:scale-105 hover:border-violet-400 hover:bg-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 max-md:right-8 max-md:translate-x-0"
        >
          <FiChevronRight className="h-6 w-6" />
        </button>

        <div
          ref={viewportRef}
          onClickCapture={handleClickCapture}
          className={`project-marquee-viewport @container overflow-x-auto overflow-y-hidden pb-4 ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          aria-label="Featured projects carousel"
          tabIndex={0}
        >
          <div className="flex w-max">
            {[0, 1, 2].map((setIndex) => (
              <div
                key={setIndex}
                ref={(element) => {
                  setRefs.current[setIndex] = element;
                }}
                aria-hidden={setIndex !== 1 ? "true" : undefined}
                inert={setIndex !== 1 ? true : undefined}
                className="flex w-max shrink-0 gap-6"
              >
                {projects.map((project) => (
                  <article
                    data-project-card
                    key={`${setIndex}-${project.title}`}
                    className="group flex w-[100cqw] shrink-0 select-none flex-col overflow-hidden rounded-[1.4rem] border border-indigo-300/15 bg-gradient-to-br from-[#17182f] to-[#111326] p-2 shadow-[0_14px_45px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_20px_50px_rgba(124,58,237,0.18)] md:w-[calc((100cqw-1.5rem)/2)] lg:w-[calc((100cqw-3rem)/3)]"
                  >
                    <div className="relative h-48 overflow-hidden rounded-xl bg-slate-900">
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
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </a>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          draggable="false"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101124]/50 via-transparent to-transparent"></div>
                    </div>

                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                          <FiLayers className="h-6 w-6" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold leading-snug text-slate-100">
                            {project.live ? (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                draggable="false"
                                className="transition-colors hover:text-violet-300"
                              >
                                {project.title}
                              </a>
                            ) : (
                              project.title
                            )}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-400">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        {(project.showCode && project.github) || project.live ? (
                          <div className="flex flex-wrap gap-2">
                            {project.showCode && project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                draggable="false"
                                className="inline-flex items-center gap-2 rounded-full border border-violet-500/70 px-4 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                              >
                                <FaGithub className="h-4 w-4" />
                                Code
                              </a>
                            )}
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                draggable="false"
                                className="inline-flex items-center gap-2 rounded-full border border-violet-500/70 px-4 py-2 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                              >
                                View Project
                                <FiExternalLink className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        ) : null}
                        <div className="flex flex-wrap gap-2">
                          {project.tech.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/5 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.tech.length > 3 && (
                            <span className="rounded-full border border-white/5 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                              +{project.tech.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              aria-label={`Show project ${index + 1}: ${project.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => scrollToProject(index)}
              className={`h-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                activeIndex === index
                  ? "w-3 bg-violet-500 shadow-[0_0_14px_rgba(139,92,246,0.8)]"
                  : "w-3 bg-slate-700 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>

        <div className="mt-7 flex items-center gap-5">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-label="Carousel position"
            aria-valuemin={1}
            aria-valuemax={projects.length}
            aria-valuenow={activeIndex + 1}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-[width] duration-300"
              style={{ width: `${((activeIndex + 1) / projects.length) * 100}%` }}
            />
          </div>
          <div className="hidden items-center gap-3 text-sm text-slate-400 sm:flex">
            <FiMove className="h-6 w-6" />
            <span>Drag to explore more projects</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectMarquee;
