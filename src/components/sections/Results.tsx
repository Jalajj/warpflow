"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, DollarSign, Users, Quote } from "lucide-react";

const metrics = [
  {
    value: "40+",
    label: "Hours saved per week",
    icon: Clock,
    color: "text-brand-cyan",
  },
  {
    value: "3.5x",
    label: "Lead conversion rate",
    icon: TrendingUp,
    color: "text-brand-success",
  },
  {
    value: "60%",
    label: "Cost reduction",
    icon: DollarSign,
    color: "text-brand-gold",
  },
  {
    value: "24/7",
    label: "Automated operations",
    icon: Users,
    color: "text-brand-cyan",
  },
];

const testimonials = [
  {
    quote: "WarpFlow transformed how we handle lead follow-ups. What used to take our sales team hours now happens automatically while we sleep.",
    author: "Rahul Sharma",
    role: "Founder, TechScale",
    result: "40% increase in qualified leads",
  },
  {
    quote: "The automated reporting dashboard gives us visibility we never had before. We make data-driven decisions every week now.",
    author: "Priya Patel",
    role: "CEO, GrowthLabs",
    result: "60% reduction in manual work",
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

export default function Results() {
  return (
    <section id="results" className="py-24 bg-brand-navy relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
            Results & Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto">
            Real results from businesses like yours.
          </h2>
        </motion.div>

        {/* Metrics */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={item}
              className="glass rounded-xl p-6 text-center border border-brand-border/50"
            >
              <metric.icon className={`w-8 h-8 ${metric.color} mx-auto mb-3`} />
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {metric.value}
              </div>
              <div className="text-brand-muted text-sm">{metric.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass rounded-2xl p-8 border border-brand-border/50 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-border" />
              <p className="text-white text-lg mb-6 leading-relaxed">
                {testimonial.quote}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-brand-muted text-sm">{testimonial.role}</div>
                </div>
                <div className="bg-brand-success/10 border border-brand-success/30 px-4 py-2 rounded-lg">
                  <div className="text-brand-success text-sm font-medium">
                    {testimonial.result}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-brand-cyan hover:underline font-medium"
          >
            See more case studies
            <motion.span
              whileHover={{ x: 4 }}
              className="inline-block"
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
