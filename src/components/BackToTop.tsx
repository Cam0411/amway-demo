import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

export const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const toggleVisible = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-blue-600 text-white p-3 md:p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-colors"
      aria-label="Back to top"
    >
      <ChevronRight className="-rotate-90 w-5 h-5 md:w-6 md:h-6" />
    </motion.button>
  );
};
