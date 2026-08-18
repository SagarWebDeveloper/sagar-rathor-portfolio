import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experienceData = [
  {
    id: 1,
    role: "Web Developer Intern",
    company: "Ducat India",
    period: "Jan 2025 - Oct 2025",
    description:
      "Worked on full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Developed RESTful APIs, authentication features, responsive user interfaces, database operations, and optimized application performance. Used Git and GitHub for version control and collaborative development.",
    color: "border-accent-emerald",
    dotColor: "bg-accent-emerald",
  },
  {
    id: 2,
    role: "Freelance Web Developer",
    company: "Self-Employed",
    period: "Oct 2025 - May 2026",
    description:
      "Developed responsive portfolio websites, CRUD applications, and modern frontend projects using React.js, JavaScript, and Tailwind CSS. Built reusable components, integrated APIs, and deployed projects using Netlify and GitHub.",
    color: "border-accent-orange",
    dotColor: "bg-accent-orange",
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "Tryonix Studio",
    period: "May 2026 - Present",
    description:
      "Developing an AI-powered hiring platform using TypeScript, React, Node.js, PostgreSQL, Prisma, and WebSockets. Working on multi-tenant architecture, authentication, REST APIs, AI-powered evaluation workflows, adaptive interviews, technical assessments, and real-time voice proctoring.",
    color: "border-accent-purple",
    dotColor: "bg-accent-purple",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-charcoal-100/40 dark:bg-charcoal-900/10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-accent-purple font-semibold mb-2">
            MY CAREER PATH
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 dark:text-white">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-accent-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-gray-400 dark:border-gray-500 ml-4 md:ml-32 py-4 space-y-12">
          {experienceData.map((item, idx) => (
            <div key={item.id} className="relative group">
              
              {/* Timeline Indicator Dot */}
              <div className={`absolute -left-[6px] top-6 w-3 h-3 rounded-full ${item.dotColor} border-2 border-charcoal-50 dark:border-charcoal-950 shadow-md group-hover:scale-150 transition-transform duration-300 z-10`} />

              {/* Date Box (visible beside bullet on wide screens, nested on small screens) */}
              <div className="hidden md:block absolute -left-36 top-4 w-28 text-right pr-4">
                <span className="text-sm font-bold text-charcoal-500 dark:text-charcoal-400 font-mono">
                  {item.period}
                </span>
              </div>

              {/* Timeline Details Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`ml-6 md:ml-10 p-6 rounded-2xl glassmorphism-card border-l-4 ${item.color} hover:shadow-lg dark:hover:shadow-black/20 hover:border-charcoal-350 dark:hover:border-charcoal-700 transition-all duration-300`}
              >
                {/* Mobile Period element (only screens < md) */}
                <div className="md:hidden flex items-center space-x-1.5 text-xs font-bold text-charcoal-500 dark:text-charcoal-400 font-mono mb-2">
                  <Calendar size={12} />
                  <span>{item.period}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-charcoal-900 dark:text-white flex items-center gap-2">
                      <Briefcase size={16} className="text-charcoal-400" />
                      {item.role}
                    </h3>
                    <h4 className="text-sm font-semibold text-accent-orange mt-0.5">
  {item.company}
</h4>
                  </div>
                </div>

               <p className="text-charcoal-600 dark:text-charcoal-300 text-sm leading-relaxed">
  {item.description}
</p>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
