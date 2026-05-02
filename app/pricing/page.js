import Link from "next/link";
import { Check, X, ArrowRight, Star, Shield, Phone } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import SectionLabel from "@/components/SectionLabel";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Admissions & Fees",
  description:
    "Transparent fee structures for EduSphere programs. From Playgroup to Primary School — invest in your child's best future starting at ₹2,999/month.",
};

const plans = [
  {
    id: "playgroup",
    name: "Playgroup",
    age: "Age 2–3 Years",
    price: 2999,
    annualFee: 8000,
    registrationFee: 1500,
    popular: false,
    color: "border-violet-200",
    accentColor: "bg-brand-purple-bg text-brand-purple",
    buttonClass: "btn-outline",
    features: [
      { label: "3 hours daily program", included: true },
      { label: "Sensory & play-based learning", included: true },
      { label: "Weekly parent updates", included: true },
      { label: "Art & music sessions", included: true },
      { label: "Mid-morning snack", included: true },
      { label: "After school care", included: false },
      { label: "Transport facility", included: false },
      { label: "Digital learning app", included: false },
    ],
  },
  {
    id: "pre-k",
    name: "Pre-Kindergarten",
    age: "Age 3–4 Years",
    price: 4499,
    annualFee: 10000,
    registrationFee: 2000,
    popular: true,
    color: "border-brand-purple",
    accentColor: "bg-brand-purple text-white",
    buttonClass: "btn-primary",
    features: [
      { label: "4 hours daily program", included: true },
      { label: "Structured curriculum", included: true },
      { label: "Daily parent app updates", included: true },
      { label: "Art, music & dance", included: true },
      { label: "Mid-morning snack + lunch", included: true },
      { label: "After school care (opt-in)", included: true },
      { label: "Transport facility (opt-in)", included: false },
      { label: "Digital learning app", included: true },
    ],
  },
  {
    id: "kindergarten",
    name: "Kindergarten",
    age: "Age 4–5 Years",
    price: 5999,
    annualFee: 12000,
    registrationFee: 2500,
    popular: false,
    color: "border-amber-200",
    accentColor: "bg-amber-50 text-amber-700",
    buttonClass: "btn-outline",
    features: [
      { label: "5 hours daily program", included: true },
      { label: "CBSE-aligned curriculum", included: true },
      { label: "Daily parent app updates", included: true },
      { label: "STEM & robotics intro", included: true },
      { label: "Full meals included", included: true },
      { label: "After school care (opt-in)", included: true },
      { label: "Transport facility (opt-in)", included: true },
      { label: "Digital learning app", included: true },
    ],
  }
];

const faqs = [
  {
    q: "Are there any scholarships or financial aid programs?",
    a: "Yes! EduSphere offers merit-based scholarships for academically outstanding students and need-based assistance for families. Contact our admissions office to learn more.",
  },
  {
    q: "What is the admission process?",
    a: "Schedule a campus tour → Submit application form → Interaction session with our counselors → Admission confirmation. The entire process takes 5–7 working days.",
  },
  {
    q: "Is there a sibling discount?",
    a: "Absolutely. Families enrolling a second child receive 10% off monthly fees, and a third child receives 15% off. Discounts apply to the lower fee program.",
  },
  {
    q: "Are EMI options available for the annual fee?",
    a: "Yes, we offer 3–6 month EMI plans for annual and admission fees with no additional interest. Available via HDFC, SBI, and ICICI partner banks.",
  },
  {
    q: "What is the refund policy?",
    a: "Monthly fees are refundable on a pro-rata basis if withdrawal is intimated 30 days in advance. Registration fees are non-refundable. Annual fees are 50% refundable before Term 1 ends.",
  },
  {
    q: "Can I visit the school before enrolling?",
    a: "Absolutely, and we strongly encourage it! Book a free campus tour through our contact page. Tours are available Monday–Saturday between 9 AM and 1 PM.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,_#f5f3ff_0%,_#fdf4ff_40%,_#fafffe_100%)] py-22 md:py-26 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="container-main text-center">
          <AnimateOnScroll>
            <SectionLabel label="Admissions & Fees" color="yellow" />
            <h1 className="font-baloo text-5xl md:text-7xl font-extrabold text-gray-900 mt-4 mb-6 leading-tight">
              Transparent{" "}
              <span className="gradient-text">Fee Structure</span>
            </h1>
            <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto">
              No hidden charges. No surprises. Just a clear commitment to
              giving your child the education they deserve. Admissions open for 2025–26.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <AnimateOnScroll key={plan.id} delay={i * 0.1} direction="up">
                <div
                  className={`relative rounded-3xl border-2 ${plan.color} ${
                    plan.popular ? "shadow-purple scale-[1.02] bg-white" : "bg-white shadow-card"
                  } overflow-hidden transition-all duration-300 hover:shadow-card-hover flex flex-col h-full`}
                >
                  {plan.popular && (
                    <div className="bg-brand-purple text-white text-sm font-bold text-center py-4 tracking-wider uppercase">
                      ⭐ Most Popular
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col">
                    {/* Header */}
                    <div className="mb-6">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${plan.accentColor}`}>
                        {plan.age}
                      </span>
                      <h2 className="font-baloo font-extrabold text-2xl text-gray-900 mt-3">
                        {plan.name}
                      </h2>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-end gap-1">
                        <span className="text-gray-500 text-lg font-semibold">₹</span>
                        <span className="font-baloo font-extrabold text-5xl text-gray-900 leading-none">
                          {plan.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-gray-400 text-sm mb-1">/month</span>
                      </div>
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-gray-400">
                          + ₹{plan.annualFee.toLocaleString("en-IN")} annual fee
                        </p>
                        <p className="text-xs text-gray-400">
                          + ₹{plan.registrationFee.toLocaleString("en-IN")} one-time registration
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2.5 mb-8 flex-1">
                      {plan.features.map((f) => (
                        <li key={f.label} className="flex items-start gap-2.5">
                          {f.included ? (
                            <Check className="w-4 h-4 text-brand-green flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm ${
                              f.included ? "text-gray-600" : "text-gray-400"
                            }`}
                          >
                            {f.label}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Link
                      href="/contact"
                      className={`${plan.buttonClass} justify-center w-full`}
                    >
                      Apply Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Disclaimer */}
          <AnimateOnScroll>
            <div className="mt-10 text-center">
              <p className="text-gray-400 text-sm">
                * Fees are per child per month. Annual fee is billed once per academic year
                (April). Transport and after-school care charges are separate. GST as applicable.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-6">
                {[
                  { icon: Shield, text: "Transparent Billing" },
                  { icon: Star, text: "No Hidden Charges" },
                  { icon: Phone, text: "Fee Counseling Available" },
                ].map(({ icon: Icon, text }) => (
                  <span
                    key={text}
                    className="flex items-center gap-2 text-sm font-medium text-gray-500"
                  >
                    <Icon className="w-4 h-4 text-brand-purple" />
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-gray-100">
        <div className="container-main">
          <div className="text-center mb-12">
            <AnimateOnScroll>
              <SectionLabel label="FAQ" color="purple" />
              <h2 className="font-baloo text-5xl font-extrabold text-gray-900 mt-4">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="max-w-3xl mx-auto grid gap-5">
            {faqs.map((faq, i) => (
              <AnimateOnScroll key={i} delay={i * 0.06} direction="up">
                <div className="card-base p-6 hover:shadow-card-hover transition-all duration-300">
                  <h3 className="font-baloo font-bold text-lg text-gray-200 mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll>
            <div className="mt-10 text-center">
              <p className="text-gray-500 mb-4">
                Still have questions? Our admissions team is happy to help.
              </p>
              <Link href="/contact" className="btn-primary inline-flex">
                Talk to Admissions <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CTASection />
    </>
  );
}