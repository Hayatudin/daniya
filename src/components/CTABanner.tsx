"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-16 bg-navy-950 relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-radial from-primary/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-radial from-navy-500/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="flex flex-col lg:flex-row justify-between items-center gap-8 p-8 sm:p-12 rounded-[2.5rem] dark-glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center lg:text-left space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Ready to Start Your International Career?
            </h2>
            <p className="text-sm text-navy-300 font-sans max-w-lg">
              Join thousands of successful professionals who secured rewarding careers abroad. Get a free consultation today — no hidden fees, no middlemen.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-sm font-extrabold text-white primary-gradient shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all duration-300 group"
            >
              Contact Us Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/251995406060"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-sm font-extrabold text-white border-2 border-navy-600 hover:border-primary hover:text-primary transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
