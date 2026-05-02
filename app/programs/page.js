import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Users, BookOpen, Star, CheckCircle2, Calendar } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import SectionLabel from "@/components/SectionLabel";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Programs",
  description:
    "Explore EduSphere's age-appropriate programs: Playgroup, Pre-Kindergarten, Kindergarten, and Primary School — all designed for India's brightest futures.",
};

const programs = [
  {
    id: "playgroup",
    title: "Playgroup",
    subtitle: "First Steps into Wonder",
    age: "Age 2 – 3 Years",
    duration: "3 hrs / day",
    capacity: "15 students / class",
    color: "from-violet-500 to-purple-700",
    accent: "text-brand-purple bg-brand-purple-bg",
    borderColor: "border-brand-purple",
    icon: "🧩",
    image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=600&auto=format&fit=crop&q=80",
    description:
      "Our Playgroup program is designed to gently introduce toddlers to the joy of learning. Through sensory play, storytelling, music, and art, children develop motor skills, emotional intelligence, and early social bonds.",
    highlights: [
      "Sensory play stations",
      "Early language development",
      "Social bonding activities",
      "Music & movement",
      "Outdoor play",
      "Parent involvement sessions",
    ],
  },
  {
    id: "pre-k",
    title: "Pre-Kindergarten",
    subtitle: "Curiosity Comes Alive",
    age: "Age 3 – 4 Years",
    duration: "4 hrs / day",
    capacity: "18 students / class",
    color: "from-teal-400 to-emerald-600",
    accent: "text-teal-700 bg-teal-50",
    borderColor: "border-emerald-400",
    icon: "🌱",
    image: "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=600&auto=format&fit=crop&q=80",
    description:
      "Pre-K is where structured learning begins in the most playful way. Children engage in hands-on science experiments, creative arts, early literacy, and mathematical thinking — all through play-based exploration.",
    highlights: [
      "Pre-literacy & phonics",
      "Number sense activities",
      "Science exploration",
      "Creative arts & crafts",
      "Yoga & mindfulness",
      "Group projects & presentations",
    ],
  },
  {
    id: "kindergarten",
    title: "Kindergarten",
    subtitle: "Learning Takes Off",
    age: "Age 4 – 5 Years",
    duration: "5 hrs / day",
    capacity: "20 students / class",
    color: "from-amber-400 to-orange-600",
    accent: "text-amber-700 bg-amber-50",
    borderColor: "border-amber-400",
    icon: "📚",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&auto=format&fit=crop&q=80",
    description:
      "Kindergarten marks the exciting transition to structured academics. Children develop reading, writing, and mathematical foundations while continuing to learn through discovery, play, and creative expression.",
    highlights: [
      "Reading & writing foundations",
      "Mathematics & problem solving",
      "Environmental science",
      "Digital literacy basics",
      "Sports & physical education",
      "Community & citizenship",
    ],
  },
  {
    id: "primary",
    title: "Primary School",
    subtitle: "Future Leaders Begin Here",
    age: "Age 6+ Years (Class 1–5)",
    duration: "6 hrs / day",
    capacity: "25 students / class",
    color: "from-pink-500 to-rose-600",
    accent: "text-pink-700 bg-pink-50",
    borderColor: "border-pink-400",
    icon: "🏆",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=80",
    description:
      "Our Primary School follows a blended CBSE/ICSE approach enriched with 21st-century skills. Students develop critical thinking, leadership, and collaboration alongside strong academic foundations.",
    highlights: [
      "CBSE/ICSE curriculum",
      "STEM & robotics labs",
      "Arts, music & theater",
      "Leadership programs",
      "Competitive sports",
      "Annual Olympiads & competitions",
    ],
  },
];

const extras = [
  {
    icon: "🎭",
    title: "After School Care",
    desc: "Safe, enriching after-school activities until 6:30 PM — art, dance, coding, and more.",
  },
  {
    icon: "🚌",
    title: "School Transport",
    desc: "GPS-tracked, air-conditioned buses with trained attendants for safe daily commutes.",
  },
  {
    icon: "🍱",
    title: "Nutrition Program",
    desc: "Freshly prepared, dietitian-approved nutritious meals and snacks every day.",
  },
  {
    icon: "🏥",
    title: "On-Campus Clinic",
    desc: "Qualified nurse and first-aid facility available throughout school hours.",
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,_#f5f3ff_0%,_#fdf4ff_40%,_#fafffe_100%)] py-22 md:py-26 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <SectionLabel label="Our Programs" />
            <h1 className="font-baloo text-5xl md:text-7xl font-extrabold text-gray-900 mt-4 mb-6 leading-tight">
              Programs for{" "}
              <span className="gradient-text">Every Stage</span>
            </h1>
            <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto mb-10">
              From playful toddlers to curious young leaders — our thoughtfully
              designed programs meet every child exactly where they are.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/pricing" className="btn-primary">
                View Fees & Admissions <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-outline">
                <Calendar className="w-4 h-4" /> Book a Campus Tour
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Programs Detail */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main space-y-20">
          {programs.map((program, i) => (
            <AnimateOnScroll key={program.id} direction={i % 2 === 0 ? "right" : "left"}>
              <div
                id={program.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  i % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
                style={{ direction: i % 2 !== 0 ? "rtl" : "ltr" }}
              >
                {/* Image */}
                <div style={{ direction: "ltr" }}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      className="object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-20`} />
                    <div className="absolute top-4 left-4">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${program.accent}`}>
                        {program.age}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div style={{ direction: "ltr" }}>
                  <span className="text-4xl">{program.icon}</span>
                  <h2 className="font-baloo font-extrabold text-4xl text-gray-900 mt-3 mb-1">
                    {program.title}
                  </h2>
                  <p className="text-brand-purple font-semibold mb-4">{program.subtitle}</p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Clock className="w-4 h-4 text-brand-purple" /> {program.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Users className="w-4 h-4 text-brand-purple" /> {program.capacity}
                    </span>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-6">{program.description}</p>

                  <div className="grid grid-cols-2 gap-2.5 mb-8">
                    {program.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{h}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/pricing" className="btn-primary inline-flex">
                    View Fees & Enroll <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* Extra Services */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="container-main">
          <div className="text-center mb-12">
            <AnimateOnScroll>
              <SectionLabel label="Beyond Academics" color="green" />
              <h2 className="font-baloo text-4xl font-extrabold text-gray-900 mt-4">
                Everything Your Child <span className="gradient-text">Needs</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extras.map((e, i) => (
              <AnimateOnScroll key={e.title} delay={i * 0.1} direction="up">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-50 p-6 text-center hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  <span className="text-4xl block mb-4">{e.icon}</span>
                  <h3 className="font-baloo font-bold text-lg text-gray-900 mb-2">{e.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{e.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}