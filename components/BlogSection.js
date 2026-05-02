"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

const featuredPost = {
  category: "Learning Tips",
  categoryColor: "bg-teal-100 text-teal-700",
  title: "5 Ways to Encourage Reading at Home",
  date: "May 5, 2025",
  excerpt:
    "Discover simple and effective strategies to help your child develop a love for reading that will last a lifetime.",
  gradient: "from-teal-200 via-blue-200 to-violet-200",
  emoji: "📖",
};

const sidePosts = [
  {
    category: "Parenting",
    categoryColor: "bg-pink-100 text-pink-700",
    title: "How to Build Confidence in Children",
    date: "April 28, 2025",
    gradient: "from-pink-200 to-rose-200",
    emoji: "💪",
  },
  {
    category: "School Events",
    categoryColor: "bg-amber-100 text-amber-700",
    title: "Annual Sports Day Highlights",
    date: "April 20, 2025",
    gradient: "from-amber-200 to-orange-200",
    emoji: "🏃",
  },
];

export default function BlogSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 lg:py-24 bg-white"
      aria-labelledby="blog-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-10"
        >
          <h2
            id="blog-heading"
            className="text-3xl sm:text-4xl font-black text-gray-900"
          >
            Latest from Our Blog
          </h2>
          <motion.a
            href="/blog"
            whileHover={{ x: 4 }}
            className="hidden sm:flex items-center gap-1.5 text-violet-600 font-bold text-sm hover:underline"
            aria-label="View all blog posts"
          >
            View All Blogs
            <ArrowRight size={14} aria-hidden="true" />
          </motion.a>
        </motion.div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
          {/* ── Featured Post ── */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="group bg-white rounded-3xl overflow-hidden border border-gray-100 card-shadow cursor-pointer"
            aria-label={`Featured post: ${featuredPost.title}`}
          >
            {/* Image area */}
            <div
              className={`h-52 sm:h-64 bg-gradient-to-br ${featuredPost.gradient} relative overflow-hidden`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  className="text-7xl select-none"
                  whileHover={{ scale: 1.1 }}
                  aria-hidden="true"
                >
                  {featuredPost.emoji}
                </motion.span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span
                  className={`inline-block ${featuredPost.categoryColor} text-xs font-bold px-3 py-1.5 rounded-full`}
                >
                  {featuredPost.category}
                </span>
              </div>
              {/* Placeholder label */}
              <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm rounded-lg px-2 py-1">
                <p className="text-white text-[10px] font-medium">Replace with photo</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-black text-gray-900 text-xl leading-tight mb-3 group-hover:text-violet-600 transition-colors">
                {featuredPost.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
                  <Calendar size={13} aria-hidden="true" />
                  {featuredPost.date}
                </div>
                <span className="text-violet-600 font-bold text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={12} aria-hidden="true" />
                </span>
              </div>
            </div>
          </motion.article>

          {/* ── Side Posts ── */}
          <div className="flex flex-col gap-5">
            {sidePosts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, x: 24 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.2 + i * 0.12 }}
                whileHover={{ y: -3 }}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 card-shadow cursor-pointer flex gap-0"
                aria-label={`Post: ${post.title}`}
              >
                {/* Thumbnail */}
                <div
                  className={`w-28 shrink-0 bg-gradient-to-br ${post.gradient} flex items-center justify-center rounded-l-2xl`}
                >
                  <span className="text-4xl select-none" aria-hidden="true">
                    {post.emoji}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 flex-1">
                  <span
                    className={`inline-block ${post.categoryColor} text-[10px] font-bold px-2.5 py-1 rounded-full mb-2`}
                  >
                    {post.category}
                  </span>
                  <h3 className="font-black text-gray-900 text-sm leading-snug mb-2 group-hover:text-violet-600 transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
                    <Calendar size={11} aria-hidden="true" />
                    {post.date}
                  </div>
                </div>
              </motion.article>
            ))}

            {/* CTA card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.44 }}
              className="bg-violet-50 border border-violet-100 rounded-2xl p-5 text-center"
            >
              <p className="text-violet-700 font-black text-sm mb-3">
                Get parenting tips & school updates
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white border border-violet-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-violet-300"
                  aria-label="Email address for newsletter"
                />
                <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile "View All" */}
        <div className="sm:hidden mt-6 text-center">
          <a
            href="/blog"
            className="inline-flex items-center gap-1.5 text-violet-600 font-bold text-sm"
          >
            View All Blogs
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}