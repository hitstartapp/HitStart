"use client";
import React from "react";
import { motion } from "framer-motion";

export default function SplitSection() {
    return (
        <section id="story" className="flex flex-col md:flex-row w-full h-auto md:min-h-[70vh]">
            {/* Left Side: The Story */}
            <div
                className="flex-1 relative bg-cover bg-center flex flex-col justify-center items-center text-center px-10 py-[100px] md:p-20 overflow-hidden"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1502224562085-639556652f33?auto=format&fit=crop&q=80&w=1000')" }}
            >
                {/* Duotone Image Overlay */}
                <div className="absolute inset-0 bg-black/70 z-0" />
                <div className="absolute inset-0 bg-[#2563eb]/20 mix-blend-overlay z-0" />

                <motion.div
                    className="relative z-10 text-center flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="font-display text-[4rem] md:text-[6rem] leading-[0.9] text-white mb-[20px]">The<br />Story.</h2>
                    <p className="text-[14px] md:text-[18px] font-sans font-medium mb-[30px] text-white/80 max-w-[300px]">
                        Built for you, by the HitStart family. Learn why we started.
                    </p>
                    <a href="#" className="inline-flex items-center justify-center h-[54px] px-[40px] rounded-full text-[14px] font-bold uppercase tracking-widest bg-white text-black transition-transform hover:scale-105">
                        Read More
                    </a>
                </motion.div>
            </div>

            {/* Right Side: Newsletter */}
            <div id="newsletter" className="flex-1 bg-[#f4f4f5] flex flex-col justify-center items-center text-center px-10 py-[100px] md:p-20 text-black">
                <motion.div
                    className="relative z-10 text-center flex flex-col items-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                >
                    <h2 className="font-display text-[4rem] md:text-[6rem] leading-[0.9] mb-[20px]">Stay<br />Updated.</h2>
                    <p className="text-[14px] md:text-[18px] font-sans font-medium mb-[30px] text-black/60 max-w-[300px]">
                        Stay updated on our new features and more.
                    </p>
                    <a href="#" className="group inline-flex items-center justify-center gap-3 h-[54px] px-[40px] rounded-full text-[14px] font-bold uppercase tracking-widest border-2 border-black text-black transition-colors hover:bg-black hover:text-white">
                        JOIN US
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
