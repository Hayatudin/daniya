"use client";

import { Phone, Mail, MessageCircle, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-navy-50/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-widest block mb-3 font-sans">
            CONNECT WITH US
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 font-outfit leading-tight">
            Ready to Get Started? Contact Us
          </h2>
          <p className="text-sm sm:text-base text-navy-600 font-sans mt-4 max-w-xl mx-auto leading-relaxed">
            Reach out to our agency advisors today. Whether you are a candidate seeking a secure career or an employer looking for talent, we are here to support you.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-navy-950 font-outfit mb-4">
                Daniya Main Office Details
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                
                {/* Phone Call Box */}
                <div className="p-5 rounded-2xl border border-navy-100 bg-white shadow-xs hover:shadow-md transition-shadow duration-300">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-primary mb-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-wide">
                    Call Direct
                  </span>
                  <a href="tel:0995406060" className="block text-sm font-bold text-navy-950 hover:text-primary transition-colors mt-2">
                    0995406060
                  </a>
                  <a href="tel:0912349866" className="block text-sm font-bold text-navy-950 hover:text-primary transition-colors mt-1">
                    0912349866
                  </a>
                </div>

                {/* Email Box */}
                <div className="p-5 rounded-2xl border border-navy-100 bg-white shadow-xs hover:shadow-md transition-shadow duration-300">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-wide">
                    Email Inquiry
                  </span>
                  <a href="mailto:Daniyaemploymentagency@gmail.com" className="block text-xs font-bold text-navy-950 hover:text-primary transition-colors mt-3 break-all">
                    Daniyaemploymentagency@gmail.com
                  </a>
                </div>

                {/* Headquarters Office Box */}
                <div className="p-5 rounded-2xl border border-navy-100 bg-white shadow-xs hover:shadow-md transition-shadow duration-300 sm:col-span-2">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-extrabold text-navy-400 uppercase tracking-wide">
                        Headquarters Office
                      </span>
                      <p className="text-xs font-bold text-navy-950 mt-1.5 leading-relaxed">
                        Addis Abeba, Enkulal Fabrica, Pawe Building 7th floor, Office 701
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Priority Box */}
                <div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50/30 sm:col-span-2 shadow-xs hover:shadow-md transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                        <MessageCircle className="w-6 h-6 fill-emerald-600/10" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-extrabold text-emerald-700 uppercase tracking-wide">
                          Primary Support Channel
                        </span>
                        <span className="block text-sm font-bold text-navy-950 mt-1">
                          WhatsApp Quick Connect
                        </span>
                      </div>
                    </div>
                    <a
                      href="https://wa.me/251995406060"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all font-sans whitespace-nowrap"
                    >
                      Chat Now
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Full-Bleed Map Container */}
          <div className="lg:col-span-7 flex">
            <div className="w-full min-h-[400px] rounded-3xl overflow-hidden border border-navy-100 bg-white relative shadow-sm flex flex-col">
              <iframe
                title="Daniya Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18871.15335499355!2d38.731255897397006!3d9.046115272272813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8fe58d927109%3A0x8b561d4454efa825!2sPawe%20Building%20%7C%20Enkulale%20Fabrica!5e1!3m2!1sen!2set!4v1780312782672!5m2!1sen!2set"
                width="100%"
                height="100%"
                className="absolute inset-0 border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
