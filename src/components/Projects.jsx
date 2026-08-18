import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
} from "react-icons/fa";

const projectFilters = [
  { id: "all", name: "All Work" },
  { id: "fullstack", name: "Full-Stack" },
  { id: "frontend", name: "Frontend" },
  { id: "crud", name: "CRUD Apps" },
];

const projectsData = [
  {
    id: 1,
    title: "CRUD App with React",
    description:
      "A complete Student Management CRUD application developed using React, Bootstrap, and Axios..",
    tags: ["React", "GraphQL", "Tailwind CSS", "ChartJS"],
    category: "crud",
    github: "https://github.com/SagarWebDeveloper/Crud-App-React",
    live: "https://crud-react-sagar.netlify.app/",
    svgBg: "from-emerald-500/20 to-teal-500/10",
    svgDraw: (
      <svg
        className="w-24 h-24 text-accent-emerald opacity-80"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <rect x="10" y="20" width="80" height="60" rx="6" />
        <line x1="10" y1="65" x2="90" y2="65" />
        <circle cx="25" cy="42" r="8" />
        <circle cx="50" cy="38" r="8" />
        <circle cx="75" cy="46" r="8" />
        <path
          d="M25 42 L50 38 L75 46"
          strokeWidth="2"
          strokeDasharray="2 2"
        />
        <line x1="30" y1="80" x2="70" y2="80" />
        <line x1="50" y1="80" x2="50" y2="70" />
      </svg>
    ),
  },
  {
  id: 2,
  title: "Project Hub",
  description:
    "A centralized platform showcasing multiple frontend and full-stack projects with live demos, GitHub repositories, filtering, and responsive UI design.",
  tags: ["React", "Tailwind CSS", "Framer Motion", "JavaScript"],
  category: "frontend",
  live: "https://projects-sagar.netlify.app/",
  svgBg: "from-cyan-500/20 to-blue-500/10",
  svgDraw: (
    <svg
      className="w-24 h-24 text-cyan-400 opacity-80"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      {/* Main Window */}
      <rect x="15" y="18" width="70" height="50" rx="6" />

      {/* Top Bar */}
      <line x1="15" y1="30" x2="85" y2="30" />

      {/* Cards */}
      <rect x="22" y="38" width="16" height="12" rx="2" />
      <rect x="42" y="38" width="16" height="12" rx="2" />
      <rect x="62" y="38" width="16" height="12" rx="2" />

      <rect x="32" y="54" width="16" height="12" rx="2" />
      <rect x="52" y="54" width="16" height="12" rx="2" />

      {/* Bottom Stand */}
      <line x1="40" y1="82" x2="60" y2="82" />
      <line x1="50" y1="68" x2="50" y2="82" />
    </svg>
  ),
},
  {
  id: 3,
  title: "Bhukkad Hut Restaurant",
  description:
    "A modern restaurant website featuring online food ordering, interactive menu sections, table booking, responsive UI, and smooth customer experience.",
  tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
  category: "fullstack",
  live: "https://bhukkad-hut.netlify.app/",
  svgBg: "from-orange-500/20 to-red-500/10",
  svgDraw: (
    <svg
      className="w-24 h-24 text-orange-400 opacity-80"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      {/* Hut Roof */}
      <path d="M20 40 L50 15 L80 40" />

      {/* Hut Body */}
      <rect x="25" y="40" width="50" height="35" rx="4" />

      {/* Door */}
      <rect x="43" y="55" width="14" height="20" rx="2" />

      {/* Windows */}
      <rect x="32" y="48" width="8" height="8" rx="1" />
      <rect x="60" y="48" width="8" height="8" rx="1" />

      {/* Food Bowl */}
      <path d="M35 82 Q50 92 65 82" />
      <line x1="35" y1="82" x2="65" y2="82" />

      {/* Steam */}
      <path d="M45 72 Q43 66 46 62" />
      <path d="M55 72 Q57 66 54 62" />
    </svg>
  ),
},
  
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = projectsData.filter(
    (project) =>
      activeFilter === "all" ||
      project.category === activeFilter
  );

  return (
    <section
      id="projects"
      className="py-24 max-w-7xl mx-auto px-6 md:px-12"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-widest text-accent-orange font-semibold mb-2">
          CREATIVE ENDEAVORS
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 dark:text-white">
          Featured Projects
        </h2>

        <div className="w-12 h-1 bg-accent-orange mx-auto mt-4 rounded-full" />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {projectFilters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
  activeFilter === filter.id
    ? "bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 shadow-md scale-105"
    : "bg-white text-charcoal-700 border border-charcoal-200 hover:bg-charcoal-100 dark:bg-charcoal-800 dark:text-white dark:border-charcoal-700 dark:hover:bg-charcoal-700"
}`}
          >
            {filter.name}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid md:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="group flex flex-col rounded-2xl border border-charcoal-200 dark:border-charcoal-850 bg-white/40 dark:bg-charcoal-900/40 backdrop-blur-sm overflow-hidden hover:shadow-xl dark:hover:shadow-black/30 hover:border-charcoal-300 dark:hover:border-charcoal-700 transition-all duration-300"
            >
              {/* SVG Area */}
              <div
                className={`h-48 bg-gradient-to-br ${project.svgBg} flex items-center justify-center border-b border-charcoal-200 dark:border-charcoal-850 relative overflow-hidden`}
              >
                <div className="transform group-hover:scale-110 transition-transform duration-500">
                  {project.svgDraw}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-charcoal-600 dark:text-charcoal-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold text-charcoal-700 dark:text-charcoal-300 bg-charcoal-100 dark:bg-charcoal-950 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-4 border-t border-charcoal-200 dark:border-charcoal-850 pt-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-sm font-semibold text-charcoal-700 dark:text-charcoal-400 hover:text-accent-emerald transition-colors"
                  >
                    <FaGithub size={16} />
                    <span>Repository</span>
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1.5 text-sm font-semibold text-charcoal-700 dark:text-charcoal-400 hover:text-accent-purple transition-colors"
                  >
                    <FaExternalLinkAlt size={14} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
} 