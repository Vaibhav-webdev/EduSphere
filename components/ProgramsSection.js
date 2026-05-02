"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    title: "Playgroup",
    age: "Age 2 – 3 Years",
    emoji: "🧩",
    bg: "bg-violet-100",
    cardBg: "bg-violet-50",
    iconBg: "bg-violet-500",
    border: "border-violet-100",
    accent: "text-violet-600",
    illustration: "🎭",
    gradientFrom: "#ede9fe",
    gradientTo: "#c4b5fd",
  },
  {
    title: "Pre-Kindergarten",
    age: "Age 3 – 4 Years",
    emoji: "✏️",
    bg: "bg-teal-100",
    cardBg: "bg-teal-50",
    iconBg: "bg-teal-500",
    border: "border-teal-100",
    accent: "text-teal-600",
    illustration: "🌿",
    gradientFrom: "#ccfbf1",
    gradientTo: "#5eead4",
  },
  {
    title: "Kindergarten",
    age: "Age 4 – 5 Years",
    emoji: "🌟",
    bg: "bg-amber-100",
    cardBg: "bg-amber-50",
    iconBg: "bg-amber-500",
    border: "border-amber-100",
    accent: "text-amber-600",
    illustration: "⭐",
    gradientFrom: "#fef9c3",
    gradientTo: "#fde047",
  },
  {
    title: "Primary School",
    age: "Age 6+ Years",
    emoji: "📚",
    bg: "bg-pink-100",
    cardBg: "bg-pink-50",
    iconBg: "bg-pink-500",
    border: "border-pink-100",
    accent: "text-pink-600",
    illustration: "🌸",
    gradientFrom: "#fce7f3",
    gradientTo: "#f9a8d4",
  },
];

export default function ProgramsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="programs-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr] gap-12 lg:gap-16 items-center lg:items-start">
    
    {/* ── Left: Header ── */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center lg:items-start text-center lg:text-left w-full"
    >
      <span className="text-violet-600 font-bold tracking-wide uppercase text-sm mb-3">
        Our Programs
      </span>
      <h2
        id="programs-heading"
        className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4"
      >
        Programs for
        <br className="hidden lg:block" /> Every Stage
      </h2>
      <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8 max-w-lg lg:max-w-none">
        From early learners to future leaders, we provide the right
        foundation for every step of their journey.
      </p>
      <motion.button
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3.5 rounded-2xl font-bold transition-colors shadow-lg shadow-gray-200"
        aria-label="View all programs"
      >
        View All Programs
        <ArrowRight size={18} aria-hidden="true" />
      </motion.button>
    </motion.div>

    {/* ── Right: Cards Grid ── */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 w-full">
      {programs.map((program, i) => (
        <motion.article
          key={program.title}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
          whileHover={{ y: -8, scale: 1.02 }}
          className={`${program.cardBg} border ${program.border} rounded-[2rem] overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300`}
          aria-label={`${program.title} program`}
        >
          {/* Image placeholder area */}
          <div
            className="h-44 sm:h-40 lg:h-44 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${program.gradientFrom} 0%, ${program.gradientTo} 100%)`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                className="text-6xl sm:text-5xl lg:text-6xl select-none"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                aria-hidden="true"
              >
                {program.illustration}
              </motion.span>
            </div>
            
            {/* Decorative circles */}
            <div
              className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-30 group-hover:scale-150 transition-transform duration-500"
              style={{ background: program.gradientTo }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500"
              style={{ background: program.gradientTo }}
              aria-hidden="true"
            />
          </div>

          {/* Card content */}
          <div className="p-5">
            <div className="flex items-center gap-3 mb-2 pr-2">
              <div
                className={`w-8 h-8 ${program.iconBg} rounded-xl flex items-center justify-center shrink-0`}
              >
                <span className="text-sm" aria-hidden="true">
                  {program.emoji}
                </span>
              </div>
              <h3
                className={`font-black text-base sm:text-sm lg:text-base ${program.accent} leading-tight group-hover:opacity-80 transition-opacity`}
              >
                {program.title}
              </h3>
            </div>
            <p className="text-gray-500 text-sm sm:text-xs lg:text-sm font-medium">
              {program.age}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
    
  </div>
      </div>
    </section>
  );
}