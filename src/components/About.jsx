import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, Coffee, Users } from "lucide-react";

export default function About() {
  const stats = [
    { icon: <Award className="text-accent-emerald" size={24} />, number: "2+", label: "Years Experience" },
    { icon: <Briefcase className="text-accent-purple" size={24} />, number: "10+", label: "Projects " },
    { icon: <Users className="text-accent-orange" size={24} />, number: "25+", label: "Clients Served" },
    { icon: <Coffee className="text-accent-emerald" size={24} />, number: "200+", label: "Cups of Coffee" },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-widest text-accent-purple font-semibold mb-2"
        >
          GET TO KNOW ME
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-charcoal-900 dark:text-white"
        >
          About Me
        </motion.h2>
        <div className="w-12 h-1 bg-accent-purple mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid md:grid-cols-12 gap-12 items-center">
        {/* Left Side: Creative Vector Art (Placeholder replacements) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[340px] aspect-square rounded-2xl overflow-hidden glassmorphism-card p-4 group">
            {/* Background design accents */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-emerald/10 via-accent-purple/10 to-accent-orange/10 z-0" />
            <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-accent-purple/20 blur-xl group-hover:scale-150 transition-all duration-500" />
            <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-accent-emerald/20 blur-xl group-hover:scale-150 transition-all duration-500" />
            
            {/* The SVG Graphic representation of a screen/code */}
            <div className="relative z-10 w-full h-full border border-charcoal-200 dark:border-charcoal-800 rounded-xl bg-charcoal-900 dark:bg-charcoal-950 p-4 flex flex-col justify-between shadow-2xl">
              {/* Fake window toolbar */}
              <div className="flex items-center space-x-1.5 pb-3 border-b border-charcoal-800">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="text-[10px] text-charcoal-500 font-mono ml-4">Sagar_Rathor.js</span>
              </div>
              
              {/* Mock code screen */}
              <div className="flex-1 font-mono text-[10px] sm:text-xs text-charcoal-400 py-3 space-y-2 select-none">
                <p className="text-accent-purple font-semibold"><span className="text-accent-emerald">const</span> developer = &#123;</p>
                <p className="pl-4"><span className="text-charcoal-300">name:</span> <span className="text-accent-orange">"Sagar_Rathor"</span>,</p>
                <p className="pl-4"><span className="text-charcoal-300">role:</span> <span className="text-accent-orange">"Full-Stack Developer"</span>,</p>
                <p className="pl-4"><span className="text-charcoal-300">skills:</span> <span className="text-accent-emerald">[</span></p>
                <p className="pl-8"><span className="text-accent-orange">"React"</span>, <span className="text-accent-orange">"Node.js"</span>,</p>
                <p className="pl-8"><span className="text-accent-orange">"Express.js"</span>, <span className="text-accent-orange">"MongoDB"</span></p>
                <p className="pl-4"><span className="text-accent-emerald">]</span>,</p>
                <p className="pl-4"><span className="text-charcoal-300">passion:</span> <span className="text-accent-orange">"Aesthetics & Speed"</span></p>
                <p className="text-accent-purple font-semibold">&#125;;</p>
              </div>

              {/* Graphic Logo overlay */}
              <div className="flex items-center justify-between pt-2 border-t border-charcoal-800 text-[10px] text-charcoal-500 font-mono">
                <span>// Ready to innovate</span>
                <span className="text-accent-emerald">100% OK</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Narrative Bio */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-7 flex flex-col justify-center space-y-6"
        >
          <h3 className="text-2xl font-bold text-charcoal-800 dark:text-charcoal-100">
            Designing and coding beautiful digital systems
          </h3>
          <p className="text-charcoal-600 dark:text-charcoal-400 leading-relaxed text-sm md:text-base">
            I am a MERN Stack Developer specializing in building scalable and responsive web applications using MongoDB, Express.js, React, and Node.js. I focus on developing clean backend architectures, secure REST APIs, authentication systems, and smooth frontend experiences.
          </p>
          <p className="text-charcoal-600 dark:text-charcoal-400 leading-relaxed text-sm md:text-base">
           I have experience working with API integrations, OAuth authentication, JWT-based authorization, and third-party services. My engineering philosophy centers on writing clean, structured, and maintainable code while building fast, secure, and scalable web applications. I continuously learn modern development patterns and best practices to create reliable solutions aligned with today’s web standards.

          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="p-4 rounded-xl border border-charcoal-200 dark:border-charcoal-850 bg-white/40 dark:bg-charcoal-900/40 backdrop-blur-sm flex flex-col items-center text-center"
              >
                <div className="mb-2 p-2 rounded-lg bg-charcoal-100 dark:bg-charcoal-950">
                  {stat.icon}
                </div>
                <span className="text-2xl font-extrabold text-charcoal-900 dark:text-white">
                  {stat.number}
                </span>
                <span className="text-[11px] font-medium text-charcoal-500 dark:text-charcoal-400 uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
