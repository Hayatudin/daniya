"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Hayat Kemal",
      role: "Hospitality Executive",
      location: "Dubai, UAE",
      flag: "🇦🇪",
      rating: 5,
      comment: "Daniya Agency completely changed my life. They handled my hospitality visa documentation for Dubai in less than a month! The salary and accommodation are exactly what they promised in the contract. Excellent support!",
    },
    {
      name: "Mohammed Ibrahim",
      role: "Heavy Equipment Operator",
      location: "Riyadh, Saudi Arabia",
      flag: "🇸🇦",
      rating: 5,
      comment: "I was hesitant about working abroad, but Daniya guided me through all the verification stages and embassy stamps smoothly. Now I am working in Riyadh with great overtime benefits and a wonderful team.",
    },
    {
      name: "Desta Hailu",
      role: "Registered Clinic Caregiver",
      location: "Doha, Qatar",
      flag: "🇶🇦",
      rating: 5,
      comment: "The team at Daniya is incredibly professional. They prepared me thoroughly for the employer interview. Everything from medical checkups to flight boarding was fully organized and transparent.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-radial from-orange-500/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 rounded-full bg-radial from-navy-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
            CANDIDATE SUCCESS STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight">
            What Our Clients Say!
          </h2>
          <p className="text-sm sm:text-base text-navy-600 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
            Discover the real stories of professional candidates who successfully achieved global placements through Daniya Foreign Employment.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          <Quote className="absolute -top-10 -left-6 sm:left-4 w-20 h-20 text-navy-100/50 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-[2.5rem] border border-navy-100/80 p-8 sm:p-12 shadow-xl bg-white/50 relative z-10"
            >
              
              {/* Star Rating */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-base sm:text-lg text-navy-800 font-sans italic leading-relaxed mb-8">
                "{reviews[activeIndex].comment}"
              </blockquote>

              {/* Reviewer Meta */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-navy-100/60 pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary/10 to-accent/10 flex items-center justify-center font-bold text-lg text-primary shadow-inner">
                    {reviews[activeIndex].name[0]}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-navy-950 font-outfit leading-none">
                      {reviews[activeIndex].name}
                    </h4>
                    <span className="text-xs text-navy-500 font-semibold mt-1.5 block">
                      {reviews[activeIndex].role}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-50 border border-navy-100 text-xs font-bold text-navy-700">
                  <span className="text-xl leading-none">{reviews[activeIndex].flag}</span>
                  <span>Placed in {reviews[activeIndex].location}</span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-center sm:justify-between items-center gap-6 mt-8 sm:mt-0 sm:absolute sm:inset-y-0 sm:inset-x-0 sm:pointer-events-none z-20">
            
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-navy-100 hover:border-primary/20 bg-white hover:bg-navy-50 text-navy-800 hover:text-primary flex items-center justify-center transition-all shadow-md active:scale-95 sm:pointer-events-auto"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-navy-100 hover:border-primary/20 bg-white hover:bg-navy-50 text-navy-800 hover:text-primary flex items-center justify-center transition-all shadow-md active:scale-95 sm:pointer-events-auto"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
