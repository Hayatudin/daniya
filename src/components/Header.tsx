"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Mail, Menu, X, ArrowUpRight, Globe } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "How It Works", href: "#process" },
    { name: "Destinations", href: "#destinations" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar for Contact Details */}
      <div className="bg-navy-950 text-navy-200 text-xs py-2 px-4 border-b border-navy-800 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
            <a href="tel:0995406060" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>0995406060</span>
            </a>
            <a href="tel:0912349866" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span>0912349866</span>
            </a>
            <a href="mailto:Daniyaemploymentagency@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Mail className="w-3.5 h-3.5 text-primary" />
              <span className="hidden xs:inline">Daniyaemploymentagency@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-primary animate-spin-slow" />
              <span>Global Recruitment Partners</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass-effect shadow-md py-3 bg-white/80"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo area */}
            <a href="#home" className="flex items-center group">
              <div className="relative w-40 h-12 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/daniya-logo.png"
                  alt="Daniya Employment Agency"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-semibold text-navy-700 hover:text-primary relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full transition-colors font-sans"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://wa.me/251995406060"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold text-white primary-gradient hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 group"
              >
                Apply on WhatsApp
                <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-navy-700 hover:bg-navy-50 hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`md:hidden fixed inset-x-0 bg-white shadow-xl transition-all duration-300 ease-in-out border-b border-navy-100 ${
            mobileMenuOpen
              ? "top-[108px] opacity-100 visible py-6 px-4"
              : "top-[-400px] opacity-0 invisible"
          }`}
        >
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-navy-800 hover:text-primary hover:bg-navy-50 py-2.5 px-4 rounded-xl transition-all font-sans"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-4 border-t border-navy-100 flex flex-col gap-3 px-4">
              <a
                href="https://wa.me/251995406060"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center py-3 rounded-xl text-base font-bold text-white primary-gradient text-center shadow-lg shadow-primary/20"
              >
                Apply on WhatsApp
                <ArrowUpRight className="w-4 h-4 ml-1.5" />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
