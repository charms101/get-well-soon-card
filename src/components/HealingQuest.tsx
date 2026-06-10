"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame, Trophy } from "lucide-react";
import { CARD_CONFIG, ChecklistItem } from "@/config/card-config";
import { useToast } from "./ToastNotification";

export const HealingQuest: React.FC = () => {
  const { showToast } = useToast();
  const [items, setItems] = useState<ChecklistItem[]>(CARD_CONFIG.checklistItems);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextChecked = !item.defaultChecked;
          
          // Easter Egg / Achievement check
          if (id === "tony-hawk" && nextChecked) {
            showToast("Achievement Unlocked: Professional Gravity Tester 🛹", "🛹", "achievement");
          }

          return { ...item, defaultChecked: nextChecked };
        }
        return item;
      })
    );
  };

  const completedCount = items.filter((item) => item.defaultChecked).length;
  const isAllCompleted = completedCount === items.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto bg-warm-cream border border-dusty-rose/70 rounded-3xl p-6 md:p-8 shadow-sm"
    >
      {/* Card Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-soft-brown flex items-center gap-2">
            ✨ Today&apos;s Healing Quest
          </h2>
          <p className="text-xs text-soft-brown/70 mt-1">
            Complete your daily quests for extra recovery speed!
          </p>
        </div>
        <div className="bg-soft-blush border border-dusty-rose px-3 py-1.5 rounded-full text-xs font-semibold text-soft-brown flex items-center gap-1.5 shrink-0">
          <Flame className="w-4 h-4 text-dusty-rose animate-pulse" />
          <span>
            {completedCount}/{items.length}
          </span>
        </div>
      </div>

      {/* Quest items list */}
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="flex items-center gap-4 p-3.5 rounded-2xl bg-warm-ivory border border-dusty-rose/25 hover:border-dusty-rose/65 hover:bg-warm-cream transition-all duration-200 cursor-pointer select-none"
          >
            {/* Custom Checkbox */}
            <div className="relative flex items-center justify-center">
              <input
                type="checkbox"
                checked={item.defaultChecked}
                onChange={() => {}} // Controlled via parent click
                className="sr-only"
                id={`quest-${item.id}`}
                aria-label={item.text}
              />
              <motion.div
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
                  item.defaultChecked
                    ? "bg-sage-green border-sage-green text-soft-brown"
                    : "border-dusty-rose/60 bg-warm-ivory"
                }`}
                whileTap={{ scale: 0.85 }}
              >
                {item.defaultChecked && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <Check className="w-4 h-4 stroke-[3px]" />
                  </motion.div>
                )}
              </motion.div>
            </div>

            {/* Quest label */}
            <span
              className={`text-sm md:text-base font-semibold transition-all duration-300 ${
                item.defaultChecked
                  ? "line-through text-soft-brown/40 font-medium"
                  : "text-soft-brown"
              }`}
            >
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* Quest Completion Alert */}
      <AnimatePresence>
        {isAllCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="mt-6 p-4 rounded-2xl bg-soft-blush border border-dusty-rose text-center flex flex-col items-center gap-2"
          >
            <Trophy className="w-6 h-6 text-dusty-rose" />
            <h3 className="text-sm font-bold text-soft-brown">Daily Quest Complete! 🌟</h3>
            <p className="text-xs text-soft-brown/85">
              You&apos;ve maximized today&apos;s healing efficiency. Rest up, champion!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
