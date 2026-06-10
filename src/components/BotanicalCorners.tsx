"use client";

import React from "react";
import { motion } from "framer-motion";

export const BotanicalCorners: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Left Corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-0 left-0 w-32 h-32 md:w-48 md:h-48 text-sage-green"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          {/* Main stem */}
          <path d="M 0 0 Q 30 10 50 50" />
          {/* Leaves */}
          <path d="M 12 6 Q 16 18 24 16 Q 18 10 12 6 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 22 10 Q 32 18 36 10 Q 26 6 22 10 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 30 20 Q 34 32 42 30 Q 36 24 30 20 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 40 24 Q 50 32 52 24 Q 42 20 40 24 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 44 38 Q 48 50 56 48 Q 50 42 44 38 Z" fill="currentColor" fillOpacity="0.15" />
        </svg>
      </motion.div>

      {/* Top Right Corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 text-sage-green transform scale-x-[-1]"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M 0 0 Q 30 10 50 50" />
          <path d="M 12 6 Q 16 18 24 16 Q 18 10 12 6 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 22 10 Q 32 18 36 10 Q 26 6 22 10 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 30 20 Q 34 32 42 30 Q 36 24 30 20 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 40 24 Q 50 32 52 24 Q 42 20 40 24 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 44 38 Q 48 50 56 48 Q 50 42 44 38 Z" fill="currentColor" fillOpacity="0.15" />
        </svg>
      </motion.div>

      {/* Bottom Left Corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute bottom-0 left-0 w-32 h-32 md:w-48 md:h-48 text-sage-green transform scale-y-[-1]"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M 0 0 Q 30 10 50 50" />
          <path d="M 12 6 Q 16 18 24 16 Q 18 10 12 6 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 22 10 Q 32 18 36 10 Q 26 6 22 10 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 30 20 Q 34 32 42 30 Q 36 24 30 20 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 40 24 Q 50 32 52 24 Q 42 20 40 24 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 44 38 Q 48 50 56 48 Q 50 42 44 38 Z" fill="currentColor" fillOpacity="0.15" />
        </svg>
      </motion.div>

      {/* Bottom Right Corner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 text-sage-green transform scale-x-[-1] scale-y-[-1]"
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
          <path d="M 0 0 Q 30 10 50 50" />
          <path d="M 12 6 Q 16 18 24 16 Q 18 10 12 6 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 22 10 Q 32 18 36 10 Q 26 6 22 10 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 30 20 Q 34 32 42 30 Q 36 24 30 20 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 40 24 Q 50 32 52 24 Q 42 20 40 24 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 44 38 Q 48 50 56 48 Q 50 42 44 38 Z" fill="currentColor" fillOpacity="0.15" />
        </svg>
      </motion.div>
    </div>
  );
};
