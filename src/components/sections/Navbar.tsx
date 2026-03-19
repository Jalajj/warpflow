"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Pricing", href: "#pricing" },
  { name: "Results", href: "#results" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const backgroundOpacity = useTransform(scrollY, [0, 50], [0, 0.9]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <motion.nav
        style={{
          backgroundColor: useTransform(backgroundOpacity, (v) =>
            `rgba(10, 22, 40, ${v})`
          ),
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "border-b border-brand-border backdrop-blur-lg" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <Zap className="w-8 h-8 text-brand-cyan transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-cyan blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              </div>
              <span className="text-xl font-bold text-white">
                Warp<span className="text-brand-cyan">Flow</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-brand-muted hover:text-white transition-colors text-sm font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <motion.a
                href="https://calendar.app.google/u89NEgQxavTfGkJ28"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-cyan text-brand-navy px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-brand-cyan/90 transition-colors"
              >
                Book Free Call
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-brand-navy/95 backdrop-blur-lg md:hidden pt-20"
        >
          <div className="flex flex-col items-center py-8 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="text-xl text-brand-muted hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://calendar.app.google/u89NEgQxavTfGkJ28"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="bg-brand-cyan text-brand-navy px-8 py-3 rounded-lg font-semibold text-lg"
            >
              Book Free Call
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
