"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/251995406060"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-[100] group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />

      {/* Main button */}
      <div className="relative w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 transition-all duration-300 group-hover:scale-110 group-active:scale-95">
        <MessageCircle className="w-7 h-7 text-white fill-white/20" />
      </div>

      {/* Tooltip */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-navy-950 text-white text-xs font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
        Chat with us on WhatsApp
        <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-navy-950 rotate-45" />
      </div>
    </motion.a>
  );
}
