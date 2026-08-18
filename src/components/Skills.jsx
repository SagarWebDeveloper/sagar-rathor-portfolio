import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, Server, Palette } from "lucide-react";

const categories = [
  { id: "all", name: "All Skills" },
  { id: "frontend", name: "Frontend", icon: <Layout size={16} /> },
  { id: "backend", name: "Backend", icon: <Server size={16} /> },
  { id: "others", name: "Other Technologies", icon: <Palette size={16} /> },
];

const skillsData = [
  // Frontend
{ name: "React", level: 95, category: "frontend", color: "bg-accent-emerald" },
{ name: "JavaScript", level: 90, category: "frontend", color: "bg-accent-emerald" },
{ name: "TypeScript", level: 75, category: "frontend", color: "bg-accent-emerald" },
{ name: "Node.js", level: 90, category: "frontend", color: "bg-accent-emerald" },
{ name: "MongoDB", level: 90, category: "frontend", color: "bg-accent-emerald" },
{ name: "Express.js", level: 95, category: "frontend", color: "bg-accent-emerald" },

  // Backend
  { name: "Node.js", level: 88, category: "backend", color: "bg-accent-purple" },
  { name: "Express.js", level: 90, category: "backend", color: "bg-accent-purple" },
  { name: "REST APIs", level: 92, category: "backend", color: "bg-accent-purple" },
  { name: "MongoDB", level: 90, category: "backend", color: "bg-accent-purple" },
  { name: "PostgreSQL", level: 70, category: "backend", color: "bg-accent-purple" },
  { name: "WebSockets", level: 80, category: "backend", color: "bg-accent-purple" },

  // Other Technologies
  { name: "Prisma ORM", level: 75, category: "others", color: "bg-accent-orange" },
  { name: "Git & GitHub", level: 95, category: "others", color: "bg-accent-orange" },
  { name: "Docker", level: 60, category: "others", color: "bg-accent-orange" },
  { name: "AWS S3/EC2", level: 70, category: "others", color: "bg-accent-orange" },
  { name: "Vercel / Netlify", level: 90, category: "others", color: "bg-accent-orange" },
  { name: "JWT Authentication", level: 85, category: "others", color: "bg-accent-orange" },
  { name: "AI Integration", level: 85, category: "others", color: "bg-accent-orange" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const filteredSkills = skillsData.filter(
    (skill) =>
      activeCategory === "all" || skill.category === activeCategory
  );

  const visibleSkills = showAll
    ? filteredSkills
    : filteredSkills.slice(0, 6);

  return (
    <section
      id="skills"
      className="py-24 bg-charcoal-100/40 dark:bg-charcoal-900/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-accent-emerald font-semibold mb-2">
            WHAT I CAN DO
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 dark:text-white">
            My Skill Set
          </h2>

          <div className="w-12 h-1 bg-accent-emerald mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setShowAll(false);
              }}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
  activeCategory === category.id
    ? "bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 shadow-md scale-105"
    : "bg-white text-charcoal-700 border border-charcoal-200 hover:bg-charcoal-100 dark:bg-charcoal-800 dark:text-white dark:border-charcoal-700 dark:hover:bg-charcoal-700"
              }`}
            >
              {category.icon && (
                <span className="opacity-80">{category.icon}</span>
              )}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Skills */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="p-6 rounded-2xl glassmorphism-card hover:scale-[1.02] hover:shadow-lg dark:hover:shadow-black/20 hover:border-charcoal-300 dark:hover:border-charcoal-700 transition-all duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-charcoal-900 dark:text-white text-base">
                    {skill.name}
                  </h4>

                  <span className="text-xs font-mono font-bold text-charcoal-500 dark:text-charcoal-400 bg-charcoal-100 dark:bg-charcoal-950 px-2 py-0.5 rounded">
                    {skill.level}%
                  </span>
                </div>

                <div className="w-full h-2 bg-charcoal-200 dark:bg-charcoal-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${skill.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* See All / Show Less */}
        {filteredSkills.length > 6 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 rounded-xl border border-accent-purple/30 text-accent-purple dark:text-accent-purple font-semibold hover:bg-accent-purple/10 hover:scale-105 transition-all duration-300"
            >
              {showAll ? "Show Less" : `See All Skills (${filteredSkills.length})`}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}