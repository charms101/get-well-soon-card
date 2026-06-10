"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useToast } from "./ToastNotification";

interface FloatingText {
  id: number;
  x: number;
  y: number;
  text: string;
}

interface FlowerBouquetProps {
  onConfetti: () => void;
}

export const FlowerBouquet: React.FC<FlowerBouquetProps> = ({ onConfetti }) => {
  const { showToast } = useToast();
  const clickCountRef = useRef(0);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleBouquetClick = (e: React.MouseEvent) => {
    clickCountRef.current += 1;
    if (clickCountRef.current === 5) {
      onConfetti();
      showToast("Achievement Unlocked: Master Botanist 🌸 +100 Healing Points", "🌸", "achievement");
      
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (containerRect) {
        const x = e.clientX - containerRect.left;
        const y = e.clientY - containerRect.top;
        triggerFloatingText(x, y, "+100 Healing Points");
      }
      clickCountRef.current = 0;
    }
  };

  const triggerFloatingText = (x: number, y: number, text: string) => {
    const id = Date.now() + Math.random();
    setFloatingTexts((prev) => [...prev, { id, x, y, text }]);
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id));
    }, 1500);
  };

  const handleFlowerClick = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    handleBouquetClick(e);
    
    const containerRect = containerRef.current?.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    if (!containerRect) return;

    const x = targetRect.left - containerRect.left + targetRect.width / 2;
    const y = targetRect.top - containerRect.top + targetRect.height / 2;

    triggerFloatingText(x, y, "+10 Healing");
    showToast(`You cheered up the ${name}! 💖`, "✨", "healing");
  };

  const handleLeafClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleBouquetClick(e);

    const containerRect = containerRef.current?.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    if (!containerRect) return;

    const x = targetRect.left - containerRect.left + targetRect.width / 2;
    const y = targetRect.top - containerRect.top + targetRect.height / 2;

    triggerFloatingText(x, y, "Nature says hi 🌿");
  };

  return (
    <div
      ref={containerRef}
      onClick={handleBouquetClick}
      className="relative w-80 h-[380px] md:w-[420px] md:h-[480px] mx-auto cursor-pointer select-none"
    >
      {/* Sparkles Floating Around the Custom Bouquet */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <motion.div
          animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.7, 1.2, 0.7] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[25%] text-dusty-rose text-lg"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.6, 1.1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-[8%] top-[20%] text-dusty-rose text-base"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute left-[30%] bottom-[30%] text-dusty-rose text-xl"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ opacity: [0.3, 0.8, 0.3], y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[18%] bottom-[25%] text-dusty-rose text-sm"
        >
          💖
        </motion.div>
      </div>

      {/* Main Bouquet Container with Breeze Sway */}
      <motion.div
        className="w-full h-full relative"
        animate={{
          rotate: [-1, 1, -1],
          y: [0, -4, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Soft shadow below the pink cylinder box */}
        <div className="absolute bottom-[2%] left-1/2 transform -translate-x-1/2 w-48 h-5 bg-soft-brown/10 rounded-full blur-sm z-0" />

        {/* Isolated Bouquet Image with transparent background */}
        <div className="relative w-full h-[95%] z-10">
          <Image
            src="/bouquet_isolated.png"
            alt="Get Well Soon Lily Bouquet"
            fill
            sizes="(max-width: 768px) 320px, 420px"
            className="object-contain"
            priority
          />
        </div>

        {/* Hot-zones overlay for Flower / Leaf click Easter eggs */}
        {/* 1. Lily - Bottom Left */}
        <div
          onClick={(e) => handleFlowerClick(e, "Pink Lily")}
          style={{ top: "52%", left: "15%", width: "25%", height: "20%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Pink Lily"
        />
        {/* 2. Lily - Top Center */}
          <div
          onClick={(e) => handleFlowerClick(e, "Pink Lily")}
          style={{ top: "18%", left: "35%", width: "30%", height: "22%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Pink Lily"
        />
        {/* 3. Lily - Right Side */}
        <div
          onClick={(e) => handleFlowerClick(e, "Pink Lily")}
          style={{ top: "45%", left: "68%", width: "25%", height: "22%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Pink Lily"
        />
        {/* 4. Carnation - Center Right */}
        <div
          onClick={(e) => handleFlowerClick(e, "Pink Carnation")}
          style={{ top: "42%", left: "55%", width: "16%", height: "16%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Pink Carnation"
        />
        {/* 5. Daisy - Bottom Center */}
        <div
          onClick={(e) => handleFlowerClick(e, "White Chrysanthemum")}
          style={{ top: "42%", left: "40%", width: "16%", height: "16%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="White Chrysanthemum"
        />
        
        {/* 6. Foliage/Leaf - Left Upper */}
        <div
          onClick={handleLeafClick}
          style={{ top: "25%", left: "15%", width: "15%", height: "15%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Foliage"
        />
        {/* 7. Foliage/Leaf - Right Upper */}
        <div
          onClick={handleLeafClick}
          style={{ top: "22%", left: "70%", width: "15%", height: "15%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Foliage"
        />
        {/* 8. Foliage/Leaf - Green Bud Center Bottom */}
        <div
          onClick={handleLeafClick}
          style={{ top: "68%", left: "30%", width: "12%", height: "12%" }}
          className="absolute z-20 cursor-pointer rounded-full"
          title="Bud Foliage"
        />
      </motion.div>

      {/* Click Surprise Floating text elements */}
      <AnimatePresence>
        {floatingTexts.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 0, scale: 0.8 }}
            animate={{ opacity: 1, y: -60, scale: 1.1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              left: item.x,
              top: item.y,
            }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 bg-warm-cream/95 border border-dusty-rose/70 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm text-soft-brown pointer-events-none z-30"
          >
            {item.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
