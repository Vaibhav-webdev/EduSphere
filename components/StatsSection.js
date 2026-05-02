"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Users, BookOpen, MapPin } from "lucide-react";

const stats = [
  {
    icon: Globe,
    value: "25+",
    label: "Years of Excellence",
    iconBg: "bg-violet-500/20",
    iconColor: "text-violet-300",
  },
  {
    icon: Users,
    value: "12K+",
    label: "Happy Students",
    iconBg: "bg-teal-500/20",
    iconColor: "text-teal-300",
  },
  {
    icon: BookOpen,
    value: "150+",
    label: "Expert Teachers",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-300",
  },
  {
    icon: MapPin,
    value: "20+",
    label: "Campuses",
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-300",
  },
];

const campusColors = [
  "from-teal-400 to-teal-600",
  "from-violet-400 to-violet-600",
  "from-amber-400 to-amber-600",
  "from-pink-400 to-pink-600",
];

const campusEmojis = ["🏫", "🌳", "🏃", "📚"];
const campusLabels = ["Main Campus", "Nature Area", "Sports Ground", "Library"];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-[#1e1b4b] relative overflow-hidden"
      aria-label="School statistics"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Glow blobs */}
      <div
        className="absolute top-0 left-0 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-72 h-72 bg-teal-600/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ── Left: Copy + Stats ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-3">
                Growing Together
                <br />
                <span className="text-violet-300">Stronger Every Day</span>
              </h2>
              <p className="text-white/50 text-sm">
                Our numbers speak for the trust families place in EduSphere.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="bg-white/8 hover:bg-white/12 border border-white/10 rounded-2xl p-5 cursor-default transition-colors"
                >
                  <div
                    className={`w-10 h-10 ${stat.iconBg} rounded-xl flex items-center justify-center mb-3`}
                  >
                    <stat.icon
                      size={18}
                      className={stat.iconColor}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-white text-3xl font-black leading-none mb-1">
                    {stat.value}
                  </p>
                  <p className="text-white/50 text-xs font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right: Campus Photos Grid ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 gap-3"
          >
            {campusColors.map((gradient, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${gradient} ${
                  i === 0 ? "aspect-square" : i === 1 ? "aspect-[4/3]" : i === 2 ? "aspect-[4/3]" : "aspect-square"
                } flex items-end p-3 cursor-default`}
                aria-label={campusLabels[i]}
              >
                {/* Placeholder — replace with real <Image> */}
                <div className="absolute inset-0 flex items-center justify-center opacity-50">
                  <span className="text-5xl" aria-hidden="true">
                    {campusEmojis[i]}
                  </span>
                </div>
                {/* Label */}
                <div className="relative z-10 bg-black/30 backdrop-blur-sm rounded-lg px-2.5 py-1">
                  <p className="text-white text-xs font-bold">{campusLabels[i]}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}