import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-purple via-purple-600 to-violet-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="absolute top-1/2 left-0 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
      </div>

      {/* Floating emojis */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {["🎒", "📚", "✏️", "🎨", "⭐", "🏆", "🔬", "🌟"].map((emoji, i) => (
          <span
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              top: `${10 + (i * 11) % 80}%`,
              left: `${5 + (i * 13) % 90}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="container-main relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimateOnScroll>
            <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white/90 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              🌟 Admissions Open for 2025–26
            </span>

            <h2 className="font-baloo text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 text-balance">
              Ready to give your child
              <br />
              the <span className="text-brand-yellow">best start in life?</span>
            </h2>

            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Join thousands of families across India who trust EduSphere
              with their child&apos;s most important years.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-yellow text-gray-900 font-bold rounded-full hover:bg-amber-400 transition-all duration-300 shadow-yellow hover:-translate-y-0.5 text-base"
              >
                <Calendar className="w-5 h-5" />
                Schedule a Tour
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/25 transition-all duration-300 text-base"
              >
                Explore Programs
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
              {[
                "✅ No Hidden Fees",
                "🏆 Award Winning Curriculum",
                "📞 Free Counseling Session",
              ].map((badge, i) => (
                <span key={i} className="text-white/70 text-sm font-medium">
                  {badge}
                </span>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}