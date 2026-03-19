"use client";

import { motion } from "framer-motion";
import { Clock, TrendingDown, EyeOff, GitBranch, ArrowRight } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Time Wasted",
    description: "Hours lost on manual follow-ups, copy-pasting data, and repetitive reporting — every single week.",
  },
  {
    icon: TrendingDown,
    title: "Leads Slipping",
    description: "Prospects fall through the cracks with no automated nurture sequence or CRM workflow in place.",
  },
  {
    icon: EyeOff,
    title: "No Visibility",
    description: "Without automated reporting, you're making decisions in the dark — no clear view of what's working.",
  },
  {
    icon: GitBranch,
    title: "No Consistency",
    description: "Manual processes lead to inconsistent customer experiences and missed revenue opportunities.",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Problem() {
  return (
    <section id="problem" className="py-24 bg-brand-navy relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
            The Problem We Solve
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto">
            Your team is smart. But they're wasting hours on work that should
            run itself.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={item}
              className="group glass rounded-xl p-8 hover:bg-brand-surface/60 transition-all duration-300 border border-brand-border/50"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center group-hover:border-brand-cyan/50 transition-colors">
                  <problem.icon className="w-6 h-6 text-brand-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-brand-cyan transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-brand-muted">{problem.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Callout bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-xl bg-gradient-to-r from-brand-surface to-brand-navy border border-brand-border p-8 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-lg text-white">
            The solution isn't more people. It's smarter systems.
            <span className="text-brand-cyan font-semibold"> That's where WarpFlow comes in.</span>
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-cyan text-brand-navy px-6 py-3 rounded-lg font-semibold hover:bg-brand-cyan/90 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
