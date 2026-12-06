import groceryImage from "../assets/grocery1.png";
import portfolioImage from "../assets/portfolio.png";
import restaurantImage from "../assets/restaurant.png";
import ecommerceImage from "../assets/ecomerce.png";

const projects = [
  {
    id: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "Desktop Application",
    image: "/pharmacy.png",
    shortDescription:
      "Desktop app for managing pharmacy inventory, sales, purchases, expenses, and online sync.",
    fullDescription:
      "A desktop pharmacy management application for managing medicines, purchases, sales, expenses, and inventory. It includes role-based authentication for administrators and sellers, sales tracking, low-stock monitoring, offline-first operation, and synchronization with an online MongoDB database.",
    features: [
      "Manage medicines, purchases, sales, expenses, and inventory",
      "Role-based authentication for administrators and sellers",
      "Sales tracking and low-stock monitoring",
      "Offline-first operation with synchronization to an online MongoDB database",
    ],
    technologies: ["React", "Electron", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://pharmacymgt-nine.vercel.app",
    githubUrl: null,
  },
  {
    id: "restaurant-management-platform",
    title: "Modern Restaurant Management Platform",
    category: "Web Application",
    image: restaurantImage,
    shortDescription:
      "QR-based digital dining with menu browsing, ordering, cart, and checkout.",
    fullDescription:
      "A modern restaurant web app with a QR-code-based ordering experience, allowing customers to scan and browse the menu, place orders, and complete checkout seamlessly from their phones. It features category-based menu discovery, cart and payment flow, responsive design, and a streamlined digital dining experience built with React, Node.js, Express, MongoDB, and Stripe.",
    features: [
      "QR-code-based menu browsing and ordering",
      "Category-based menu discovery",
      "Cart and payment flow",
      "Responsive digital dining experience",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Tailwind CSS",
      "stripe",
    ],
    liveUrl: "https://restaurant-app-zq6o.vercel.app/",
    githubUrl: "https://github.com/abirhammuch/Restaurant-APP",
  },
  {
    id: "forever-fashion-ecommerce",
    title: "FOREVER Fashion E-Commerce",
    category: "E-Commerce",
    image: ecommerceImage,
    shortDescription:
      "Responsive fashion storefront for product discovery, collections, cart, and accounts.",
    fullDescription:
      "A modern fashion e-commerce storefront with responsive product discovery, collection browsing, cart and account experiences, and a polished shopping interface.",
    features: [
      "Responsive product discovery",
      "Collection browsing",
      "Cart and account experiences",
      "Polished shopping interface",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://forever-rouge-eight.vercel.app/",
    githubUrl: null,
  },
  {
    id: "grocery-shopping-platform",
    title: "Modern Grocery Shopping Platform",
    category: "E-Commerce",
    image: groceryImage,
    shortDescription:
      "MERN grocery platform with product discovery, cart, and checkout.",
    fullDescription:
      "Modern grocery shopping platform with intuitive UI, product search and filtering, shopping cart functionality, and seamless checkout experience. Built with MERN stack.",
    features: [
      "Product search and filtering",
      "Shopping cart functionality",
      "Checkout experience",
      "Intuitive user interface",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Tailwind CSS",
      "stripe",
    ],
    liveUrl: "https://grocery-gray-psi.vercel.app/",
    githubUrl: "https://github.com/abirhammuch/grocery",
  },
  {
    id: "portfolio-website",
    title: "My Portfolio Website",
    category: "Web Application",
    image: portfolioImage,
    shortDescription:
      "Full-stack portfolio featuring projects, blog functionality, and email-integrated contact.",
    fullDescription:
      "Full-stack portfolio website built with React frontend and Node.js backend. Features project showcase, blog functionality, and contact form with email integration.",
    features: [
      "Project showcase",
      "Blog functionality",
      "Contact form with email integration",
    ],
    technologies: ["React", "Tailwind CSS", "node.js", "Express"],
    liveUrl: "https://abirhamportfolio.vercel.app/",
    githubUrl: "https://github.com/abirhammuch/portfolio",
  },
];

export default projects;
