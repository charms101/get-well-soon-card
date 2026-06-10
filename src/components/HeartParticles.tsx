"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface Heart {
  id: number;
  startX: number; // offset px from center
  startY: number; // offset px from center
  size: number;
  duration: number;
  delay: number;
  sway: number;
}

const generateHearts = (): Heart[] => {
  return Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    startX: (Math.random() - 0.5) * 140, // spread horizontally around bouquet
    startY: (Math.random() - 0.5) * 100 + 50, // spread vertically
    size: Math.random() * 8 + 10, // 10px to 18px
    duration: Math.random() * 4 + 4, // 4 to 8s
    delay: Math.random() * 6,
    sway: (Math.random() - 0.5) * 40,
  }));
};

export const HeartParticles: React.FC = () => {
  // Use lazy state initialization to comply with React 19 guidelines and avoid effect issues
  const [hearts] = useState<Heart[]>(generateHearts);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute left-1/2 top-1/2 text-dusty-rose"
          style={{
            marginLeft: heart.startX,
            marginTop: heart.startY,
            width: heart.size,
            height: heart.size,
          }}
          initial={{ opacity: 0, scale: 0, y: 0 }}
          animate={{
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.3, 1, 1, 0.5],
            y: [-30, -120],
            x: [0, heart.sway, -heart.sway / 2, heart.sway],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
