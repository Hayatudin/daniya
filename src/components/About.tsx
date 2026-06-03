"use client";

import { motion } from "framer-motion";
import { Compass, Users, CheckCircle, Award } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Compass,
      title: "Global Reach",
      description: "Extensive partnerships with trusted employers in the Gulf (UAE, Saudi Arabia, Qatar) and European countries.",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      icon: Users,
      title: "Candidate Welfare",
      description: "We prioritize safety, fair contracts, proper onboarding, and post-deployment welfare support.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      icon: CheckCircle,
      title: "100% Legal & Safe",
      description: "Fully licensed by the Ministry of Labor. Compliance with all international migration safety protocols.",
      color: "bg-orange-50 text-primary border-orange-100",
    },
    {
      icon: Award,
      title: "Expert Consultation",
      description: "Guidance throughout the recruitment pipeline, including comprehensive interview preparation.",
      color: "bg-purple-50 text-purple-600 border-purple-100",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6">
            <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
              ABOUT OUR AGENCY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight">
              Bridging Opportunities Across Borders with Trust and Excellence.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base text-navy-600 font-sans leading-relaxed">
              At Daniya Foreign Employment Agency, we believe in the power of professional matching. We do more than just process paperwork; we unlock career potentials, transform families' lives, and enable businesses abroad to secure high-caliber workforce.
            </p>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Vector Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
            
            {/* Ambient glows */}
            <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-60 h-60 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

            <div className="space-y-4">
              <div className="h-48 rounded-3xl bg-gradient-to-br from-primary to-accent p-6 flex flex-col justify-between text-white shadow-xl shadow-primary/20">
                <span className="text-3xl font-extrabold font-outfit">100%</span>
                <div>
                  <span className="block text-sm font-bold">Reliable Services</span>
                  <span className="block text-[10px] text-orange-100 mt-1">Ethical recruitment only</span>
                </div>
              </div>
              <div className="h-64 rounded-3xl bg-navy-50/70 border border-navy-100 p-6 flex flex-col justify-between shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-white border border-navy-100 flex items-center justify-center text-navy-700 shadow-sm font-bold text-lg">
                  📞
                </div>
                <div>
                  <span className="block text-sm font-bold text-navy-950">24/7 Support</span>
                  <span className="block text-xs text-navy-500 mt-1">Continuous assistance pre & post deployment</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="h-64 rounded-3xl bg-navy-950 p-6 flex flex-col justify-between text-white shadow-xl shadow-navy-950/20">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl font-bold">
                  💼
                </div>
                <div>
                  <span className="block text-sm font-bold text-white">Career Growth</span>
                  <span className="block text-xs text-navy-300 mt-1">Verified work contracts with competitive benefits</span>
                </div>
              </div>
              <div className="h-48 rounded-3xl bg-gradient-to-tr from-navy-100 to-navy-50 border border-navy-200/50 p-6 flex flex-col justify-between shadow-sm">
                <span className="text-3xl font-extrabold text-navy-950 font-outfit">8+</span>
                <div>
                  <span className="block text-sm font-bold text-navy-800">Years Active</span>
                  <span className="block text-[10px] text-navy-500 mt-1">Proven industry reputation</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Values Grid */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-navy-950 font-outfit border-b border-navy-100 pb-3">
              Why Candidates & Global Employers Prefer Daniya:
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="p-5 rounded-2xl border border-navy-100 hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-navy-50/20 group"
                    whileHover={{ y: -4 }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-4 shadow-sm group-hover:scale-110 transition-transform ${item.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-navy-950 font-outfit mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-navy-600 font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick trust metrics */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
              <p className="text-sm font-semibold text-navy-800 text-center sm:text-left font-sans">
                Need a personal consultation or have questions about legal licensing?
              </p>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs font-extrabold text-white primary-gradient shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all font-sans whitespace-nowrap"
              >
                Talk to an Expert
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
