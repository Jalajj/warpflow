"use client";

import { motion } from "framer-motion";
import { Workflow, Zap, Database, Cpu, Globe, Code2, Layers, Puzzle } from "lucide-react";

const categories = [
  {
    title: "Automation Platforms",
    tools: [
      { name: "n8n", icon: Workflow, description: "Open-source workflow automation" },
      { name: "Make", icon: Layers, description: "Visual workflow builder" },
      { name: "Zapier", icon: Zap, description: "Enterprise automation" },
    ],
  },
  {
    title: "AI & Language Models",
    tools: [
      { name: "GPT-5.2", icon: Cpu, description: "Advanced reasoning" },
      { name: "Claude Opus 4.5", icon: Zap, description: "Analysis & writing" },
      { name: "Claude Code", icon: Puzzle, description: "CLI AI assistant" },
    ],
  },
  {
    title: "Integrations",
    tools: [
      { name: "CRM", icon: Database, description: "Salesforce, HubSpot, Pipedrive" },
      { name: "Marketing", icon: Globe, description: "Mailchimp, ActiveCampaign" },
      { name: "Custom APIs", icon: Code2, description: "Any REST/GraphQL endpoint" },
    ],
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

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 bg-brand-navy relative overflow-hidden">
      {/* Background grid */}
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
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto">
            Built on proven, scalable technologies.
          </h2>
          <p className="text-brand-muted mt-4 max-w-2xl mx-auto">
            We use the best tools for the job — and everything is fully owned by you.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={item}
            >
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-brand-cyan flex items-center justify-center">
                  {category.title === "Automation Platforms" && <Workflow className="w-4 h-4 text-brand-navy" />}
                  {category.title === "AI & Language Models" && <Cpu className="w-4 h-4 text-brand-navy" />}
                  {category.title === "Integrations" && <Puzzle className="w-4 h-4 text-brand-navy" />}
                </div>
                {category.title}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="glass rounded-xl p-6 border border-brand-border/50 hover:border-brand-cyan/50 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-brand-surface border border-brand-border flex items-center justify-center mb-4 group-hover:border-brand-cyan group-hover:bg-brand-cyan/10 transition-all">
                      <tool.icon className="w-5 h-5 text-brand-cyan group-hover:scale-110 transition-transform" />
                    </div>
                    <h4 className="font-semibold text-white mb-1">{tool.name}</h4>
                    <p className="text-brand-muted text-sm">{tool.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-surface border border-brand-border">
            <Zap className="w-4 h-4 text-brand-gold" />
            <span className="text-sm text-brand-muted">
              Need something custom? We build tailored solutions for your unique requirements.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
