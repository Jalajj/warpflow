"use client";

import { motion } from "framer-motion";
import { Zap, Mail, MapPin, Linkedin, Twitter, ArrowRight } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  services: [
    { name: "Marketing Automation", href: "#services" },
    { name: "Sales Automation", href: "#services" },
    { name: "Operations Automation", href: "#services" },
    { name: "Custom AI Agents", href: "#contact" },
  ],
  company: [
    { name: "About", href: "#why-warpflow" },
    { name: "Case Studies", href: "#results" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Blog", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Support", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-surface pt-24 pb-12 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      {/* Top CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to automate your growth?
          </h2>
          <p className="text-brand-muted text-lg mb-8 max-w-2xl mx-auto">
            Book a free 45-minute discovery call. We'll audit your current systems
            and show you exactly where automation can save you time and money.
          </p>
          <motion.a
            href="https://calendar.app.google/u89NEgQxavTfGkJ28"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-brand-cyan text-brand-navy px-10 py-5 rounded-lg font-semibold text-lg hover:bg-brand-cyan/90 transition-colors shadow-lg shadow-brand-cyan/25"
          >
            Book Free Discovery Call
            <ArrowRight className="w-6 h-6" />
          </motion.a>
          <p className="mt-4 text-brand-muted text-sm">No commitment · Free consultation</p>
        </motion.div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <Zap className="w-8 h-8 text-brand-cyan" />
                <div className="absolute inset-0 bg-brand-cyan blur-xl opacity-50" />
              </div>
              <span className="text-xl font-bold text-white">
                Warp<span className="text-brand-cyan">Flow</span>
              </span>
            </Link>
            <p className="text-brand-muted mb-6 max-w-sm">
              AI-powered workflows that save time, generate leads, and scale
              your business. Fully owned by you. No lock-in.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-brand-navy border border-brand-border flex items-center justify-center hover:border-brand-cyan transition-colors"
              >
                <Linkedin className="w-5 h-5 text-brand-muted hover:text-brand-cyan" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-brand-navy border border-brand-border flex items-center justify-center hover:border-brand-cyan transition-colors"
              >
                <Twitter className="w-5 h-5 text-brand-muted hover:text-brand-cyan" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-brand-muted hover:text-brand-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-brand-muted hover:text-brand-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-brand-muted text-sm">
                <Mail className="w-4 h-4 text-brand-cyan mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:jalaj@warpflow.tech"
                  className="hover:text-brand-cyan transition-colors"
                >
                  jalaj@warpflow.tech
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-muted text-sm">
                <MapPin className="w-4 h-4 text-brand-cyan mt-0.5 flex-shrink-0" />
                <span>Bhilai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-muted text-sm">
            © 2026 WarpFlow. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-brand-muted hover:text-brand-cyan transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-brand-muted hover:text-brand-cyan transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
