import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import groceryImage from "../assets/grocery1.png";
import portfolioImage from "../assets/portfolio.png";
import restaurantImage from "../assets/restaurant.png";

const Projects = () => {
  const projects = [
    {
      title: "Pharmacy Management System",
      description:
        "A desktop pharmacy management application for managing medicines, purchases, sales, expenses, and inventory. It includes role-based authentication for administrators and sellers, sales tracking, low-stock monitoring, offline-first operation, and synchronization with an online MongoDB database.",
      tech: ["React", "Electron", "Node.js", "Express", "MongoDB"],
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

  return (
    <section
      id="projects"
      className="py-20 px-6 md:px-10 bg-slate-50 dark:bg-slate-900/30"
    >
      <div className="max-w-6xl mx-auto">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(56,189,248,0.25)]"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-sky-500/20 to-violet-500/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-sky-500 hover:to-violet-500 hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
