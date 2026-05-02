"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  CalendarCheck,
  Users,
  GraduationCap,
  BadgeCheck,
  FileText,
  ChevronRight,
  Star,
  Phone,
  Download,
  Sparkles,
  BookOpen,
  Trophy,
  Smile,
  Baby,
} from "lucide-react";

/* ─── reveal hook ─── */
function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const y = direction === "up" ? 40 : direction === "none" ? 0 : 0;
  const x = direction === "left" ? 40 : direction === "right" ? -40 : 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── data ─── */
const steps = [
  {
    num: "01",
    icon: CalendarCheck,
    title: "Book a Campus Tour",
    desc: "Schedule a free guided visit to your nearest EduSphere campus. Meet our staff and experience the environment first-hand.",
    color: "bg-violet-600",
    glow: "shadow-[0_8px_30px_rgba(124,58,237,0.4)]",
    tag: "Step 1 · Free",
  },
  {
    num: "02",
    icon: ClipboardList,
    title: "Submit Application",
    desc: "Fill the online admission form with your child's details, preferred program, and document uploads. Takes under 5 minutes.",
    color: "bg-amber-500",
    glow: "shadow-[0_8px_30px_rgba(245,158,11,0.4)]",
    tag: "Step 2 · Online",
  },
  {
    num: "03",
    icon: Users,
    title: "Counseling Session",
    desc: "A warm, informal interaction session with our child development experts — not a test, just a friendly conversation.",
    color: "bg-emerald-500",
    glow: "shadow-[0_8px_30px_rgba(16,185,129,0.4)]",
    tag: "Step 3 · 30 mins",
  },
  {
    num: "04",
    icon: BadgeCheck,
    title: "Admission Confirmed",
    desc: "Receive your confirmation letter, fee schedule, and welcome kit. Your child's amazing journey begins here!",
    color: "bg-pink-500",
    glow: "shadow-[0_8px_30px_rgba(236,72,153,0.4)]",
    tag: "Step 4 · 5–7 days",
  },
];

const programs = [
  {
    id: "playgroup",
    icon: Baby,
    emoji: "🧩",
    name: "Playgroup",
    age: "Age 2–3 Years",
    seats: "Limited to 15 per class",
    color: "from-violet-500 to-purple-600",
    light: "bg-violet-50 text-violet-700",
    border: "border-violet-100",
    highlight: "border-l-violet-500",
    features: ["Sensory play", "Motor skill dev.", "Social bonding", "Music & art"],
  },
  {
    id: "pre-k",
    icon: BookOpen,
    emoji: "🌱",
    name: "Pre-Kindergarten",
    age: "Age 3–4 Years",
    seats: "Limited to 18 per class",
    color: "from-teal-400 to-emerald-600",
    light: "bg-teal-50 text-teal-700",
    border: "border-teal-100",
    highlight: "border-l-teal-500",
    features: ["Phonics & literacy", "Number sense", "Science play", "Yoga"],
  },
  {
    id: "kindergarten",
    icon: Sparkles,
    emoji: "📚",
    name: "Kindergarten",
    age: "Age 4–5 Years",
    seats: "Limited to 20 per class",
    color: "from-amber-400 to-orange-500",
    light: "bg-amber-50 text-amber-700",
    border: "border-amber-100",
    highlight: "border-l-amber-500",
    features: ["Reading & writing", "Math foundations", "STEM intro", "Sports"],
  },
  {
    id: "primary",
    icon: Trophy,
    emoji: "🏆",
    name: "Primary School",
    age: "Class 1–5",
    seats: "Limited to 25 per class",
    color: "from-pink-500 to-rose-600",
    light: "bg-pink-50 text-pink-700",
    border: "border-pink-100",
    highlight: "border-l-pink-500",
    features: ["CBSE / ICSE", "Robotics lab", "Arts & theater", "Leadership"],
  },
];

const documents = [
  { doc: "Child's Birth Certificate", required: true },
  { doc: "Passport-size photographs (4 copies)", required: true },
  { doc: "Parent / Guardian Aadhaar Card", required: true },
  { doc: "Previous school transfer certificate (if any)", required: false },
  { doc: "Medical fitness certificate", required: true },
  { doc: "Address proof (utility bill / rental agreement)", required: true },
  { doc: "Immunisation records", required: false },
  { doc: "Caste certificate (for scholarship applicants)", required: false },
];

const stats = [
  { value: "98%", label: "Parent Satisfaction", icon: Smile },
  { value: "500+", label: "Admissions / Year", icon: GraduationCap },
  { value: "5–7", label: "Days to Confirm", icon: CalendarCheck },
  { value: "₹0", label: "Application Fee", icon: Star },
];

const testimonials = [
  {
    quote: "The admissions process was so smooth. The counselor put my daughter completely at ease. We got confirmation within 5 days!",
    name: "Kavya Menon",
    city: "Bangalore",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop",
  },
  {
    quote: "Transparent, professional, and genuinely caring. No unnecessary pressure — they truly put the child first throughout the process.",
    name: "Saurabh Joshi",
    city: "Pune",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop",
  },
  {
    quote: "I visited 4 schools. EduSphere's campus tour alone convinced us. The warmth and professionalism was unmatched.",
    name: "Deepika Rao",
    city: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop",
  },
];

const scholarships = [
  {
    title: "Merit Scholarship",
    desc: "For students who demonstrate exceptional academic performance in their previous institution.",
    discount: "Up to 25% off",
    color: "from-violet-500 to-purple-600",
    icon: "🏅",
  },
  {
    title: "Need-Based Aid",
    desc: "Financial assistance for families who need support in affording quality education.",
    discount: "Up to 40% off",
    color: "from-emerald-500 to-teal-600",
    icon: "🤝",
  },
  {
    title: "Sibling Benefit",
    desc: "Families enrolling a second or third child receive automatic discounts on monthly fees.",
    discount: "10–15% off",
    color: "from-amber-400 to-orange-500",
    icon: "👨‍👩‍👧‍👦",
  },
];

/* ─── main ─── */
export default function AdmissionsPage() {
  const [activeProgram, setActiveProgram] = useState(0);
  const [tIndex, setTIndex] = useState(0);

  return (
    <>
      {/* ═══════════ HERO ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 py-24 md:py-36">
        {/* bg decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-amber-500/15 blur-3xl" />
          {/* grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* floating orbs */}
        {[
          { size: 80, top: "10%", left: "5%", color: "bg-violet-400/20", delay: 0 },
          { size: 50, top: "70%", left: "3%", color: "bg-amber-400/20", delay: 1 },
          { size: 60, top: "20%", right: "8%", color: "bg-emerald-400/20", delay: 0.5 },
          { size: 40, top: "75%", right: "5%", color: "bg-pink-400/20", delay: 1.5 },
        ].map((orb, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -20, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
            className={`pointer-events-none absolute rounded-full ${orb.color} blur-xl`}
            style={{ width: orb.size, height: orb.size, top: orb.top, left: (orb).left, right: (orb).right }}
          />
        ))}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* left text */}
            <div>
              <Reveal>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-4 py-2 text-sm font-bold text-violet-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
                  Admissions Open · 2025–26
                </span>
              </Reveal>

              <Reveal delay={0.1}>
                <h1
                  className="text-5xl font-black leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
                  style={{ fontFamily: "'Baloo 2', sans-serif" }}
                >
                  Begin Your
                  <br />
                  Child&apos;s{" "}
                  <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                    Journey
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
                  Simple, transparent, and child-friendly admissions process.
                  From Playgroup to Primary — we have a seat waiting for your
                  little one.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 rounded-full bg-amber-400 px-7 py-4 text-sm font-bold text-slate-900 shadow-[0_8px_30px_rgba(245,158,11,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_12px_40px_rgba(245,158,11,0.5)]"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book a Free Tour
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#apply-now"
                    className="flex items-center gap-2 rounded-full border-2 border-white/20 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/20"
                  >
                    <FileText className="h-4 w-4" />
                    Apply Online
                  </a>
                </div>
              </Reveal>
            </div>

            {/* right: stats grid */}
            <Reveal delay={0.15} direction="left">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20">
                      <s.icon className="h-5 w-5 text-violet-300" />
                    </div>
                    <p
                      className="text-4xl font-black text-white"
                      style={{ fontFamily: "'Baloo 2', sans-serif" }}
                    >
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════ PROCESS STEPS ══════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-16 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-violet-700">
              Admission Process
            </span>
            <h2
              className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              4 Simple{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Steps to Join
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              We've made the admissions process as easy and stress-free as
              possible — for parents and children alike.
            </p>
          </Reveal>

          {/* Steps */}
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* connector line (desktop) */}
            <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-violet-500 via-amber-400 via-emerald-500 to-pink-500 lg:block" />

            {steps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.12} direction="up">
                <div className="group relative flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]">
                  {/* step icon */}
                  <div
                    className={`relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${step.color} ${step.glow}`}
                  >
                    <step.icon className="h-7 w-7 text-white" />
                  </div>

                  {/* tag */}
                  <span className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    {step.tag}
                  </span>

                  <h3
                    className="mb-2 text-xl font-black text-slate-900"
                    style={{ fontFamily: "'Baloo 2', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500">{step.desc}</p>

                  {/* step number watermark */}
                  <span
                    className="pointer-events-none absolute right-5 top-4 select-none text-6xl font-black text-slate-50"
                    style={{ fontFamily: "'Baloo 2', sans-serif" }}
                  >
                    {step.num}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* bottom CTA */}
          <Reveal delay={0.3} className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 font-bold text-white shadow-[0_8px_30px_rgba(124,58,237,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(124,58,237,0.45)]"
            >
              Start Step 1 — Book Your Tour
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PROGRAMS CHOOSER ═══════════════════════════════ */}
      <section className="bg-gradient-to-br from-slate-50 to-violet-50/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 shadow-sm ring-1 ring-amber-100">
              Choose Program
            </span>
            <h2
              className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              Find the{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Right Fit
              </span>{" "}
              for Your Child
            </h2>
          </Reveal>

          {/* program tabs */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {programs.map((p, i) => (
              <motion.button
                key={p.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveProgram(i)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  activeProgram === i
                    ? `bg-gradient-to-r ${p.color} text-white shadow-lg`
                    : "bg-white text-slate-600 shadow-sm ring-1 ring-slate-100 hover:ring-violet-200"
                }`}
              >
                <span>{p.emoji}</span>
                {p.name}
              </motion.button>
            ))}
          </div>

          {/* active program card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProgram}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`overflow-hidden rounded-3xl border-l-4 ${programs[activeProgram].highlight} bg-white shadow-[0_8px_50px_rgba(0,0,0,0.08)]`}
            >
              <div className="grid items-center gap-0 lg:grid-cols-2">
                {/* left info */}
                <div className="p-8 md:p-12">
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${programs[activeProgram].color} text-2xl shadow-lg`}
                    >
                      {programs[activeProgram].emoji}
                    </div>
                    <div>
                      <h3
                        className="text-2xl font-black text-slate-900"
                        style={{ fontFamily: "'Baloo 2', sans-serif" }}
                      >
                        {programs[activeProgram].name}
                      </h3>
                      <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${programs[activeProgram].light}`}>
                        {programs[activeProgram].age}
                      </span>
                    </div>
                  </div>

                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <Users className="h-4 w-4" />
                    {programs[activeProgram].seats}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {programs[activeProgram].features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500" />
                        <span className="text-sm text-slate-600">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/pricing"
                      className={`flex items-center gap-2 rounded-full bg-gradient-to-r ${programs[activeProgram].color} px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5`}
                    >
                      View Fees & Apply <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/programs"
                      className="flex items-center gap-2 rounded-full border-2 border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition-all hover:border-violet-300 hover:text-violet-700"
                    >
                      Full Program Details
                    </Link>
                  </div>
                </div>

                {/* right image */}
                <div className="relative min-h-[260px] overflow-hidden bg-slate-100 lg:min-h-[380px]">
                  <Image
                    src={`https://images.unsplash.com/photo-${
                      [
                        "1607453998774-d533f65dac99",
                        "1560785496-3c9d27877182",
                        "1588072432836-e10032774350",
                        "1427504494785-3a9ca7044f45",
                      ][activeProgram]
                    }?w=600&auto=format&fit=crop&q=80`}
                    alt={programs[activeProgram].name}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${programs[activeProgram].color} opacity-20`} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════ DOCUMENTS CHECKLIST ════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              Be Prepared
            </span>
            <h2
              className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              Documents{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Checklist
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              Keep these ready before your admission appointment. All documents
              can be uploaded digitally — no physical copies needed initially.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {documents.map((d, i) => (
              <Reveal key={i} delay={i * 0.06} direction="up">
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4 transition-shadow hover:shadow-md"
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                      d.required
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {d.required ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <FileText className="h-4 w-4" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700">{d.doc}</p>
                    <p className="text-xs text-slate-400">
                      {d.required ? "Required" : "Optional / If applicable"}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* download button */}
          <Reveal delay={0.2} className="mt-10 text-center">
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-violet-200 bg-violet-50 px-7 py-3 text-sm font-bold text-violet-700 transition-all hover:bg-violet-100"
            >
              <Download className="h-4 w-4" />
              Download Admission Brochure (PDF)
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ SCHOLARSHIPS ═══════════════════════════════════ */}
      <section className="bg-gradient-to-br from-slate-50 to-violet-50/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
              Financial Aid
            </span>
            <h2
              className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              Scholarships &{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Benefits
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-slate-500">
              We believe great education shouldn't be out of reach. Explore the
              assistance options we offer.
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-3">
            {scholarships.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} direction="up">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="group overflow-hidden rounded-3xl bg-white shadow-[0_4px_30px_rgba(0,0,0,0.07)] transition-shadow hover:shadow-[0_12px_50px_rgba(0,0,0,0.12)]"
                >
                  {/* gradient top */}
                  <div className={`h-2 bg-gradient-to-r ${s.color}`} />

                  <div className="p-7">
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-2xl shadow-lg`}
                    >
                      {s.icon}
                    </div>
                    <h3
                      className="mb-2 text-xl font-black text-slate-900"
                      style={{ fontFamily: "'Baloo 2', sans-serif" }}
                    >
                      {s.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-slate-500">
                      {s.desc}
                    </p>
                    <div className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${s.color} px-4 py-1.5 text-sm font-bold text-white`}>
                      <Star className="h-3.5 w-3.5 fill-white" />
                      {s.discount}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 text-center">
            <p className="text-slate-500">
              Eligibility criteria apply.{" "}
              <Link href="/contact" className="font-bold text-violet-600 hover:underline">
                Contact admissions
              </Link>{" "}
              to check your eligibility.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-14 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-pink-600">
              Parent Stories
            </span>
            <h2
              className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              Loved by{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Indian Families
              </span>
            </h2>
          </Reveal>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={tIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.38 }}
                className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 p-8 text-white shadow-[0_8px_40px_rgba(124,58,237,0.3)] md:p-12"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5" />

                <div className="relative mb-6 text-5xl font-black text-white/20"
                  style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                  &ldquo;
                </div>

                <p className="relative text-xl leading-relaxed text-white/90 md:text-2xl">
                  {testimonials[tIndex].quote}
                </p>

                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonials[tIndex].avatar}
                      alt={testimonials[tIndex].name}
                      width={52}
                      height={52}
                      className="rounded-2xl border-2 border-white/30 object-cover"
                    />
                    <div>
                      <p className="font-black text-lg text-white"
                        style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                        {testimonials[tIndex].name}
                      </p>
                      <p className="text-sm text-violet-300">📍 {testimonials[tIndex].city}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* nav dots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === tIndex ? "h-2.5 w-8 bg-violet-600" : "h-2.5 w-2.5 bg-slate-200"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ APPLY CTA ═══════════════════════════════════════ */}
      <section id="apply-now" className="bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-4 py-2 text-sm font-bold text-amber-300">
              🎉 Seats Filling Fast — 2025–26
            </span>

            <h2
              className="text-4xl font-black leading-tight text-white md:text-6xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}
            >
              Ready to Give Your Child
              <br />
              the{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Best Start?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
              Join 12,000+ Indian families who trust EduSphere with their
              child&apos;s most important years. Zero application fee, no
              pressure — just the best education.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-bold text-slate-900 shadow-[0_8px_30px_rgba(245,158,11,0.4)] transition-all hover:-translate-y-0.5 hover:bg-amber-300"
              >
                <CalendarCheck className="h-5 w-5" />
                Book Free Campus Tour
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 rounded-full border-2 border-white/20 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/20"
              >
                <Phone className="h-5 w-5" />
                Call: +91 98765 43210
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
              {[
                "✅ Zero Application Fee",
                "🏆 Award-Winning Curriculum",
                "📞 Free Counseling Session",
                "🔒 Transparent Billing",
              ].map((b) => (
                <span key={b} className="text-sm font-medium text-slate-400">
                  {b}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}