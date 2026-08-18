import React from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-charcoal-200 dark:border-charcoal-850 bg-white/20 dark:bg-charcoal-950/20 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex items-center space-x-2 text-charcoal-900 dark:text-white">
  
  <div className="w-10 h-10 flex items-center justify-center">
    <img
      src="/myLogo.png"
      alt="logo"
      className="w-full h-full object-contain"
    />
  </div>

  <span className="font-bold tracking-wider text-sm">
    Sagar<span className="text-accent-emerald font-light">.Dev</span>
  </span>

</div>

        {/* Mid Copyright */}
        <div className="text-center text-xs text-charcoal-600 dark:text-charcoal-450">
          <span>&copy; {currentYear} Sagar. All rights reserved. </span>
          <span className="hidden sm:inline font-mono"> | Designed for modern execution.</span>
        </div>

        {/* Back To Top Action */}
        <button
          onClick={handleScrollToTop}
          className="flex items-center space-x-2 text-xs font-bold text-charcoal-800 dark:text-charcoal-400 hover:text-blue-500 dark:hover:text-accent-emerald transition-colors p-2 rounded-lg border border-charcoal-200 dark:border-charcoal-850 hover:bg-charcoal-100 dark:hover:bg-charcoal-900 hover:cursor-pointer"
          aria-label="Scroll To Top"
        >
          <span>Back to top</span>
          <ArrowUp size={14} />
        </button>

      </div>
    </footer>
  );
}
