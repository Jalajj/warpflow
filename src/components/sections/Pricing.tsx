"use client";

import { motion } from "framer-motion";
import { Check, Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "STARTER",
    description: "For solopreneurs & small teams",
    priceSetup: "₹40,000",
    priceMonthly: "₹12,000",
    features: [
      "3 custom automation workflows",
      "Full workflow documentation",
      "Email support",
      "Monthly performance report",
      "3 AI consultation sessions/month",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "GROWTH",
    description: "Built for growing companies scaling their pipeline",
    priceSetup: "₹85,000",
    priceMonthly: "₹25,000",
    features: [
      "10 custom automation workflows",
      "Full workflow documentation",
      "Priority email + chat support",
      "Weekly performance reports",
      "Unlimited AI consultation sessions",
      "Advanced integrations",
      "Custom dashboard setup",
      "Quarterly strategy review",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "ENTERPRISE",
    description: "For organizations with complex automation needs",
    priceSetup: "Custom",
    priceMonthly: "Custom",
    features: [
      "Unlimited automation workflows",
      "Full workflow documentation",
      "Dedicated account manager",
      "Real-time performance dashboards",
      "Unlimited AI consultation sessions",
      "Custom AI agent development",
      "White-label solutions",
      "SLA guarantees",
      "On-site training",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Pricing() {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  return (
    <section id="pricing" className="py-24 bg-brand-surface/30 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
            Packages & Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto mb-4">
            Transparent, value-based pricing — no surprises.
          </h2>
          <p className="text-brand-muted">Choose the plan that fits your growth stage.</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={item}
              onMouseEnter={() => setHoveredPlan(plan.name)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`glass rounded-2xl p-8 border ${
                plan.popular
                  ? "border-brand-cyan shadow-[0_0_40px_rgba(0,180,216,0.15)] scale-105"
                  : "border-brand-border/50 hover:border-brand-cyan/50"
              } transition-all duration-300 relative`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: index * 0.15 + 0.2 }}
                    className="bg-brand-cyan text-brand-navy px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1"
                  >
                    <Star className="w-3 h-3 fill-current" />
                    MOST POPULAR
                  </motion.div>
                </div>
              )}

              {/* Plan name */}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-brand-muted text-sm mb-6">{plan.description}</p>

              {/* Pricing */}
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">
                    {plan.priceSetup}
                  </span>
                  <span className="text-brand-muted text-sm">one-time setup +</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-brand-cyan">
                    {plan.priceMonthly}
                  </span>
                  <span className="text-brand-muted text-sm">/mo retainer</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-white/80">
                    <Check className="w-5 h-5 text-brand-success flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <motion.a
                href="https://calendar.app.google/u89NEgQxavTfGkJ28"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 rounded-lg font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.popular
                    ? "bg-brand-cyan text-brand-navy hover:bg-brand-cyan/90"
                    : "border border-brand-border hover:border-brand-cyan hover:bg-brand-surface text-white"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8 text-brand-muted text-sm"
        >
          All plans include workflow ownership, documentation, and 30-day support guarantee.
        </motion.p>
      </div>
    </section>
  );
}
