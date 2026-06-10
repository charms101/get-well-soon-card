"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { CARD_CONFIG } from "@/config/card-config";

export const EncouragementBox: React.FC = () => {
  const [message, setMessage] = useState<string>("");
  const [index, setIndex] = useState<number>(-1);

  const generateEncouragement = () => {
    const list = CARD_CONFIG.encouragements;
    let nextIndex = Math.floor(Math.random() * list.length);
    
    // Ensure we don't repeat the same message twice in a row if list has multiple items
    if (list.length > 1 && nextIndex === index) {
      nextIndex = (nextIndex + 1) % list.length;
    }
    
    setIndex(nextIndex);
    setMessage(list[nextIndex]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="w-full max-w-md mx-auto bg-warm-cream border border-dusty-rose/70 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col items-center text-center gap-6"
    >
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-soft-blush border border-dusty-rose flex items-center justify-center">
          <Heart className="w-6 h-6 text-dusty-rose fill-current" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-soft-brown">Encouragement Booth</h2>
        <p className="text-xs text-soft-brown/70">
          Need a little reminder of how awesome you are? Tap below!
        </p>
      </div>

      {/* Quote Display Area */}
      <div className="min-h-24 w-full flex items-center justify-center bg-warm-ivory border border-dusty-rose/25 rounded-2xl p-4 md:p-6">
        <AnimatePresence mode="wait">
          {message ? (
            <motion.p
              key={message}
              initial={{ opacity: 0, scale: 0.96, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -5 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-base md:text-lg font-semibold italic text-soft-brown leading-relaxed"
            >
              “{message}”
            </motion.p>
          ) : (
            <motion.p
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="text-sm font-medium italic text-soft-brown"
            >
              Click the button below to draw a sweet card...
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Button */}
      <motion.button
        onClick={generateEncouragement}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="w-full py-3.5 px-6 rounded-2xl bg-dusty-rose hover:bg-dusty-rose/90 text-soft-brown font-bold shadow-sm border border-dusty-rose transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>🌸 Need Some Encouragement?</span>
      </motion.button>
    </motion.div>
  );
};
