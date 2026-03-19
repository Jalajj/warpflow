"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Cpu, Database, Zap } from "lucide-react";

const services = [
  {
    number: "01",
    icon: Mail,
    title: "Marketing Automation",
    subtitle: "Turn your marketing into a 24/7 machine.",
    items: [
      "SEO content pipeline automation",
      "Email drip & nurture sequences",
      "Social media scheduling & publishing",
      "Lead capture to CRM integration",
      "Monthly performance reporting",
    ],
  },
  {
    number: "02",
    icon: Phone,
    title: "Sales Automation",
    subtitle: "Close more deals with less manual effort.",
    items: [
      "Outbound prospecting & outreach",
      "Follow-up sequence automation",
      "Proposal & contract automation",
      "Pipeline tracking & alerts",
      "Sales reporting dashboards",
    ],
  },
  {
    number: "03",
    icon: Cpu,
    title: "Operations Automation",
    subtitle: "Streamline internal workflows and reporting.",
    items: [
      "Competitor intelligence agents",
      "Client onboarding workflows",
      "Internal reporting & data sync",
      "Document generation & distribution",
      "Cross-platform data integration",
    ],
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

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-surface/50 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-brand-cyan text-sm font-semibold uppercase tracking-widest mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto mb-4">
            Three focused automation categories — you pick what fits.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="glass rounded-2xl p-8 border border-brand-border/50 hover:border-brand-cyan/50 transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Number badge */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-brand-cyan text-brand-navy flex items-center justify-center font-bold text-lg">
                {service.number}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-brand-surface border border-brand-border flex items-center justify-center mb-6 group-hover:border-brand-cyan group-hover:bg-brand-cyan/10 transition-all duration-300">
                <service.icon className="w-7 h-7 text-brand-cyan group-hover:scale-110 transition-transform" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-brand-muted mb-6">{service.subtitle}</p>

              {/* Items */}
              <ul className="space-y-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                    <Zap className="w-4 h-4 text-brand-cyan flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-navy border border-brand-border">
            <Database className="w-4 h-4 text-brand-success" />
            <span className="text-sm text-brand-muted">
              All workflows built on <strong className="text-white">n8n</strong>, <strong className="text-white">Make</strong>, or custom solutions — fully owned by you. No black-box tools. No lock-in.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
