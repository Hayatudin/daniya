"use client";

import Image from "next/image";

export default function Destinations() {
  const row1Countries = [
    { name: "Saudi Arabia", file: "sa.svg" },
    { name: "UAE", file: "ae.svg" },
    { name: "Kuwait", file: "kw.svg" },
    { name: "Bahrain", file: "bh.svg" },
  ];

  const row2Countries = [
    { name: "Oman", file: "om.svg" },
    { name: "Jordan", file: "jo.svg" },
    { name: "Qatar", file: "qa.svg" },
    { name: "Lebanon", file: "lb.svg" },
  ];

  return (
    <section id="destinations" className="py-16 bg-transparent relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
            GLOBAL VACANCIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight">
            Explore Our Top Employment Destinations
          </h2>
          <p className="text-sm sm:text-base text-navy-600 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
            We connect outstanding local talents with certified corporate employers and private households across the Middle East.
          </p>
        </div>

      </div>

      {/* Double Opposite Infinite Scrolling Marquees - Highly Clean Modern UI */}
      <div className="space-y-4 relative z-10 select-none">
        
        {/* Row 1: Scrolling Left */}
        <div className="relative w-full flex overflow-x-hidden py-3">
          <div className="flex gap-12 whitespace-nowrap animate-marquee">
            {/* Sequence 1 */}
            {[...row1Countries, ...row2Countries].map((c, idx) => (
              <a
                key={`r1-s1-${idx}`}
                href={`https://wa.me/251995406060?text=Hello%20Daniya%20Agency,%20I%20am%20interested%20in%20job%20opportunities%20in%20${c.name}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-primary transition-colors group px-4 py-2"
              >
                <div className="relative w-7 h-7 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity overflow-hidden shrink-0">
                  <Image
                    src={`/countries/${c.file}`}
                    alt={c.name}
                    width={24}
                    height={24}
                    className="object-contain filter brightness-95 opacity-80 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-sm font-extrabold text-navy-800 group-hover:text-primary transition-colors font-outfit uppercase tracking-wider">
                  {c.name}
                </span>
              </a>
            ))}
            {/* Sequence 2 for infinite looping */}
            {[...row1Countries, ...row2Countries].map((c, idx) => (
              <a
                key={`r1-s2-${idx}`}
                href={`https://wa.me/251995406060?text=Hello%20Daniya%20Agency,%20I%20am%20interested%20in%20job%20opportunities%20in%20${c.name}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-primary transition-colors group px-4 py-2"
              >
                <div className="relative w-7 h-7 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity overflow-hidden shrink-0">
                  <Image
                    src={`/countries/${c.file}`}
                    alt={c.name}
                    width={24}
                    height={24}
                    className="object-contain filter brightness-95 opacity-80 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-sm font-extrabold text-navy-800 group-hover:text-primary transition-colors font-outfit uppercase tracking-wider">
                  {c.name}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right (Reverse) */}
        <div className="relative w-full flex overflow-x-hidden py-3">
          <div className="flex gap-12 whitespace-nowrap animate-marquee [animation-direction:reverse] [animation-duration:40s]">
            {/* Sequence 1 */}
            {[...row2Countries, ...row1Countries].map((c, idx) => (
              <a
                key={`r2-s1-${idx}`}
                href={`https://wa.me/251995406060?text=Hello%20Daniya%20Agency,%20I%20am%20interested%20in%20job%20opportunities%20in%20${c.name}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-primary transition-colors group px-4 py-2"
              >
                <div className="relative w-7 h-7 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity overflow-hidden shrink-0">
                  <Image
                    src={`/countries/${c.file}`}
                    alt={c.name}
                    width={24}
                    height={24}
                    className="object-contain filter brightness-95 opacity-80 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-sm font-extrabold text-navy-800 group-hover:text-primary transition-colors font-outfit uppercase tracking-wider">
                  {c.name}
                </span>
              </a>
            ))}
            {/* Sequence 2 for infinite looping */}
            {[...row2Countries, ...row1Countries].map((c, idx) => (
              <a
                key={`r2-s2-${idx}`}
                href={`https://wa.me/251995406060?text=Hello%20Daniya%20Agency,%20I%20am%20interested%20in%20job%20opportunities%20in%20${c.name}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 hover:text-primary transition-colors group px-4 py-2"
              >
                <div className="relative w-7 h-7 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity overflow-hidden shrink-0">
                  <Image
                    src={`/countries/${c.file}`}
                    alt={c.name}
                    width={24}
                    height={24}
                    className="object-contain filter brightness-95 opacity-80 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-sm font-extrabold text-navy-800 group-hover:text-primary transition-colors font-outfit uppercase tracking-wider">
                  {c.name}
                </span>
              </a>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
