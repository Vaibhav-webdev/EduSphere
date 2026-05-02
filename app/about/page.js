import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, Target, Lightbulb, Users, Award, GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import SectionLabel from "@/components/SectionLabel";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "About Us",
  description:
    "Learn about EduSphere's 25+ year journey, our mission, values, and the passionate team building India's future.",
};

const values = [
  {
    icon: Heart,
    title: "Child-First Approach",
    desc: "Every decision we make begins with one question: what is best for the child?",
    color: "text-brand-pink bg-pink-50",
  },
  {
    icon: Target,
    title: "Excellence in Education",
    desc: "We pursue the highest standards in curriculum design and teaching quality.",
    color: "text-brand-purple bg-brand-purple-bg",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    desc: "We nurture curiosity and encourage children to think outside the box.",
    color: "text-brand-yellow bg-amber-50",
  },
  {
    icon: Users,
    title: "Inclusive Community",
    desc: "Every child, regardless of background, deserves a world-class education.",
    color: "text-brand-green bg-emerald-50",
  },
];

const milestones = [
  { year: "2000", title: "Founded in Bangalore", desc: "Started with 1 classroom, 12 students, and a dream." },
  { year: "2005", title: "Expanded to 5 Cities", desc: "Opened campuses in Mumbai, Delhi, Hyderabad, and Pune." },
  { year: "2012", title: "Award-Winning Curriculum", desc: "Recognized by NCERT for innovative early childhood programs." },
  { year: "2018", title: "Digital Learning Launch", desc: "Launched our EdTech platform reaching 50,000+ students online." },
  { year: "2022", title: "20+ Campuses", desc: "Became India's fastest-growing premium early education network." },
  { year: "2025", title: "12,000+ Happy Students", desc: "Celebrating 25 years of shaping India's future leaders." },
];

const team = [
  {
    name: "Dr. Meera Nair",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80",
    bio: "PhD in Child Psychology from IIT Bombay. 25+ years transforming early education.",
  },
  {
    name: "Rajesh Kapoor",
    role: "Academic Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80",
    bio: "Former CBSE curriculum designer with 18+ years building world-class programs.",
  },
  {
    name: "Sunita Patel",
    role: "Head of Student Welfare",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80",
    bio: "Child counselor and behavioral specialist, ensuring every child thrives.",
  },
  {
    name: "Arjun Mehta",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1603415526960-f8f0b1c1b8a4?auto=format&fit=crop&q=80",
    bio: "IIT Delhi alumnus driving our EdTech innovation and digital-first future.",
  },
];

const accreditations = [
  "CBSE Affiliated",
  "ICSE Recognized",
  "ISO 9001:2015 Certified",
  "NCPCR Compliant",
  "UNESCO Associated",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,_#f5f3ff_0%,_#fdf4ff_40%,_#fafffe_100%)] py-22 md:py-26 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <AnimateOnScroll>
                <SectionLabel label="About EduSphere" />
                <h1 className="font-baloo text-5xl md:text-6xl font-extrabold text-gray-900 mt-4 mb-6 leading-tight">
                  25 Years of
                  <br />
                  <span className="gradient-text">Shaping Futures</span>
                </h1>
                <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
                  From a single classroom in Bangalore to 20+ campuses across
                  India — our journey has always been guided by one belief:
                  every child deserves the best start in life.
                </p>
                <div className="flex flex-wrap gap-3">
                  {accreditations.map((a) => (
                    <span
                      key={a}
                      className="flex items-center gap-1.5 text-xs font-semibold bg-white border border-brand-purple/20 text-brand-purple px-3 py-1.5 rounded-full shadow-sm"
                    >
                      <CheckCircle2 className="w-3 h-3 fill-brand-purple text-white" />
                      {a}
                    </span>
                  ))}
                </div>
              </AnimateOnScroll>
            </div>
            <AnimateOnScroll direction="left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=700&auto=format&fit=crop&q=80"
                  alt="EduSphere school building"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <AnimateOnScroll>
              <SectionLabel label="Our Mission" color="yellow" />
              <h2 className="font-baloo text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 mb-4">
                What Drives <span className="gradient-text">Everything We Do</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                To create a joyful, safe, and stimulating environment where
                every Indian child discovers their unique potential and grows
                into a confident, compassionate, and curious individual.
              </p>
            </AnimateOnScroll>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <AnimateOnScroll key={v.title} delay={i * 0.1} direction="up">
                  <div className="bg-gray-50 rounded-2xl shadow-lg border border-gray-50 p-6 h-full hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                    <div
                      className={`w-12 h-12 rounded-2xl ${v.color} flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-baloo font-bold text-lg text-gray-900 mb-2">
                      {v.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <AnimateOnScroll>
              <SectionLabel label="Our Journey" color="purple" />
              <h2 className="font-baloo text-4xl md:text-5xl font-extrabold text-gray-900 mt-4">
                A Story of <span className="gradient-text">Growth</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-purple via-brand-yellow to-brand-green hidden md:block" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <AnimateOnScroll key={m.year} delay={i * 0.08} direction={i % 2 === 0 ? "right" : "left"}>
                  <div
                    className={`flex gap-8 items-center ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"} md:w-[calc(50%-2rem)] ${
                      i % 2 === 0 ? "md:ml-0" : "md:ml-auto"
                    } relative`}
                  >
                    {/* Dot on timeline */}

                    <div className="bg-white rounded-2xl shadow-lg border border-gray-50 p-6 hover:shadow-card-hover transition-all duration-300">
                      <span className="font-baloo font-extrabold text-3xl text-brand-purple">
                        {m.year}
                      </span>
                      <h3 className="font-baloo font-bold text-lg text-gray-900 mt-1 mb-2">
                        {m.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="text-center mb-14">
            <AnimateOnScroll>
              <SectionLabel label="Leadership Team" color="green" />
              <h2 className="font-baloo text-4xl md:text-5xl font-extrabold text-gray-900 mt-4">
                The People Behind <span className="gradient-text">EduSphere</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <AnimateOnScroll key={member.name} delay={i * 0.1} direction="up">
                <div className="card-base overflow-hidden group hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-baloo font-bold text-lg text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-brand-purple text-sm font-semibold mb-2">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-xs leading-relaxed">{member.bio}</p>
                  </div>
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