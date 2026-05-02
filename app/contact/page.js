"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { FacebookIcon, LinkedinIcon, YoutubeIcon } from "@/components/Footer";

/* ─── tiny scroll-reveal hook ─── */
function useReveal(delay = 0) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return {
    ref,
    initial: { opacity: 0, y: 36 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}

/* ─── data ─── */
const offices = [
  {
    city: "Bangalore (HQ)",
    address: "123 Education Street, Koramangala, Bengaluru – 560034",
    phone: "+91 98765 43210",
    email: "bangalore@edusphere.com",
    hours: "Mon – Sat: 8 AM – 6 PM",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.6236!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU2JzA2LjciTiA3N8KwMzcnMjUuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
    color: "from-violet-500 to-purple-700",
    emoji: "🏫",
  },
  {
    city: "Mumbai",
    address: "45 Learners Lane, Bandra West, Mumbai – 400050",
    phone: "+91 98765 43211",
    email: "mumbai@edusphere.com",
    hours: "Mon – Sat: 8 AM – 6 PM",
    color: "from-amber-400 to-orange-500",
    emoji: "🌆",
  },
  {
    city: "Delhi NCR",
    address: "67 Knowledge Park, Sector 18, Noida – 201301",
    phone: "+91 98765 43212",
    email: "delhi@edusphere.com",
    hours: "Mon – Sat: 8 AM – 6 PM",
    color: "from-emerald-400 to-teal-600",
    emoji: "🏛️",
  },
];

const reasons = [
  { icon: "⚡", label: "Reply within 2 hours" },
  { icon: "🎓", label: "Expert counselors" },
  { icon: "🇮🇳", label: "Serving 20+ cities" },
  { icon: "❤️", label: "12K+ happy families" },
];

const faqs = [
  {
    q: "When do admissions open for 2025–26?",
    a: "Admissions for academic year 2025–26 are currently open. We recommend applying early as seats fill quickly, especially for Pre-K and Kindergarten batches.",
  },
  {
    q: "Can I schedule a campus visit?",
    a: "Absolutely! Use the contact form or call us to book a free guided campus tour. Tours run Mon–Sat between 9 AM and 1 PM at all our campuses.",
  },
  {
    q: "Is there a virtual tour option?",
    a: "Yes — fill the form and select 'Virtual Tour' as your enquiry type. Our team will schedule a live video walkthrough within 24 hours.",
  },
  {
    q: "Do you have transport from my area?",
    a: "Our GPS-tracked buses cover most localities within a 15 km radius of each campus. Share your pincode in the form and we'll confirm coverage.",
  },
];



/* ─── main component ─── */
export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    enquiry: "Admission Enquiry",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [openFaq, setOpenFaq] = useState(null);
  const [activeOffice, setActiveOffice] = useState(0);

  const heroReveal = useReveal(0);
  const formReveal = useReveal(0.1);
  const officesReveal = useReveal(0.15);
  const faqReveal = useReveal(0);

  const handleChange = (
    e
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
  };

  return (
    <>
      {/* ═══ HERO ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-violet-50/40 to-white py-20 md:py-28">
        {/* decorative blobs */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-violet-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-[320px] w-[320px] rounded-full bg-amber-200/30 blur-3xl" />

        {/* floating dots */}
        {[
          { top: "20%", left: "8%", size: 14, color: "bg-violet-400", delay: 0 },
          { top: "65%", left: "4%", size: 10, color: "bg-amber-400", delay: 1.2 },
          { top: "30%", right: "6%", size: 12, color: "bg-emerald-400", delay: 0.7 },
          { top: "75%", right: "10%", size: 8, color: "bg-pink-400", delay: 1.8 },
        ].map((dot, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: dot.delay }}
            className={`absolute rounded-full ${dot.color}/50`}
            style={{
              width: dot.size,
              height: dot.size,
              top: dot.top,
              left: (dot).left,
              right: (dot).right,
            }}
          />
        ))}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...heroReveal} ref={heroReveal.ref} className="text-center">
            {/* pill */}
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-bold text-violet-700 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500" />
              We'd love to hear from you
            </span>

            <h1 className="font-black mx-auto max-w-3xl text-5xl leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}>
              Get in{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Touch
              </span>{" "}
              With Us
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-100">
              Whether it's an admission enquiry, campus tour, or just a quick
              question — our team responds within 2 hours on working days.
            </p>

            {/* trust pills */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {reasons.map((r) => (
                <span
                  key={r.label}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-100"
                >
                  <span>{r.icon}</span>
                  {r.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ FORM + SIDEBAR ═══════════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-5">

            {/* ── Left sidebar info ───────────────────────── */}
            <motion.div {...officesReveal} ref={officesReveal.ref} className="lg:col-span-2 space-y-8">

              {/* heading */}
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-violet-700">
                  Contact Details
                </span>
                <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900"
                  style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                  We're Just a
                  <br />
                  <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                    Message Away
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  Our admissions counselors are available on call, WhatsApp, and
                  email — choose what's convenient for you.
                </p>
              </div>

              {/* quick contact cards */}
              {[
                {
                  icon: Phone,
                  label: "Call / WhatsApp",
                  value: "+91 98765 43210",
                  sub: "Mon–Sat · 9 AM – 6 PM",
                  href: "tel:+919876543210",
                  color: "bg-violet-50 text-violet-600",
                },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "admissions@edusphere.com",
                  sub: "Reply within 2 working hours",
                  href: "mailto:admissions@edusphere.com",
                  color: "bg-amber-50 text-amber-600",
                },
                {
                  icon: Clock,
                  label: "Office Hours",
                  value: "Mon – Saturday",
                  sub: "8:00 AM to 6:00 PM",
                  href: "#",
                  color: "bg-emerald-50 text-emerald-600",
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition-shadow duration-300 hover:shadow-md"
                >
                  <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{item.label}</p>
                    <p className="mt-0.5 font-bold text-slate-800">{item.value}</p>
                    <p className="text-xs text-slate-400">{item.sub}</p>
                  </div>
                </motion.a>
              ))}

              {/* social links */}
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: LinkedinIcon, color: "hover:bg-pink-500", href: "#" },
                    { icon: FacebookIcon, color: "hover:bg-blue-600", href: "#" },
                    { icon: YoutubeIcon, color: "hover:bg-red-500", href: "#" },
                    { icon: MessageCircle, color: "hover:bg-green-500", href: "#" },
                  ].map(({ icon: Icon, color, href }, i) => (
                    <motion.a
                      key={i}
                      href={href}
                      whileHover={{ scale: 1.12, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors duration-300 ${color} hover:text-white`}
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── Contact Form ─────────────────────────── */}
            <motion.div {...formReveal} ref={formReveal.ref} className="lg:col-span-3">
              <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_8px_60px_rgba(124,58,237,0.10)]">
                {/* top gradient bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-purple-500 to-amber-400" />

                <div className="p-8 md:p-10">
                  <AnimatePresence mode="wait">
                    {status === "success" ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-16 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50"
                        >
                          <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                        </motion.div>
                        <h3 className="text-2xl font-black text-slate-900"
                          style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                          Message Received! 🎉
                        </h3>
                        <p className="mt-3 max-w-sm text-slate-500">
                          Thank you for reaching out! Our admissions counselor
                          will call you within 2 working hours.
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => { setStatus("idle"); setForm({ name: "", email: "", phone: "", city: "", enquiry: "Admission Enquiry", message: "" }); }}
                          className="mt-8 flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-[0_6px_24px_rgba(124,58,237,0.35)] transition-all hover:bg-violet-700"
                        >
                          Send Another Message <ArrowRight className="h-4 w-4" />
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        <div>
                          <h3 className="text-2xl font-black text-slate-900"
                            style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                            Send Us a Message
                          </h3>
                          <p className="mt-1 text-sm text-slate-500">
                            Fill in the form and we'll get back to you within 2 hours.
                          </p>
                        </div>

                        {/* Row 1 */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                              Parent / Guardian Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={form.name}
                              onChange={handleChange}
                              required
                              placeholder="e.g. Priya Sharma"
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={form.phone}
                              onChange={handleChange}
                              required
                              placeholder="+91 98765 43210"
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20"
                            />
                          </div>
                        </div>

                        {/* Row 2 */}
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                              Email Address
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={form.email}
                              onChange={handleChange}
                              placeholder="priya@email.com"
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                              Nearest City *
                            </label>
                            <div className="relative">
                              <select
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                required
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20"
                              >
                                <option value="">Select your city</option>
                                {["Bangalore", "Mumbai", "Delhi NCR", "Pune", "Hyderabad", "Chennai", "Kolkata", "Other"].map(
                                  (c) => <option key={c}>{c}</option>
                                )}
                              </select>
                              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            </div>
                          </div>
                        </div>

                        {/* Enquiry type */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                            Enquiry Type
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {["Admission Enquiry", "Campus Tour", "Virtual Tour", "Fee Structure", "Scholarship", "Other"].map(
                              (opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setForm((f) => ({ ...f, enquiry: opt }))}
                                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                                    form.enquiry === opt
                                      ? "border-violet-600 bg-violet-600 text-white shadow-[0_4px_16px_rgba(124,58,237,0.3)]"
                                      : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-600"
                                  }`}
                                >
                                  {opt}
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                            Your Message
                          </label>
                          <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Tell us about your child's age, which program you're interested in, or any specific questions..."
                            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-400/20"
                          />
                        </div>

                        {/* Submit */}
                        <motion.button
                          type="submit"
                          disabled={status === "loading"}
                          whileHover={{ scale: 1.02, y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 py-4 text-sm font-bold text-white shadow-[0_8px_30px_rgba(124,58,237,0.35)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(124,58,237,0.45)] disabled:opacity-80"
                        >
                          {status === "loading" ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending your message…
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Send Message
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </motion.button>

                        <p className="text-center text-xs text-slate-400">
                          🔒 Your data is safe with us. We never spam.
                        </p>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ OFFICES ══════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-slate-50 to-violet-50/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* heading */}
          <motion.div
            ref={officesReveal.ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-violet-700 shadow-sm ring-1 ring-violet-100">
              Our Campuses
            </span>
            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}>
              Find Us{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Across India
              </span>
            </h2>
          </motion.div>

          {/* city tabs */}
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {offices.map((o, i) => (
              <motion.button
                key={o.city}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveOffice(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  activeOffice === i
                    ? "bg-violet-600 text-white shadow-[0_6px_20px_rgba(124,58,237,0.35)]"
                    : "bg-white text-slate-600 shadow-sm ring-1 ring-slate-100 hover:ring-violet-200"
                }`}
              >
                {o.emoji} {o.city}
              </motion.button>
            ))}
          </div>

          {/* active office card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOffice}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden rounded-3xl bg-white shadow-[0_8px_60px_rgba(0,0,0,0.08)]"
            >
              <div className="grid lg:grid-cols-2">
                {/* Info side */}
                <div className="p-8 md:p-10">
                  <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${offices[activeOffice].color} text-2xl shadow-lg`}>
                    {offices[activeOffice].emoji}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900"
                    style={{ fontFamily: "'Baloo 2', sans-serif" }}>
                    EduSphere {offices[activeOffice].city}
                  </h3>

                  <div className="mt-6 space-y-4">
                    {[
                      { icon: MapPin, label: "Address", value: offices[activeOffice].address },
                      { icon: Phone, label: "Phone", value: offices[activeOffice].phone },
                      { icon: Mail, label: "Email", value: offices[activeOffice].email },
                      { icon: Clock, label: "Hours", value: offices[activeOffice].hours },
                    ].map((row) => (
                      <div key={row.label} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-violet-50">
                          <row.icon className="h-4 w-4 text-violet-600" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{row.label}</p>
                          <p className="mt-0.5 text-sm font-semibold text-slate-700">{row.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <motion.a
                      href={`tel:${offices[activeOffice].phone.replace(/\s/g, "")}`}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.3)]"
                    >
                      <Phone className="h-4 w-4" /> Call Now
                    </motion.a>
                    <motion.a
                      href={`mailto:${offices[activeOffice].email}`}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 rounded-full border-2 border-violet-200 px-5 py-2.5 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-50"
                    >
                      <Mail className="h-4 w-4" /> Email Us
                    </motion.a>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="relative min-h-[300px] overflow-hidden bg-gradient-to-br from-violet-100 to-purple-50 lg:min-h-0">
                  <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-4">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 shadow-lg"
                    >
                      <MapPin className="h-8 w-8 text-violet-600" />
                    </motion.div>
                    <div className="text-center">
                      <p className="font-bold text-slate-700">
                        📍 {offices[activeOffice].city}
                      </p>
                      <p className="mt-1 max-w-[200px] text-xs text-slate-400">
                        {offices[activeOffice].address}
                      </p>
                    </div>
                    <motion.a
                      href={`https://maps.google.com/?q=${encodeURIComponent(offices[activeOffice].address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.04 }}
                      className="mt-2 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-600 shadow-md ring-1 ring-violet-100"
                    >
                      Open in Google Maps <ArrowRight className="h-3 w-3" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══ FAQ ══════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={faqReveal.ref}
            {...faqReveal}
            className="mb-12 text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
              Quick Answers
            </span>
            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl"
              style={{ fontFamily: "'Baloo 2', sans-serif" }}>
              Got{" "}
              <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Questions?
              </span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="group w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60 text-left transition-all duration-300 hover:border-violet-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-4 px-6 py-5">
                    <span className="font-bold text-slate-800 group-hover:text-violet-700 transition-colors">
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-slate-100 px-6 py-5 text-sm leading-relaxed text-slate-500">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>

          {/* bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 p-8 text-center text-white shadow-[0_8px_40px_rgba(124,58,237,0.3)]"
          >
            <p className="text-lg font-bold">Still have questions?</p>
            <p className="mt-1 text-sm text-violet-200">
              Our counselors are online right now — ping us on WhatsApp!
            </p>
            <motion.a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-violet-700 shadow-lg"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}