import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi";
import groceryImage from "../assets/grocery1.png";
import portfolioImage from "../assets/portfolio.png";
import restaurantImage from "../assets/restaurant.png";

const Projects = () => {
  const carouselRef = useRef(null);
  const isPausedRef = useRef(false);

  const scrollProjects = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const distance = Math.min(carousel.clientWidth * 0.82, 360);
    carousel.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const projects = [
    {
      title: "Pharmacy Management System",
      description:
        "A desktop pharmacy management application for managing medicines, purchases, sales, expenses, and inventory. It includes role-based authentication for administrators and sellers, sales tracking, low-stock monitoring, offline-first operation, and synchronization with an online MongoDB database.",
      tech: [
        "React",
        "Electron",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      github: null,
      live: "https://pharmacymgt-nine.vercel.app",
      image: "/pharmacy.png",
    },
    {
      title: "Modern Restaurant Management Platform",
      description:
        "A modern restaurant web app with a QR-code-based ordering experience, allowing customers to scan and browse the menu, place orders, and complete checkout seamlessly from their phones. It features category-based menu discovery, cart and payment flow, responsive design, and a streamlined digital dining experience built with React, Node.js, Express, MongoDB, and Stripe.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "Tailwind CSS",
        "stripe",
      ],
      github: "https://github.com/abirhammuch/Restaurant-APP",
      showCode: false,
      live: "https://restaurant-app-zq6o.vercel.app/",
      image: restaurantImage,
    },
    {
      title: "Modern Grocery Shopping Platform",
      description:
        "Modern grocery shopping platform with intuitive UI, product search and filtering, shopping cart functionality, and seamless checkout experience. Built with MERN stack.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "Express",
        "Tailwind CSS",
        "stripe",
      ],
      github: "https://github.com/abirhammuch/grocery",
      showCode: false,
      live: "https://grocery-gray-psi.vercel.app/",
      image: groceryImage,
    },
    {
      title: "My Portfolio Website",
      description:
        "Full-stack portfolio website built with React frontend and Node.js backend. Features project showcase, blog functionality, and contact form with email integration.",
      tech: ["React", "Tailwind CSS", "node.js", "Express"],
      github: "https://github.com/abirhammuch/portfolio",
      showCode: true,
      live: "https://abirhamportfolio.vercel.app/",
      image: portfolioImage,
    },
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let animationFrame;
    let previousTime;

    const moveGallery = (time) => {
      if (previousTime === undefined) previousTime = time;
      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;

      if (!isPausedRef.current) {
        carousel.scrollLeft += elapsed * 0.01;

        if (carousel.scrollLeft >= carousel.scrollWidth / 2) {
          carousel.scrollLeft -= carousel.scrollWidth / 2;
        }
      }

      animationFrame = requestAnimationFrame(moveGallery);
    };

    animationFrame = requestAnimationFrame(moveGallery);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-10 bg-slate-50 dark:bg-slate-900/30"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-sm mb-4">
            <span className="animate-pulse">✦</span> My Work
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-slate-600 dark:text-slate-400 mt-3 max-w-2xl mx-auto">
            Web applications and solutions I've developed for real-world needs
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-violet-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Gallery */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollProjects(-1)}
            aria-label="Previous project"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur transition-all hover:scale-105 hover:text-sky-500 dark:border-slate-700 dark:bg-slate-800/95 dark:text-white"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>

          <div
            ref={carouselRef}
            className="flex overflow-x-auto pb-4 project-carousel"
            onPointerEnter={() => {
              isPausedRef.current = true;
            }}
            onPointerLeave={() => {
              isPausedRef.current = false;
            }}
            onTouchStart={() => {
              isPausedRef.current = true;
            }}
            onTouchEnd={() => {
              isPausedRef.current = false;
            }}
            onFocusCapture={() => {
              isPausedRef.current = true;
            }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                isPausedRef.current = false;
              }
            }}
          >
            {[0, 1].map((group) => (
              <div
                key={group}
                className="flex shrink-0 gap-6 pr-6"
                aria-hidden={group === 1}
              >
                {projects.map((project, index) => (
            <div
              key={`${group}-${index}`}
              className="group relative w-[86vw] max-w-[360px] sm:w-[48vw] sm:max-w-none lg:w-[31.5vw] lg:max-w-[360px] shrink-0 bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg
              transition-all duration-500 ease-out
              hover:-translate-y-3 hover:scale-[1.03]
              hover:shadow-[0_25px_60px_rgba(56,189,248,0.25)]
              hover:rotate-[0.3deg]"
            >
              {/* Animated Border Gradient */}
              <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 animate-border-spin"></div>
              </div>
              
              {/* Inner Content - prevents border from covering content */}
              <div className="relative z-10 bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-sky-500/20 to-violet-500/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-sky-500 hover:to-violet-500 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  {(project.showCode && project.github) || project.live ? (
                    <div className="flex gap-3 pt-2">
                      {project.showCode && project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium text-sm transition-all duration-300 hover:bg-slate-200 dark:hover:bg-slate-600 hover:shadow-md hover:-translate-y-0.5"
                        >
                          <FaGithub className="w-4 h-4 transition-transform duration-300 group-hover/btn:rotate-12" />
                          <span>Code</span>
                        </a>
                      )}

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-violet-500 text-white font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:-translate-y-0.5"
                        >
                          <FiExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
                ))}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollProjects(1)}
            aria-label="Next project"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur transition-all hover:scale-105 hover:text-violet-500 dark:border-slate-700 dark:bg-slate-800/95 dark:text-white"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-sky-500/25 hover:scale-105 active:scale-95"
          >
            View All Projects
            <FiExternalLink className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes border-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        .animate-border-spin {
          animation: border-spin 3s linear infinite;
        }

        .project-carousel {
          scrollbar-width: none;
          scroll-behavior: auto !important;
        }

        .project-carousel::-webkit-scrollbar {
          display: none;
        }
        
        /* Optional: Add glow effect on hover */
        .group:hover .rounded-2xl {
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
        }
      `}</style>
    </section>
  );
};

export default Projects;