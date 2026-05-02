"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Gamepad2, BookMarked, User, TrendingUp, Zap, Target } from "lucide-react";

const tabs = [
  { id: "kids", label: "For Kids", icon: Gamepad2, color: "text-violet-600", bg: "bg-violet-50" },
  { id: "parents", label: "For Parents", icon: User, color: "text-pink-600", bg: "bg-pink-50" },
  { id: "teachers", label: "For Teachers", icon: BookMarked, color: "text-teal-600", bg: "bg-teal-50" },
];

const features = {
  kids: [
    {
      icon: Zap,
      title: "Interactive Lessons",
      desc: "Fun and engaging lessons designed for kids.",
      color: "text-violet-500",
      bg: "bg-violet-50",
    },
    {
      icon: Gamepad2,
      title: "Gamified Learning",
      desc: "Earn points, badges, and rewards while learning.",
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      desc: "See how your child is improving every day.",
      color: "text-teal-500",
      bg: "bg-teal-50",
    },
  ],
  parents: [
    {
      icon: Target,
      title: "Real-time Updates",
      desc: "Stay informed about your child's daily activities.",
      color: "text-pink-500",
      bg: "bg-pink-50",
    },
    {
      icon: TrendingUp,
      title: "Progress Reports",
      desc: "Detailed weekly and monthly performance insights.",
      color: "text-violet-500",
      bg: "bg-violet-50",
    },
    {
      icon: User,
      title: "Teacher Connect",
      desc: "Direct communication with your child's teachers.",
      color: "text-teal-500",
      bg: "bg-teal-50",
    },
  ],
  teachers: [
    {
      icon: BookMarked,
      title: "Lesson Planner",
      desc: "Smart tools to plan and manage classroom lessons.",
      color: "text-teal-500",
      bg: "bg-teal-50",
    },
    {
      icon: Zap,
      title: "Resource Library",
      desc: "Access thousands of educational materials.",
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      icon: TrendingUp,
      title: "Student Analytics",
      desc: "Monitor every student's growth and engagement.",
      color: "text-violet-500",
      bg: "bg-violet-50",
    },
  ],
};

const mockBadges = ["⭐", "🏆", "🎯", "🚀", "🌟"];
const mockActivities = ["Math Quiz", "Science", "Art Class"];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("kids");

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 lg:py-28 bg-white overflow-hidden"
      aria-labelledby="why-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <span className="block text-violet-600 font-bold tracking-wide uppercase text-sm mb-3">
            Why Choose Us
          </span>
          <h2
            id="why-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 max-w-xl"
          >
            An Exceptional Learning Experience
          </h2>
        </motion.div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[240px_1fr_280px] xl:grid-cols-[260px_1fr_320px] gap-10 lg:gap-8 xl:gap-12 items-start">
          
          {/* ── Left: Tabs ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 lg:col-span-1 flex flex-wrap justify-center lg:justify-start lg:flex-col gap-2 sm:gap-3 w-full"
            role="tablist"
            aria-label="Audience tabs"
          >
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tab-panel-${tab.id}`}
                className={`flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 text-left ${
                  activeTab === tab.id
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-200/80"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <tab.icon
                  size={18}
                  className={`shrink-0 ${activeTab === tab.id ? "text-white" : tab.color}`}
                  aria-hidden="true"
                />
                {tab.label}
              </motion.button>
            ))}
          </motion.div>

          {/* ── Center: App Mockup ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center md:justify-end lg:justify-center w-full"
          >
            <div className="w-full max-w-[280px] sm:max-w-[300px] lg:w-[280px] xl:w-[300px] bg-white rounded-[2rem] shadow-2xl shadow-gray-200/60 border border-gray-100 overflow-hidden relative group">
              
              {/* App header */}
              <div className="bg-gradient-to-r from-violet-600 to-violet-500 px-5 pt-6 pb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white/80 text-xs font-medium">Hello, Emma 👋</p>
                    <p className="text-white font-black text-sm sm:text-base leading-tight mt-0.5">
                      Let&apos;s continue your learning
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-sm">
                    <span className="text-xl" aria-hidden="true">🤖</span>
                  </div>
                </div>
              </div>

              <div className="px-5 -mt-5 relative z-10 pb-5">
                
                {/* Progress ring card */}
                <div className="bg-white rounded-2xl p-4 shadow-xl shadow-gray-100/50 mb-4 border border-gray-50">
                  <div className="flex items-center gap-4">
                    {/* Circle progress */}
                    <div className="relative w-16 h-16 shrink-0">
                      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                        <circle cx="32" cy="32" r="26" fill="none" stroke="#f3f4f6" strokeWidth="6" />
                        <motion.circle
                          cx="32" cy="32" r="26" fill="none"
                          stroke="#7c3aed" strokeWidth="6"
                          strokeDasharray="163.4"
                          initial={{ strokeDashoffset: 163.4 }}
                          animate={isInView ? { strokeDashoffset: 40 } : {}}
                          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-violet-600">
                        75%
                      </span>
                    </div>
                    
                    <div className="flex-1">
                      <p className="text-xs text-gray-400 font-medium mb-1.5">Progress</p>
                      {["Math", "Science", "English"].map((subj, i) => (
                        <div key={subj} className="flex items-center gap-2 mb-1.5 last:mb-0">
                          <span className="text-[10px] text-gray-500 w-11 font-medium">{subj}</span>
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              initial={{ width: 0 }}
                              animate={isInView ? { width: `${[80, 65, 90][i]}%` } : {}}
                              transition={{ duration: 1, delay: 0.6 + (i * 0.1) }}
                              style={{ background: ["#7c3aed", "#0d9488", "#f59e0b"][i] }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-xs font-black text-gray-700">Badges</p>
                    <p className="text-[10px] text-violet-600 font-bold bg-violet-50 px-2 py-0.5 rounded-full">4 +</p>
                  </div>
                  <div className="flex gap-2">
                    {mockBadges.map((badge, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 sm:w-9 sm:h-9 bg-amber-50/80 rounded-xl flex items-center justify-center text-sm sm:text-lg border border-amber-100/50"
                        aria-hidden="true"
                      >
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Activities */}
                <div>
                  <p className="text-xs font-black text-gray-700 mb-2.5">Activities</p>
                  <div className="space-y-2">
                    {mockActivities.map((act, i) => (
                      <div key={act} className="flex items-center gap-3 bg-gray-50/80 p-2 rounded-lg">
                        <div className={`w-2 h-2 rounded-full shrink-0 ${["bg-violet-500", "bg-teal-500", "bg-pink-500"][i]}`} aria-hidden="true" />
                        <span className="text-xs text-gray-700 font-medium">{act}</span>
                        <div className="ml-auto text-[10px] text-gray-400 font-medium">
                          {["Today", "Tomorrow", "Wed"][i]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Features ── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-4 w-full md:justify-start"
            id={`tab-panel-${activeTab}`}
            role="tabpanel"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-3 sm:gap-4"
              >
                {features[activeTab].map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-4 p-4 sm:p-5 bg-white border border-gray-100 shadow-sm rounded-2xl hover:bg-gray-50 hover:shadow-md transition-all cursor-default group"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 ${feature.bg} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon size={20} className={feature.color} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base text-gray-900 mb-1 group-hover:text-violet-700 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}