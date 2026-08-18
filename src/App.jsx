import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticlesBg from "./components/ParticlesBg";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Initial check: local storage, then system default
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync dark class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Track scrolling progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen font-sans selection:bg-accent-emerald selection:text-white dark:selection:bg-accent-purple overflow-x-hidden">
      
      {/* Scroll Progress Bar Indicator */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-accent-emerald via-accent-purple to-accent-orange z-50 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Sparkles Particles Background */}
      <ParticlesBg />

      {/* Header / Nav Menu */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Layout Modules */}
      <main>
        {/* Home/Hero */}
        <Hero />

        {/* About */}
        <About />

        {/* Skills */}
        <Skills />

        {/* Projects */}
        <Projects />

        {/* Experience Timeline */}
        <Experience />

        {/* Contact Form */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
