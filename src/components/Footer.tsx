"use client";

import Image from "next/image";
import { Phone, Mail, ArrowUpRight, MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Agency", href: "#about" },
    { name: "Recruitment Flow", href: "#process" },
    { name: "Job Destinations", href: "#destinations" },
    { name: "Contact Hub", href: "#contact" },
  ];

  const services = [
    { name: "Hospitality Careers", href: "#services" },
    { name: "Construction & Labor", href: "#services" },
    { name: "Healthcare Placement", href: "#services" },
    { name: "Domestic Welfare Jobs", href: "#services" },
    { name: "Retail & Showrooms", href: "#services" },
  ];

  return (
    <footer className="bg-navy-950 text-navy-400 border-t border-navy-900 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-navy-900 pb-16">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#home" className="flex items-center group inline-flex">
              <div className="relative w-40 h-12 bg-white/10 rounded-xl p-1.5 border border-white/10 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/daniya-logo.png"
                  alt="Daniya Employment Agency"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </a>
            
            <p className="text-xs text-navy-300 max-w-sm leading-relaxed">
              Daniya Foreign Employment Agency is a licensed, premier recruitment and placement agency connecting skilled professionals with leading global employers. We ensure safe, legal, and compliant migration pathways.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
              Agency Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="hover:text-primary transition-colors hover:translate-x-0.5 inline-block duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sectors */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
              Hiring Fields
            </h4>
            <ul className="space-y-2.5 text-xs">
              {services.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="hover:text-primary transition-colors hover:translate-x-0.5 inline-block duration-200"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Primary Contact Widget */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-outfit">
              Support Center
            </h4>
            
            <div className="space-y-3.5 text-xs">
              <a href="tel:0995406060" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+2519 9540 6060</span>
              </a>
              <a href="tel:0912349866" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+2519 1234 9866</span>
              </a>
              <a href="mailto:Daniyaemploymentagency@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors break-all">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>Daniyaemploymentagency@gmail.com</span>
              </a>
              <div className="flex items-start gap-2 text-navy-400">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Addis Abeba, Enkulal Fabrica, Pawe Building 7th floor, Office 701
                </span>
              </div>
            </div>

            {/* Main WhatsApp float link wrapper */}
            <div className="pt-2">
              <a
                href="https://wa.me/251995406060"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 fill-white/10" />
                <span>WhatsApp Primary</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar Details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div className="text-navy-500 font-semibold text-center sm:text-left">
            © {new Date().getFullYear()} Daniya Foreign Employment Agency. All Rights Reserved.
          </div>
          
          <div className="flex items-center gap-6 text-navy-500 font-semibold">
            <a href="#about" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              Terms of Placement
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
