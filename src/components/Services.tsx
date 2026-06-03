"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  const hotJobsList = [
    {
      title: "CLEANING",
      image: "/cleaner.jpg",
      whatsappText: "Hello Daniya Agency, I am interested in applying for a Cleaning position.",
    },
    {
      title: "CAREGIVING",
      image: "/caregiver.jpg",
      whatsappText: "Hello Daniya Agency, I am interested in applying for a Caregiving position.",
    },
    {
      title: "HOUSEMAID",
      image: "/Housemaid.jpg",
      whatsappText: "Hello Daniya Agency, I am interested in applying for a Housemaid position.",
    },
    {
      title: "DRIVER",
      image: "/driver.jpg",
      whatsappText: "Hello Daniya Agency, I am interested in applying for a Driving position.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
            HOT VACANCIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight mt-2">
            Most in-Demand Global Opportunities
          </h2>
          <p className="text-sm sm:text-base text-navy-600 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
            Choose from our primary verified vacancies. Apply instantly via WhatsApp to begin your official embassy matching process.
          </p>
        </div>

        {/* Custom Premium Card Grid - Exactly matches the user's design image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {hotJobsList.map((job, index) => (
            <motion.a
              key={index}
              href={`https://wa.me/251995406060?text=${encodeURIComponent(job.whatsappText)}`}
              target="_blank"
              rel="noreferrer"
              className="relative w-full aspect-[4/5] rounded-[2.2rem] overflow-hidden group bg-navy-950 shadow-xs hover:shadow-xl hover:shadow-navy-950/5 hover:-translate-y-1.5 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              {/* Full Background Image */}
              <Image
                src={job.image}
                alt={job.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 25vw"
                priority={index < 2}
              />

              {/* Bottom Gradient Overlay for Typography Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />

              {/* Bottom Left Title */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="text-sm font-extrabold uppercase tracking-widest text-white font-outfit">
                  {job.title}
                </span>
              </div>

              {/* Bottom Right Cutout Pocket & Orange Circle Arrow Button */}
              <div className="absolute -bottom-1 -right-1 w-16 h-16 bg-white rounded-tl-3xl flex items-center justify-center z-10 pointer-events-none transition-transform group-hover:scale-[1.02]">
                <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white shadow-sm group-hover:bg-primary-hover transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 shrink-0" />
                </div>
              </div>

            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
