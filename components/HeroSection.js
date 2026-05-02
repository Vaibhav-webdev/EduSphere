"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar, Globe, Users, BookOpen, MapPin, Sparkles } from "lucide-react";

const stats = [
  { icon: Globe, value: "25+", label: "Years Experience", color: "text-violet-600", bg: "bg-violet-50" },
  { icon: Users, value: "12K+", label: "Happy Students", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: BookOpen, value: "150+", label: "Expert Teachers", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: MapPin, value: "20+", label: "Campuses", color: "text-pink-600", bg: "bg-pink-50" },
];

export default function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section ref={ref} className="relative pt-16 pb-20 lg:pt-20 lg:pb-22 overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-100/50 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-100/50 rounded-full blur-[100px]" />
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ backgroundImage: "radial-gradient(#6d28d9 0.5px, transparent 0.5px)", backgroundSize: "30px 30px" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* ────── LEFT CONTENT ────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 text-violet-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={14} className="text-violet-500 animate-pulse" />
              Nurturing Young Minds
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl sm:text-6xl xl:text-7xl font-black text-gray-900 leading-[1.05] mb-6">
              Where Learning <br />
              Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-500 italic px-2">Happiness</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-gray-500 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              Empowering children to explore their potential through creative, 
              play-based learning in a world-class environment.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgb(124 58 237 / 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-violet-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-xl shadow-violet-200 transition-all"
              >
                Explore Programs
                <ArrowRight size={20} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(243, 244, 246, 1)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all"
              >
                Book a Tour
                <Calendar size={20} className="text-violet-500" />
              </motion.button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col lg:flex-row items-center lg:items-start gap-3">
                  <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center shrink-0`}>
                    <stat.icon size={18} className={stat.color} />
                  </div>
                  <div className="text-center lg:text-left">
                    <p className={`text-xl font-black text-gray-900 leading-none mb-1`}>{stat.value}</p>
                    <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-tighter">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ────── RIGHT VISUAL ────── */}
          <div className="relative order-1 lg:order-2 h-[450px] sm:h-[600px] lg:h-[650px] w-full">
            
            {/* Main Decorative Blob */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] z-0"
            >
              <div className="w-full h-full bg-gradient-to-br from-amber-200 via-amber-400 to-orange-400 rounded-[40%_60%_70%_30%/40%_50%_60%_40%] animate-blob shadow-2xl opacity-90" />
            </motion.div>

            {/* Floating Glass Card - Creative */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-12 left-[5%] z-30 bg-white/70 backdrop-blur-xl border border-white/40 p-4 rounded-2xl shadow-2xl flex items-center gap-4 hidden sm:flex"
            >
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-2xl">🎨</div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Methodology</p>
                <p className="text-sm font-black text-gray-900">Creative Learning</p>
              </div>
            </motion.div>

            {/* Main Image Container */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[80%] z-10"
            >
              <div className="relative w-full h-full rounded-[2rem] sm:rounded-[3.5rem] overflow-hidden border-[8px] sm:border-[12px] border-white shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=1200"
                  alt="Happy student"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Secondary Image - Small Boy */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-4 right-[5%] w-32 h-32 sm:w-48 sm:h-48 z-20"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-4 sm:border-8 border-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&q=80&w=600"
                  alt="Student playing"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Parent Trust Badge */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 left-[0%] z-30 bg-white/80 backdrop-blur-xl border border-white/40 p-4 rounded-3xl shadow-2xl min-w-[200px]"
            >
              <p className="text-sm font-black text-gray-900 mb-2">7.5K+ Happy Parents ❤️</p>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-100">
                    <Image src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" fill />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-violet-600 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">+</div>
              </div>
            </motion.div>

            {/* Decorative Floating Icons */}
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/4 right-0 text-5xl z-20 opacity-80"
            >
              🚀
            </motion.div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-10 right-1/4 text-4xl z-20"
            >
              🎓
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}