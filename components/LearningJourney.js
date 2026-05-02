"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Home, BookOpen, Trophy, Rocket, Play } from "lucide-react";

const steps = [
  {
    icon: Home,
    step: "Step 01",
    title: "Join Us",
    desc: "Start their learning adventure",
    color: "bg-violet-500",
    lightBg: "bg-violet-50",
    textColor: "text-violet-500",
    ring: "ring-violet-200",
  },
  {
    icon: BookOpen,
    step: "Step 02",
    title: "Learn",
    desc: "Engaging classes and activities",
    color: "bg-teal-500",
    lightBg: "bg-teal-50",
    textColor: "text-teal-500",
    ring: "ring-teal-200",
  },
  {
    icon: Trophy,
    step: "Step 03",
    title: "Practice",
    desc: "Hands-on practice builds confidence",
    color: "bg-amber-500",
    lightBg: "bg-amber-50",
    textColor: "text-amber-500",
    ring: "ring-amber-200",
  },
  {
    icon: Rocket,
    step: "Step 04",
    title: "Grow",
    desc: "Grow into confident future leaders",
    color: "bg-pink-500",
    lightBg: "bg-pink-50",
    textColor: "text-pink-500",
    ring: "ring-pink-200",
  },
];

export default function LearningJourney() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-[#1e1b4b]"
      aria-labelledby="journey-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <span className="section-label">Our Learning Journey</span>
          <h2
            id="journey-heading"
            className="text-3xl sm:text-4xl font-black text-gray-100"
          >
            A Path of Growth
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Steps ── */}
          <div className="relative">
            {/* Connector line (desktop only) */}
            <div className="hidden sm:block absolute top-[52px] left-[52px] right-[52px] h-0.5 border-t-2 border-dashed border-gray-200 z-0" aria-hidden="true" />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2 relative z-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle */}
                  <motion.div
                    whileHover={{ scale: 1.12, y: -4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`w-[72px] h-[72px] ${step.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg ring-4 ${step.ring}`}
                  >
                    <step.icon size={28} className="text-white" aria-hidden="true" />
                  </motion.div>
                  <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-1">
                    {step.step}
                  </span>
                  <h3 className={`font-black text-base ${step.textColor} mb-1`}>
                    {step.title}
                  </h3>
                  <p className="text-gray-300 text-xs leading-snug">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right: Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            {/* Main visual container */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 h-64 sm:h-80 lg:h-96 flex items-center justify-center shadow-xl">
              {/* Placeholder — replace with real image */}
              <div className="text-center">
                <div className="text-8xl mb-3" aria-hidden="true">👩‍💻</div>
                <p className="text-amber-800 font-bold text-sm">
                  Personalized Learning
                </p>
                <p className="text-amber-700 text-xs opacity-70">
                  (Replace with real photo)
                </p>
              </div>

              {/* Play button overlay */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-6 left-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
                aria-label="Play video"
              >
                <Play size={18} className="text-violet-600 ml-0.5" fill="#7c3aed" />
              </motion.button>
            </div>

            {/* Floating label card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card absolute top-6 right-0 translate-x-4 rounded-2xl px-4 py-3 shadow-xl z-10 flex items-center gap-2"
            >
              <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center">
                <span className="text-xl" aria-hidden="true">🎯</span>
              </div>
              <div>
                <p className="text-xs font-black text-gray-800 leading-tight">
                  Personalized
                </p>
                <p className="text-xs font-black text-violet-600 leading-tight">
                  Learning
                </p>
              </div>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3 right-16 text-2xl"
              aria-hidden="true"
            >
              💎
            </motion.div>
            <div
              className="absolute -bottom-3 -left-3 w-8 h-8 bg-teal-400 rounded-full opacity-60"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}