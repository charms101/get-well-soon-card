"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ToastProvider } from "@/components/ToastNotification";
import { FloatingPetals } from "@/components/FloatingPetals";
import { HeartParticles } from "@/components/HeartParticles";
import { FlowerBouquet } from "@/components/FlowerBouquet";
import { FloristCard } from "@/components/FloristCard";
import { HealingQuest } from "@/components/HealingQuest";
import { EncouragementBox } from "@/components/EncouragementBox";
import { BotanicalCorners } from "@/components/BotanicalCorners";

export default function Home() {
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleConfetti = () => {
    setConfettiTrigger((prev) => prev + 1);
  };

  return (
    <ToastProvider>
      {/* Stationery corner illustrations */}
      <BotanicalCorners />

      {/* Ambient background petals */}
      <FloatingPetals confettiTrigger={confettiTrigger} />

      <main className="relative min-h-screen py-10 px-4 md:py-16 flex flex-col items-center justify-between z-20 max-w-6xl mx-auto gap-8 md:gap-12">
        
        {/* HERO HEADER SECTION */}
        <section className="text-center flex flex-col items-center gap-3 max-w-2xl mt-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <span className="text-xs uppercase tracking-widest font-bold text-dusty-rose mb-1.5 bg-soft-blush px-3 py-1 rounded-full border border-dusty-rose/30">
              Vibe Check: Recovery Mode
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-soft-brown tracking-tight font-quicksand">
              Get Well Soon
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base font-semibold text-soft-brown/85 leading-relaxed font-quicksand"
          >
            The skateboard may have won this round, but your comeback is already loading.
          </motion.p>
        </section>

        {/* BOUQUET CENTERPIECE & FLORIST CARD SECTION (40-50% Viewport Height focus) */}
        <section className="w-full flex flex-col items-center gap-2 relative min-h-[440px] md:min-h-[500px] justify-center">
          {/* Ambient hearts floating around the bouquet */}
          <HeartParticles />

          <div className="relative flex items-center justify-center w-full max-w-lg">
            {/* Detailed Living Bouquet SVG Illustration */}
            <FlowerBouquet onConfetti={handleConfetti} />
          </div>

          {/* Florist note card attached to bouquet */}
          <FloristCard />
        </section>

        {/* INTERACTIVE CARDS GRID SECTION */}
        <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-4">
          {/* Daily Quest Checklist */}
          <HealingQuest />

          {/* Encouragement Booth */}
          <EncouragementBox />
        </section>

        {/* FOOTER */}
        <footer className="text-center text-[11px] font-semibold text-soft-brown/50 mt-6 py-4 w-full border-t border-dusty-rose/10 flex flex-col gap-1.5 items-center">
          <p>
            Made with love and warm wishes. Click flowers and leaves for little surprises! 🌿
          </p>
          <p className="text-[9px] text-soft-brown/40">
            Stationery Flat Design Palette • No Gradients • 100% Cozy Storybook Vibes
          </p>
        </footer>
      </main>
    </ToastProvider>
  );
}
