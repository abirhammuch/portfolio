import groceryImage from "../assets/grocery1.png";
import portfolioImage from "../assets/portfolio.png";
import restaurantImage from "../assets/restaurant.png";
import ecommerceImage from "../assets/ecomerce.png";
import ProjectMarquee from "./ProjectMarquee";

const projects = [
  {
    title: "FOREVER Fashion E-Commerce",
    description:
      "A modern fashion e-commerce storefront with responsive product discovery, collection browsing, cart and account experiences, and a polished shopping interface.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: null,
    showCode: false,
    live: "https://forever-rouge-eight.vercel.app/",
    image: ecommerceImage,
  },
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

const Projects = () => (
  <section
    id="projects"
    className="overflow-hidden bg-slate-50 py-20 dark:bg-slate-900/30"
  >
    <div className="mx-auto mb-12 max-w-6xl px-6 text-center md:px-10">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-sm text-sky-500">
        <span className="animate-pulse">✦</span> My Work
      </div>

      <h2 className="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
        Featured{" "}
        <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
          Projects
        </span>
      </h2>

      <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        Web applications and solutions I've developed for real-world needs
      </p>

      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-sky-500 to-violet-500"></div>
    </div>

    <ProjectMarquee projects={projects} />
  </section>
);

export default Projects;
