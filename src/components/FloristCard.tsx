"use client";

import React from "react";
import { motion } from "framer-motion";
import { CARD_CONFIG } from "@/config/card-config";

export const FloristCard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="relative w-full max-w-sm mx-auto my-6"
    >
      {/* Decorative florist card pin / wire holder */}
      <div className="absolute left-1/2 -top-10 transform -translate-x-1/2 w-0.5 h-10 bg-dusty-rose/60 hidden md:block" />
      
      {/* Florist Card body */}
      <div className="relative bg-warm-cream border-2 border-dashed border-dusty-rose/70 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col gap-4 text-left">
        {/* Decorative Corner Flowers */}
        <div className="absolute top-2 right-2 text-base opacity-75">🌸</div>
        <div className="absolute bottom-2 left-2 text-base opacity-75">🌷</div>

        {/* To Section */}
        <div>
          <span className="text-xs uppercase tracking-wider font-bold text-dusty-rose">To:</span>
          <h3 className="font-caveat text-3xl font-bold text-soft-brown mt-1">
            {CARD_CONFIG.recipientName}
          </h3>
        </div>

        {/* Message body */}
        <div className="border-y border-dusty-rose/20 py-4 font-quicksand text-sm md:text-base font-semibold leading-relaxed text-soft-brown/95">
          {CARD_CONFIG.cardMessage.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        {/* From Section */}
        <div className="text-right">
          <span className="text-xs uppercase tracking-wider font-bold text-dusty-rose block">Love,</span>
          <h3 className="font-caveat text-3xl font-bold text-soft-brown mt-1">
            {CARD_CONFIG.senderName} <span className="text-dusty-rose">💖</span>
          </h3>
        </div>
      </div>
    </motion.div>
  );
};
