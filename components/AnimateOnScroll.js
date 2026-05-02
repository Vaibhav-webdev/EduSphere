"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AnimateOnScroll({
  children,
  delay = 0,
  direction = "up",
  className,
  duration = 0.6,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Initial positions tayyar karna
  const initialY = direction === "up" ? 40 : direction === "down" ? -40 : 0;
  const initialX = direction === "left" ? 40 : direction === "right" ? -40 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: initialY, x: initialX }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0 }
          : { opacity: 0, y: initialY, x: initialX }
      }
      transition={{ 
        duration, 
        delay, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}