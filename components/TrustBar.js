"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    text: "Amazing environment for kids to grow and learn.",
    avatar: "👩",
    bg: "bg-amber-400",
  },
  {
    text: "Teachers are caring and programs are excellent!",
    avatar: "👨",
    bg: "bg-violet-400",
  },
  {
    text: "My child loves going to school every day!",
    avatar: "👩",
    bg: "bg-pink-400",
  },
];

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="bg-[#1e1b4b] py-8 md:py-8 overflow-hidden border-b border-white/5"
      aria-label="Trust indicators"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
          
          {/* ── Left: Trusted badge ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 shrink-0"
          >
            <div className="w-12 h-12 bg-violet-500/20 rounded-2xl flex items-center justify-center border border-violet-500/30">
              <BadgeCheck size={24} className="text-violet-400" />
            </div>
            <div>
              <p className="text-white font-black text-lg md:text-base leading-tight">
                Trusted by Parents
              </p>
              <p className="text-violet-400 font-bold text-base md:text-sm leading-tight">
                & Loved by Students
              </p>
            </div>
          </motion.div>

          {/* Vertical Divider (Desktop Only) */}
          <div className="hidden lg:block w-px h-12 bg-white/10 mx-4" aria-hidden="true" />
          
          {/* Horizontal Divider (Mobile Only) */}
          <div className="lg:hidden w-full h-px bg-white/5" aria-hidden="true" />

          {/* ── Center: Testimonials (Mobile Scrollable) ── */}
          <div className="w-full lg:flex-1 overflow-x-auto no-scrollbar py-2">
            <div className="flex flex-row lg:justify-center items-center gap-6 min-w-max lg:min-w-0 px-2">
              {testimonials.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex items-center gap-3 w-[240px] sm:w-auto"
                >
                  <div
                    className={`w-10 h-10 ${item.bg} rounded-full flex items-center justify-center text-lg shrink-0 shadow-lg shadow-black/20`}
                    aria-hidden="true"
                  >
                    {item.avatar}
                  </div>
                  <div className="max-w-[180px]">
                    <p className="text-white/90 text-[13px] sm:text-xs font-medium leading-snug mb-1 italic">
                      "{item.text}"
                    </p>
                    <div className="flex gap-0.5" aria-label="5 stars">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={12}
                          className="fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Horizontal Divider (Mobile Only) */}
          <div className="lg:hidden w-full h-px bg-white/5" aria-hidden="true" />

          {/* Vertical Divider (Desktop Only) */}
          <div className="hidden lg:block w-px h-12 bg-white/10 mx-4" aria-hidden="true" />

          {/* ── Right: Rating ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-row lg:flex-col items-center gap-4 lg:gap-1 shrink-0"
          >
            <div className="flex items-baseline gap-1">
              <span className="text-white text-4xl lg:text-3xl font-black leading-none tracking-tight">4.9</span>
              <span className="text-amber-400 text-sm font-bold">/5</span>
            </div>
            
            <div className="text-left lg:text-center">
               <div className="flex gap-0.5 lg:justify-center mb-1" aria-label="4.9 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-white/40 text-[10px] uppercase tracking-wider font-bold">
                2,500+ Reviews
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Adding custom scrollbar hide utility via Tailwind inline (Optional) */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}