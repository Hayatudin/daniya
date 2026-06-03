"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 80, damping: 20, delay: 0.4 },
    },
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-8 pb-16 lg:pt-12 lg:pb-24 overflow-hidden bg-gradient-to-br from-white via-navy-50/20 to-orange-50/10">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] rounded-full bg-radial from-primary/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] rounded-full bg-radial from-navy-200/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Small Badge */}
            <motion.div variants={itemVariants} className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4 text-primary animate-pulse" />
              <span>Ministry of Labor Licensed Agency</span>
            </motion.div>

            {/* Core Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-950 font-outfit leading-tight max-w-xl lg:max-w-2xl mx-auto lg:mx-0"
            >
              We Create <span className="text-gradient-orange">Solutions</span> for Your Global Careers.
            </motion.h1>

            {/* Supportive text */}
            <motion.p 
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-navy-600 font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Daniya Foreign Employment Agency is your trusted pathway to secure, professional, and rewarding international employment. We bridge the gap between global demand and outstanding talent.
            </motion.p>

            {/* CTA Group */}
            <motion.div 
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center w-full max-w-md mx-auto lg:mx-0"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold text-white primary-gradient shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 group"
              >
                Get Started Today
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://wa.me/251995406060"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-bold text-navy-800 bg-white border border-navy-200 shadow-xs hover:bg-navy-50 hover:-translate-y-0.5 transition-all duration-300 gap-2"
              >
                <MessageCircle className="w-4.5 h-4.5 text-emerald-500 fill-emerald-500/10" />
                <span>WhatsApp Live Chat</span>
              </a>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 grid grid-cols-3 gap-4 sm:gap-6 border-t border-navy-100 pt-8 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-navy-950 font-outfit">10k+</span>
                <span className="block text-xs font-semibold text-navy-500 uppercase tracking-wide mt-1">Candidates Placed</span>
              </div>
              <div className="border-x border-navy-100 px-4 sm:px-6">
                <span className="block text-2xl sm:text-3xl font-extrabold text-navy-950 font-outfit">98%</span>
                <span className="block text-xs font-semibold text-navy-500 uppercase tracking-wide mt-1">Success Rate</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold text-navy-950 font-outfit">15+</span>
                <span className="block text-xs font-semibold text-navy-500 uppercase tracking-wide mt-1">Partner Countries</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Right Visual Column */}
          <motion.div
            className="lg:col-span-5 relative flex items-center justify-center"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative w-full max-w-lg">
              <Image
                src="/hero image.png"
                alt="Daniya Employment Agency - Connecting Talents to Global Opportunities"
                width={600}
                height={600}
                className="w-full h-auto object-contain drop-shadow-2xl"
                style={{ 
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)'
                }}
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
