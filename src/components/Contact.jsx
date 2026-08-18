import React from "react";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,FaWhatsapp,
} from "react-icons/fa";

import {
  MdEmail,
  MdLocationOn,
  MdSend,
} from "react-icons/md";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 max-w-6xl mx-auto px-6"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent-emerald uppercase mb-2">
          Contact
        </p>

        <h2 className="text-4xl font-bold text-charcoal-900 dark:text-white">
          Get In Touch
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div>
            <h3 className="text-2xl font-bold mb-4 text-charcoal-900 dark:text-white">
              Let's build something amazing together.
            </h3>

            <p className="text-charcoal-600 dark:text-charcoal-400 leading-relaxed">
              Available for freelance projects, internships,
              and full-time opportunities in MERN Stack
              Development.
            </p>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent-emerald/10 text-accent-emerald">
              <MdEmail size={22} />
            </div>

            <div>
              <p className="text-sm text-charcoal-500">
                Email 
              </p>

              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sagarapple2017@gmail.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-emerald">Sagarapple2017@gmail.com</a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-accent-purple/10 text-accent-purple">
              <MdLocationOn size={22} />
            </div>

            <div>
              <p className="text-sm text-charcoal-500">
                Location
              </p>

              <p className="font-semibold">
                Hapur, Uttar Pradesh, India
              </p>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-6 pt-4">
            <a href="https://github.com/SagarWebDeveloper" target="_blank" rel="noopener noreferrer" className="transition hover:text-gray-700 dark:hover:text-gray-300 scale-100 hover:scale-[1.05]"><FaGithub size={30} />
            </a>
            <a href="https://linkedin.com/in/sagar-web-dev" target="_blank" rel="noopener noreferrer" className="transition hover:text-gray-700 dark:hover:text-gray-300 scale-100 hover:scale-[1.05]"><FaLinkedin className="text-blue-500" size={30} />
            </a>
            <a href="https://wa.me/918439998850" target="_blank" rel="noopener noreferrer" className="transition hover:text-gray-700 dark:hover:text-gray-300 scale-100 hover:scale-[1.05]"><FaWhatsapp className="text-green-500" size={30} />
            </a>
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.form
          action="https://formspree.io/f/mwpgywnv"
          method="POST"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-5 p-8 rounded-3xl border bg-white dark:bg-charcoal-900 shadow-xl"
        >
         <input type="text" name="name" placeholder="Your Name" required className="w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 text-charcoal-900 dark:text-white placeholder:text-charcoal-500 dark:placeholder:text-charcoal-400" />

         <input type="email" name="email" placeholder="Your Email" required className="w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 text-charcoal-900 dark:text-white placeholder:text-charcoal-500 dark:placeholder:text-charcoal-400" />
           
         <input type="text" name="subject" placeholder="Subject" className="w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 text-charcoal-900 dark:text-white placeholder:text-charcoal-500 dark:placeholder:text-charcoal-400" />
           
         <textarea name="message" rows="5" placeholder="Write your message..." required className="w-full px-4 py-3 rounded-xl border resize-none outline-none focus:ring-2 text-charcoal-900 dark:text-white placeholder:text-charcoal-500 dark:placeholder:text-charcoal-400" />
          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-charcoal-900 dark:bg-white text-white dark:text-black font-semibold flex justify-center items-center gap-2 hover:scale-[1.01] transition"
          >
            <span>Send Message</span>
            <MdSend size={18} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}