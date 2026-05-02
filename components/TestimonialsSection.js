"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    text: "The teachers are amazing! My child has learned so much and gained so much confidence. EduSphere has truly been a transformative experience for our family.",
    name: "Priya Sharma",
    role: "Parent of Class 2 student",
    avatar: "👩",
    avatarBg: "bg-pink-400",
    stars: 5,
  },
  {
    text: "My son looks forward to school every single day! The curriculum is perfectly designed for his age and the teachers genuinely care about every child.",
    name: "Rajesh Kumar",
    role: "Parent of Kindergarten student",
    avatar: "👨",
    avatarBg: "bg-blue-400",
    stars: 5,
  },
  {
    text: "We enrolled our daughter in the Playgroup program and the progress has been remarkable. The environment is so warm, safe, and nurturing.",
    name: "Anita Mehta",
    role: "Parent of Playgroup student",
    avatar: "👩",
    avatarBg: "bg-amber-400",
    stars: 5,
  },
  {
    text: "EduSphere's approach to blending creativity with education is exceptional. Our child's communication and problem-solving skills have improved dramatically.",
    name: "Vikram Patel",
    role: "Parent of Primary School student",
    avatar: "👨",
    avatarBg: "bg-teal-400",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((v) => (v - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((v) => (v + 1) % testimonials.length);

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-gray-100"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-4xl font-black text-gray-900"
          >
            What Parents Say
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-xl"
        >
          {/* Card */}
          <div className="relative bg-violet-600 rounded-3xl p-8 overflow-hidden min-h-[260px]">
            {/* Decorative bg quote */}
            <div className="absolute top-4 right-6 opacity-10">
              <Quote size={72} className="text-white" aria-hidden="true" />
            </div>

            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500 rounded-full -translate-y-8 translate-x-8" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-20 h-20 bg-violet-500 rounded-full translate-y-6 -translate-x-6" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5" aria-label={`${testimonials[current].stars} stars`}>
                  {[...Array(testimonials[current].stars)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <blockquote className="text-white font-semibold text-base leading-relaxed mb-6">
                  &ldquo;{testimonials[current].text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 ${testimonials[current].avatarBg} rounded-full flex items-center justify-center text-xl`}
                    aria-hidden="true"
                  >
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <p className="text-white font-black text-sm">
                      – {testimonials[current].name}
                    </p>
                    <p className="text-violet-300 text-xs font-medium">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 bg-white border border-gray-200 hover:border-violet-300 hover:text-violet-600 rounded-full flex items-center justify-center text-gray-500 transition-colors shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 bg-white border border-gray-200 hover:border-violet-300 hover:text-violet-600 rounded-full flex items-center justify-center text-gray-500 transition-colors shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-1.5 ml-2" aria-label="Testimonial navigation dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={current === i ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === i
                      ? "w-6 bg-violet-600"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}