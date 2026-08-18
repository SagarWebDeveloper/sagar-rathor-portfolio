import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFacebook,
  FaInstagram
} from "react-icons/fa";

const roles = [
  "MERN Developer",
  "React Specialist",
  "Backend Engineer",
  "Problem Solver",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(
          currentFullRole.substring(0, displayText.length + 1)
        );
        setTypingSpeed(100);

        if (displayText === currentFullRole) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setDisplayText(
          currentFullRole.substring(0, displayText.length - 1)
        );
        setTypingSpeed(50);

        if (displayText === "") {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const targetElement = document.querySelector(id);

    if (targetElement) {
      const offset = 80;
      const elementPosition =
        targetElement.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-24 overflow-hidden"
    >
      <div className="max-w-4xl text-center z-10">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3 py-1 rounded-full bg-accent-emerald/10 text-accent-emerald text-sm font-semibold tracking-wider mb-6 dark:bg-accent-emerald/20"
        >
          WELCOME TO MY SPACE
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tight text-charcoal-900 dark:text-white font-sans"
        >
          Hi, I'm{" "} &nbsp;
          <span className="font-['Outfit'] font-extrabold tracking-[0.08em] text-[#6D28D9] dark:text-[#C4B5FD]">
            SAGAR
          </span>
        </motion.h1>

        {/* Dynamic Typing Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-4xl font-semibold text-charcoal-700 dark:text-charcoal-200 mt-4 h-12 flex justify-center items-center"
        >
          <span>I'm a&nbsp;</span>

          <span className="text-accent-purple cursor-blink font-mono border-r-2 border-transparent">
            {displayText}
          </span>
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base md:text-xl text-charcoal-600 dark:text-charcoal-400 mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          Building premium web applications that blend aesthetic elegance
          with robust, clean engineering. Specialized in modern React
          systems.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10"
        >
          <button
            onClick={() => handleScrollTo("#projects")}
            className="w-full sm:w-auto px-8 py-4 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 font-semibold rounded-xl flex justify-center items-center space-x-2 shadow-lg hover:shadow-accent-purple/20 hover:scale-[1.03] transition-all duration-300 group"
          >
            <span>View Work</span>

            <FaArrowRight
              size={18}
              className="transform transition-transform group-hover:translate-x-1"
            />
          </button>

          <button
            onClick={() => handleScrollTo("#contact")}
            className="w-full sm:w-auto px-8 py-4 border border-charcoal-350 dark:border-charcoal-800 text-charcoal-800 dark:text-charcoal-200 font-semibold rounded-xl flex justify-center items-center space-x-2 bg-white/20 dark:bg-charcoal-900/20 backdrop-blur-sm hover:bg-charcoal-100/50 dark:hover:bg-charcoal-900/60 hover:scale-[1.03] transition-all duration-300"
          >
            Get In Touch
          </button>

          <a href="/Sagar_Ats.pdf" download className="w-full sm:w-auto px-8 py-4 border border-[#EA580C]/30 dark:border-accent-emerald/20 text-[#EA580C] dark:text-accent-emerald font-semibold rounded-xl flex justify-center items-center space-x-2 hover:bg-[#EA580C]/10 dark:hover:bg-accent-emerald/10 hover:scale-[1.03] transition-all duration-300">
          <FaDownload size={18} />
          <span>Download CV</span>
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center space-x-10 mt-12"
        >
          <a
            href="https://github.com/SagarWebDeveloper"
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110"
          >
            <FaGithub className="text-black dark:text-white" size={30} />
          </a>

          <a
            href="https://www.linkedin.com/in/sagar-web-dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="transform transition-transform duration-300 hover:scale-110"
          >
            <FaLinkedin className="text-blue-500" size={30} />
          </a>

          <a href="https://www.facebook.com/ANTIQUEms4218/" target="_blank" rel="noopener noreferrer" className="transform transition-transform duration-300 hover:scale-110">
            <FaFacebook className="text-blue-500" size={30} />
          </a>

          <a href="https://www.instagram.com/antiquesagar/" target="_blank" rel="noopener noreferrer" className="transform transition-transform duration-300 hover:scale-110">
            <FaInstagram className="text-pink-500" size={30} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}