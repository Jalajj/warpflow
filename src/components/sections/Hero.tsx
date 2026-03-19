"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Workflow, BarChart, Layers } from "lucide-react";
import Link from "next/link";

const tags = [
  { icon: Workflow, label: "Sales Automation" },
  { icon: BarChart, label: "Marketing Systems" },
  { icon: Layers, label: "Ops Workflows" },
];

const workflowSteps = [
  { icon: Workflow, label: "Trigger", color: "bg-brand-cyan" },
  { icon: Zap, label: "Process", color: "bg-brand-gold" },
  { icon: BarChart, label: "Deliver", color: "bg-brand-success" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen hero-gradient grid-pattern flex items-center overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-cyan rounded-full opacity-30"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.1, 0.3],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={item}
              className="inline-flex items-center px-4 py-2 rounded-full bg-brand-surface border border-brand-border mb-6"
            >
              <Zap className="w-4 h-4 text-brand-cyan mr-2" />
              <span className="text-sm text-brand-muted">AI-Powered Automation</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              We Automate Your{" "}
              <span className="gradient-text">Growth</span>.
            </motion.h1>

            <motion.p
              variants={item}
              className="text-lg sm:text-xl text-brand-muted mb-8 max-w-xl mx-auto lg:mx-0"
            >
              AI-powered workflows that save time, generate leads, and scale
              your business.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <motion.a
                href="https://calendar.app.google/u89NEgQxavTfGkJ28"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-cyan text-brand-navy px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-cyan/90 transition-colors flex items-center justify-center gap-2"
              >
                Book Free Discovery Call
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#results"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-brand-border px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-surface transition-colors flex items-center justify-center"
              >
                See Our Work
              </motion.a>
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {tags.map((tag) => (
                <div
                  key={tag.label}
                  className="flex items-center gap-2 text-sm text-brand-muted"
                >
                  <tag.icon className="w-4 h-4 text-brand-cyan" />
                  {tag.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Workflow Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full h-96">
              {/* Animated workflow cards */}
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                  className={`absolute ${index === 0 ? "top-20 left-10" : index === 1 ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" : "bottom-20 right-10"} glass rounded-xl p-6 w-48 border border-brand-border/50`}
                >
                  <div className={`${step.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{step.label}</h3>
                  <div className="h-1 bg-brand-border/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, delay: 1 + index * 0.5 }}
                      className={`h-full ${step.color}`}
                    />
                  </div>
                </motion.div>
              ))}

              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                  d="M 100 100 Q 200 200 300 250"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                />
                <motion.path
                  d="M 300 250 Q 400 300 500 350"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 1 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00B4D8" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Glow effects */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-cyan rounded-full blur-3xl"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-brand-muted uppercase tracking-widest">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowRight className="w-5 h-5 text-brand-cyan rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  );
}
