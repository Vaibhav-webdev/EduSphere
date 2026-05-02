import Image from "next/image";
import { Award, Users, BookOpen, MapPin } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { value: "25+", label: "Years of Excellence", icon: Award, color: "bg-brand-purple/20 text-brand-purple-light" },
  { value: "12K+", label: "Happy Students", icon: Users, color: "bg-emerald-500/20 text-emerald-400" },
  { value: "150+", label: "Expert Teachers", icon: BookOpen, color: "bg-amber-500/20 text-amber-400" },
  { value: "20+", label: "Campuses", icon: MapPin, color: "bg-pink-500/20 text-pink-400" },
];

const campusImages = [
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1562516710-76a01d04a6e3?w=400&auto=format&fit=crop&q=80",
];

export default function DarkStatsSection() {
  return (
    <section className="bg-brand-navy py-16 md:py-24">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <AnimateOnScroll>
              <h2 className="font-baloo text-4xl md:text-5xl font-extrabold text-white leading-tight mb-10">
                Growing Together
                <br />
                <span className="text-brand-yellow">Stronger Every Day</span>
              </h2>
            </AnimateOnScroll>

            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <AnimateOnScroll key={stat.label} delay={i * 0.1} direction="up">
                    <div className="flex items-center gap-4 bg-white/5 rounded-2xl p-5 border border-white/8 hover:border-white/20 transition-colors">
                      <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-baloo font-extrabold text-3xl text-white">
                          {stat.value}
                        </p>
                        <p className="text-gray-400 text-xs font-medium mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                );
              })}
            </div>
          </div>

          {/* Right — Image grid */}
          <AnimateOnScroll direction="left">
            <div className="grid grid-cols-2 gap-3">
              {campusImages.map((src, i) => (
                <div
                  key={i}
                  className={`relative rounded-2xl overflow-hidden ${
                    i === 0 ? "col-span-2 h-52" : "h-36"
                  } shadow-lg`}
                >
                  <Image
                    src={src}
                    alt={`Campus ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-navy/20" />
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}