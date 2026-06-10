"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  startX: number; // percentage (0 - 100)
  size: number; // size in px (10 - 24)
  duration: number; // fall duration in seconds (12 - 25)
  delay: number; // start delay in seconds
  swayRange: number; // horizontal sway distance (20 - 60 px)
  color: string; // blush pink or dusty rose or warm cream
  rotate: number; // initial rotation
}

interface ConfettiPetal {
  id: number;
  x: number;
  y: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  duration: number; // Moved random duration calculation to state generation for purity
}

interface FloatingPetalsProps {
  confettiTrigger: number;
}

const COLORS = [
  "#F8E8EC", // soft blush pink
  "#E9D1D7", // dusty rose
  "#FFF7F0", // warm cream
];

const generateAmbientPetals = (): Petal[] => {
  return Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    startX: Math.random() * 100,
    size: Math.random() * 12 + 10,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * 15 - 15, // Negative delay so some start midway
    swayRange: Math.random() * 50 + 30,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rotate: Math.random() * 360,
  }));
};

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ confettiTrigger }) => {
  // Use lazy initializer for initial state to satisfy React 19 rules
  const [ambientPetals] = useState<Petal[]>(generateAmbientPetals);
  const [confettiPetals, setConfettiPetals] = useState<ConfettiPetal[]>([]);

  // Handle confetti trigger (5-click Easter Egg)
  useEffect(() => {
    if (confettiTrigger === 0) return;

    // Generate burst of confetti petals
    const newConfetti: ConfettiPetal[] = Array.from({ length: 45 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 150 + 100;
      return {
        id: Date.now() + i,
        x: 0,
        y: 0,
        angle,
        distance,
        size: Math.random() * 10 + 10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        duration: Math.random() * 1.5 + 2.5,
      };
    });

    // Disable React Compiler warning for triggering side-effects from prop triggers
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConfettiPetals(newConfetti);

    // Clean up confetti after animation is done (approx 4s)
    const timer = setTimeout(() => {
      setConfettiPetals([]);
    }, 4500);

    return () => clearTimeout(timer);
  }, [confettiTrigger]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {/* Ambient Petals */}
      {ambientPetals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.startX}%`,
            top: -30,
            width: petal.size,
            height: petal.size,
          }}
          initial={{ y: "-10vh", x: 0, rotate: petal.rotate, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, petal.swayRange, -petal.swayRange, petal.swayRange, 0],
            rotate: [petal.rotate, petal.rotate + 180, petal.rotate + 360],
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 20 20" className="w-full h-full">
            <path
              d="M 10,0 C 18,0 20,8 10,17 C 0,8 2,0 10,0 Z"
              fill={petal.color}
              className="transform origin-center"
            />
          </svg>
        </motion.div>
      ))}

      {/* Confetti Burst Petals */}
      {confettiPetals.length > 0 && (
        <div className="absolute left-1/2 top-[40%] transform -translate-x-1/2 -translate-y-1/2">
          {confettiPetals.map((petal) => {
            const destX = Math.cos(petal.angle) * petal.distance;
            const destY = Math.sin(petal.angle) * petal.distance;

            return (
              <motion.div
                key={petal.id}
                className="absolute"
                style={{
                  width: petal.size,
                  height: petal.size,
                }}
                initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
                animate={{
                  x: [0, destX, destX + (destX > 0 ? 50 : -50)],
                  y: [0, destY, destY + 300], // Fall down after explosion
                  scale: [0.2, 1, 0.8, 0],
                  rotate: [0, 180, 540],
                  opacity: [1, 1, 0.9, 0],
                }}
                transition={{
                  duration: petal.duration, // Restored to pure access
                  ease: "easeOut",
                }}
              >
                <svg viewBox="0 0 20 20" className="w-full h-full">
                  <path
                    d="M 10,0 C 18,0 20,8 10,17 C 0,8 2,0 10,0 Z"
                    fill={petal.color}
                  />
                </svg>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
