"use client";

import { motion } from "framer-motion";
import { Send, Headphones, FileText, PlaneTakeoff, ShieldCheck } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      icon: Send,
      title: "Contact & Register",
      description: "Send us a message on WhatsApp or visit our agency. Share your profile, passport details, and dream career path.",
      iconBg: "bg-orange-50 text-primary border-orange-100",
    },
    {
      num: "02",
      icon: Headphones,
      title: "Professional Consultation",
      description: "Get evaluated by our job-matching counselors. We review your qualifications and map you to active verified job vacancies.",
      iconBg: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      num: "03",
      icon: FileText,
      title: "Secure Visa & Documentation",
      description: "We handle Ministry of Labor approvals, contracts, health checks, and visa processing securely and transparently.",
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      num: "04",
      icon: PlaneTakeoff,
      title: "Deployment & Welfare",
      description: "Fly to your new destination with all flights covered. We offer ongoing support after arrival to ensure welfare.",
      iconBg: "bg-purple-50 text-purple-600 border-purple-100",
    },
  ];

  return (
    <section id="process" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
            OUR RECRUITMENT FLOW
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight">
            Simple Solutions! How to Apply
          </h2>
          <p className="text-sm sm:text-base text-navy-600 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
            Unlocking global careers should not be stressful. Here is our completely transparent 4-step placement pipeline.
          </p>
        </div>

        {/* Process Timeline Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Info & Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative border-l-2 border-navy-100 pl-6 sm:pl-8 space-y-8 py-2">
              {steps.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    {/* Pulsing Dot on Line */}
                    <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-navy-200 flex items-center justify-center text-[10px] font-bold text-navy-500 group-hover:border-primary group-hover:text-primary transition-colors duration-300">
                      {index + 1}
                    </div>

                    <div className="p-6 rounded-2xl border border-navy-100/60 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5 bg-navy-50/10 hover:bg-white transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start">
                      
                      {/* Step Icon */}
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${item.iconBg} shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                        <IconComponent className="w-5 h-5" />
                      </div>

                      {/* Content */}
                      <div className="space-y-1">
                        <span className="block text-[10px] font-extrabold text-primary tracking-widest uppercase">
                          STEP {item.num}
                        </span>
                        <h4 className="text-base font-bold text-navy-950 font-outfit">
                          {item.title}
                        </h4>
                        <p className="text-xs text-navy-600 font-sans leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Trust Panel */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Ambient blur */}
            <div className="absolute inset-0 bg-radial from-primary/10 to-transparent blur-3xl pointer-events-none" />

            <div className="relative w-full max-w-sm glass-card rounded-[2.5rem] border border-navy-100/80 p-8 shadow-xl">
              
              {/* Header Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider mb-6">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Secure Process</span>
              </div>

              <h3 className="text-xl font-bold text-navy-950 font-outfit mb-4">
                Your Welfare is Our Primary Guarantee
              </h3>
              
              <p className="text-xs text-navy-600 font-sans leading-relaxed mb-6">
                Daniya Employment Agency ensures that all hiring companies strictly follow global labor standards. All flights, initial medical inspections, and secure contracts are fully backed before departure.
              </p>

              {/* Progress visual steps */}
              <div className="space-y-4 pt-4 border-t border-navy-100">
                <div className="flex items-center justify-between text-xs font-bold text-navy-800">
                  <span>Registration Approval</span>
                  <span className="text-emerald-500 font-extrabold">Instant ✓</span>
                </div>
                <div className="h-2 rounded-full bg-navy-50 overflow-hidden">
                  <div className="h-full w-[100%] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-navy-800 pt-2">
                  <span>Visa documentation safety</span>
                  <span className="text-primary font-extrabold">Fully Verified</span>
                </div>
                <div className="h-2 rounded-full bg-navy-50 overflow-hidden">
                  <div className="h-full w-[100%] bg-gradient-to-r from-primary to-accent rounded-full" />
                </div>
              </div>

              {/* Instant Action CTA */}
              <a
                href="https://wa.me/251995406060"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-xs font-extrabold text-white primary-gradient text-center shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 mt-8 font-sans"
              >
                Contact Us Now
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
