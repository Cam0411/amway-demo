import { motion } from "motion/react";

export const FloatingDroplet = ({ delay = 0, top = "10%", left = "10%", size = 40 }: { delay?: number, top?: string, left?: string, size?: number }) => (
  <motion.div
    animate={{
      y: [0, -30, 0],
      opacity: [0.2, 0.5, 0.2],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    className="absolute pointer-events-none z-0"
    style={{ top, left, width: size, height: size }}
  >
    <div className="w-full h-full bg-blue-400/20 rounded-full blur-xl" />
  </motion.div>
);

export const SmallGlow = ({ top, left, size = 300, delay = 0, opacity = 0.3 }: { top: string, left: string, size?: number, delay?: number, opacity?: number }) => (
  <motion.img
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: [opacity, opacity * 1.5, opacity], scale: [1, 1.2, 1] }}
    animate={{ 
      rotate: 360,
      y: [0, -20, 0]
    }}
    transition={{ 
      duration: 15 + Math.random() * 10, 
      repeat: Infinity, 
      ease: "linear",
      delay 
    }}
    viewport={{ once: true }}
    src="https://ik.imagekit.io/39wvgoqre/Ellipse%201%20(3).png"
    alt="Small Glow"
    className="absolute pointer-events-none blur-3xl z-0"
    style={{ top, left, width: size, height: size }}
  />
);
