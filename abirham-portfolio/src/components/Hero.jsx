import React, { useState, useEffect, useRef } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  const canvasRef = useRef(null);
  const [currentRole, setCurrentRole] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(150);

  const roles = [
    "Front-End Developer",
    "Back-End Developer",
    "Full-Stack Developer",
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    setText(roles[0]);
  }, []);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationId;
    let dots = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createDots = () => {
      const dotCount = Math.min(
        120,
        Math.floor((canvas.width * canvas.height) / 10000)
      );

      for (let i = 0; i < dotCount; i++) {
        dots.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.65,
          speedY: (Math.random() - 0.5) * 0.4,
          color: `rgba(56, 189, 248, ${Math.random() * 0.5 + 0.2})`,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dots.forEach((dot) => {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.fill();

        dot.x += dot.speedX;
        dot.y += dot.speedY;

        if (dot.x < 0) dot.x = canvas.width;
        if (dot.x > canvas.width) dot.x = 0;
        if (dot.y < 0) dot.y = canvas.height;
        if (dot.y > canvas.height) dot.y = 0;
      });

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    createDots();
    animate();

    const handleResize = () => {
      resizeCanvas();
      dots = [];
      createDots();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Typing animation
  useEffect(() => {
    const timer = setTimeout(() => tick(), delta);
    return () => clearTimeout(timer);
  }, [text, delta, currentRole, isDeleting]);

  const tick = () => {
    const currentFullText = roles[currentRole];

    if (isDeleting) {
      if (text.length > 0) {
        setText(currentFullText.substring(0, text.length - 1));
        setDelta(35);
      } else {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
        setDelta(100);
      }
    } else {
      if (text.length < currentFullText.length) {
        setText(currentFullText.substring(0, text.length + 1));
        setDelta(100);
      } else {
        setDelta(1400);
        setIsDeleting(true);
      }
    }
  };

  return (
    <>
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none"
      />

      <main
        id="home"
        className="relative grid place-items-center px-6 pb-20 pt-10 text-center md:px-10 min-h-screen z-10"
      >
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8">

          {/* 🔥 PROFILE PHOTO */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-full border-2 border-sky-400 animate-ping opacity-60"></div>
            <div className="absolute inset-0 rounded-full border-2 border-sky-500 animate-pulse"></div>

            <div className="absolute inset-[-4px] rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 animate-spin-slow opacity-40 blur-sm"></div>

            <div className="relative flex h-28 w-28 overflow-hidden rounded-full border border-slate-300/80 shadow-[0_0_60px_rgba(59,130,246,0.2)] transition duration-500 group-hover:scale-110 group-hover:rotate-3 dark:border-slate-700/80 dark:shadow-[0_0_60px_rgba(59,130,246,0.3)]">
              <img
                src="/profile.png"
                alt="Abirham"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-125"
              />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-5">
            <div className="text-sm uppercase tracking-[0.35em] text-sky-700/90 min-h-[28px] dark:text-sky-300/80">
              <span className="inline-flex items-center gap-1">
                <span className="animate-pulse">✦</span>
                {text}
                <span className="animate-blink">|</span>
              </span>
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl md:text-7xl dark:text-white">
              Web{" "}
              <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-500 bg-clip-text text-transparent animate-gradient">
                Developer
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-700 sm:text-lg dark:text-slate-300">
              I’m Abirham, a full-stack developer focused on building scalable and user-friendly web applications. 
              I enjoy turning ideas into real-world solutions using modern technologies.
            </p>

            <p className="text-sm text-sky-700 dark:text-sky-400/80">
              React • Node.js • Express • MongoDB • Tailwind CSS
            </p>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              Built a full-stack e-commerce web app with authentication and payment simulation.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-8 py-3 text-sm font-semibold text-white transition hover:scale-105"
            >
              View Projects
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="rounded-full border border-slate-300 bg-white/70 px-8 py-3 text-sm font-semibold text-slate-700 transition hover:scale-105 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Contact Me
            </button>

            <a
              href="/Abirham_Muche_CV.pdf"
              download
              className="rounded-full border border-sky-500 px-8 py-3 text-sm font-semibold text-sky-700 transition hover:scale-105 hover:bg-sky-500/10 dark:text-sky-300"
            >
              Download CV
            </a>
          </div>

          {/* 🫧 FLOATING SOCIAL ICONS */}
          <div className="mt-2 flex items-center gap-6 text-slate-500 dark:text-slate-400">
            <a
              href="https://github.com/abirhammuch"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-xl transition hover:scale-125 hover:-translate-y-1 hover:bg-slate-800 hover:text-white hover:shadow-lg animate-float dark:border-slate-700 dark:bg-slate-900/70"
              style={{ animationDelay: "0s" }}
            >
              <FaGithub />
            </a>

            <a
              href="https://et.linkedin.com/in/abirham-muche-4aa7a6320"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-xl transition hover:scale-125 hover:-translate-y-1 hover:bg-slate-800 hover:text-white hover:shadow-lg animate-float dark:border-slate-700 dark:bg-slate-900/70"
              style={{ animationDelay: "0.5s" }}
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:abirhammuch526@gmail.com"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-xl transition hover:scale-125 hover:-translate-y-1 hover:bg-slate-800 hover:text-white hover:shadow-lg animate-float dark:border-slate-700 dark:bg-slate-900/70"
              style={{ animationDelay: "1s" }}
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default Hero;