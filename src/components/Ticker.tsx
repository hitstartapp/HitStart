"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Ticker() {
  const words = [
    "GAMIFIED WORKOUTS", "CURATED PLANS", "REWARDS WRAPPED", "WEIGHT INSIGHTS",
    "TRACK EVERYTHING", "SMART REMINDERS", "SHARE PROGRESS", "EARN BADGES"
  ];

  // Repeat enough to scroll infinitely smoothly
  const repeatedWords = [...words, ...words, ...words, ...words];

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-blue-700 to-purple-700 py-4 md:py-6 -rotate-2 scale-110 border-y border-white/20 shadow-[0_0_40px_rgba(37,99,235,0.3)] relative z-20 mt-12 md:mt-24 mb-6 md:-mb-10">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="flex gap-10 px-5 items-center"
        >
          {repeatedWords.map((word, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="text-white font-display text-2xl md:text-3xl tracking-wider uppercase font-bold">{word}</span>
              <span className="text-white/40 text-2xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
