import groceryImage from "../assets/grocery1.png";
import portfolioImage from "../assets/portfolio.png";
import restaurantImage from "../assets/restaurant.png";
import ecommerceImage from "../assets/ecomerce.png";
import ProjectMarquee from "./ProjectMarquee";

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
    className="relative overflow-hidden bg-[#080b1b] py-20 text-white"
  >
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_0%,rgba(124,58,237,0.22),transparent_35%),radial-gradient(ellipse_at_100%_100%,rgba(79,70,229,0.24),transparent_36%)]"></div>

    <div className="relative mx-auto mb-12 max-w-6xl px-6 text-center md:px-10">
      <div className="mb-4 inline-flex items-center rounded-full border border-violet-500/50 bg-violet-500/5 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-violet-300">
        My Projects
      </div>

      <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
        Featured{" "}
        <span className="bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
          Projects
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
        A showcase of my recent work, demonstrating skills in building modern,
        scalable, and user-friendly applications.
      </p>
    </div>

    <ProjectMarquee projects={projects} />
  </section>
);

export default Projects;
