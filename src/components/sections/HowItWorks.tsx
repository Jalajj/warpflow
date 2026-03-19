"use client";

import { motion } from "framer-motion";
import { Phone, FileText, Wrench, Rocket, RefreshCw, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Discovery Call",
    description: "We audit your tools, processes, and bottlenecks.",
    note: "45-min free session.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Automation Roadmap",
    description: "We identify 5 high-impact workflows tailored to your business.",
    note: "You approve before we build.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Build & Integrate",
    description: "We build, test, and connect your workflows.",
    note: "Within 2–3 weeks with full documentation.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Go Live & Handoff",
    description: "Workflows go live. We train your team.",
    note: "Ensure everything runs smoothly.",
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Monthly Retainer",
    description: "Ongoing support, monitoring, and optimization.",
    note: "As your business evolves.",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-brand-navy relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-surface/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto">
            From discovery to live workflows in 3–4 weeks.
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Dashed connector line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px border-t-2 border-dashed border-brand-border/30 -translate-y-1/2" />

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                variants={item}
                className="relative text-center"
              >
                {/* Step number badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-cyan text-brand-navy font-bold text-xl mb-4 relative z-10"
                >
                  {step.number.slice(-2)}
                </motion.div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-brand-cyan" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-brand-muted text-sm mb-2">
                  {step.description}
                </p>
                <p className="text-brand-cyan text-xs font-medium">
                  {step.note}
                </p>

                {/* Connector arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4">
                    <ArrowRight className="w-5 h-5 text-brand-border" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="https://calendar.app.google/u89NEgQxavTfGkJ28"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-brand-cyan text-brand-navy px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-cyan/90 transition-colors"
          >
            Free 45-minute Discovery Call
            <span className="text-brand-muted text-sm font-normal">· No commitment</span>
          </motion.a>
          <p className="mt-4 text-brand-muted text-sm">Book at warpflow.com</p>
        </motion.div>
      </div>
    </section>
  );
}
