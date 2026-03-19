"use client";

import { motion } from "framer-motion";
import { CheckCircle, Shield, Zap, Headphones, FileText, Users } from "lucide-react";

const reasons = [
  {
    icon: CheckCircle,
    title: "Full Ownership",
    description: "You own every workflow, integration, and AI agent we build. No vendor lock-in, ever.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Built with security-first architecture. Data encryption, access controls, and compliance-ready.",
  },
  {
    icon: Zap,
    title: "Fast Implementation",
    description: "From discovery to live workflows in 3–4 weeks. Not months or quarters.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support",
    description: "Monthly retainers mean we're always optimizing, improving, and scaling with you.",
  },
  {
    icon: FileText,
    title: "Full Documentation",
    description: "Every workflow documented with diagrams, setup guides, and video walkthroughs.",
  },
  {
    icon: Users,
    title: "Team Training",
    description: "We don't just hand off — we train your team to manage and extend the systems.",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function WhyWarpFlow() {
  return (
    <section id="why-warpflow" className="py-24 bg-brand-surface/50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
              Why WarpFlow
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Not freelancers. Not agencies. A strategic automation partner.
            </h2>
            <p className="text-brand-muted text-lg mb-8">
              We don't just build workflows — we become your automation department.
              From strategy to execution to ongoing optimization, we're invested in
              your success.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white">
                <div className="w-6 h-6 rounded-full bg-brand-success flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span>Built by engineers who understand business</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="w-6 h-6 rounded-full bg-brand-success flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span>Transparent pricing, no hidden fees</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="w-6 h-6 rounded-full bg-brand-success flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <span>You control everything we build</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Features grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {reasons.map((reason) => (
              <motion.div
                key={reason.title}
                variants={item}
                className="glass rounded-xl p-6 border border-brand-border/50 hover:border-brand-cyan/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-brand-cyan" />
                </div>
                <h3 className="font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-brand-muted text-sm">{reason.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
