"use client";
import React from "react";
import { motion } from "framer-motion";
import { IoDownloadOutline, IoPhonePortraitOutline } from "react-icons/io5";

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[650px] max-h-[1080px] flex flex-col justify-between items-center text-center overflow-hidden px-6 pt-24 pb-12">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0"
            >
                <source src="/workoutmp4.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/90 z-0" />

            {/* Spacer */}
            <div className="h-6"></div>

            <div className="relative z-10 max-w-[900px] mx-auto flex flex-col items-center justify-center">
                <motion.h1
                    className="font-display text-[3.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] text-white mb-10 drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    Your health, your<br />fitness, your life.
                </motion.h1>

                <motion.p
                    className="text-gray-300 font-sans text-base sm:text-lg md:text-xl max-w-[600px] opacity-90 leading-relaxed font-normal"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
                >
                    Gamified workouts, personalized tracking, and curated plans designed to keep you moving.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                className="relative z-10 flex flex-col justify-center items-center gap-3.5 w-full"
            >
                <a
                    href="#cta"
                    onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center gap-3 h-14 md:h-16 w-full max-w-[320px] md:max-w-[360px] px-10 rounded-full font-sans text-base md:text-lg font-bold uppercase tracking-wider bg-[#2563eb] text-white transition-all hover:scale-105 hover:bg-[#1d4ed8] shadow-[0_0_30px_rgba(37,99,235,0.4)]"
                >
                    Get HitStart
                    <IoDownloadOutline size={22} />
                </a>
                <a
                    href="#explore"
                    onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center gap-2.5 h-12 md:h-14 w-full max-w-[320px] md:max-w-[360px] px-8 rounded-full font-sans text-sm md:text-base font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-white border border-white/25 transition-all hover:scale-105 hover:bg-white/20 hover:border-white/40"
                >
                    Explore the App
                    <IoPhonePortraitOutline size={18} />
                </a>
            </motion.div>
        </section>
    );
}
