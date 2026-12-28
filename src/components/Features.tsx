"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IoLogoApple, IoLogoGooglePlaystore, IoInformationCircle } from "react-icons/io5";
import AppShowcase from "@/components/AppShowcase";

export default function Features() {
    const [showNotification, setShowNotification] = useState(false);

    const handleDownloadClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowNotification(true);
        setTimeout(() => setShowNotification(false), 3000);
    };

    return (
        <section id="features" className="relative bg-[#030303] px-6 py-24 md:py-40 min-h-[80vh] flex flex-col justify-center items-center overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-[#2563eb] rounded-full blur-[150px] opacity-15 pointer-events-none z-0"></div>

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none"></div>

            <motion.div
                className="max-w-[1200px] w-full relative z-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="flex flex-col items-center text-center mb-16 md:mb-24 relative z-10">
                    <h2 className="font-display text-[3rem] md:text-[4.5rem] leading-[1.1] text-white mb-6">
                        Level up your fitness.
                    </h2>
                    <p className="text-[1.2rem] md:text-[1.5rem] text-gray-400 font-sans max-w-[600px]">
                        HitStart turns your daily workouts into an engaging, rewarding journey. Experience the ultimate gamified tracking.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-10">

                    {/* Box 1 (Wide) - Gamified Experience */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="col-span-1 md:col-span-7 bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col min-h-[450px] md:min-h-[550px] group"
                    >
                        <div className="relative z-20 md:w-[55%]">
                            <h3 className="text-white text-3xl md:text-4xl font-display mb-3">Gamified Experience</h3>
                            <p className="text-slate-300 text-lg font-sans">
                                Earn coins, XP, streaks, ranks, and badges with every workout—and redeem coins for discounts on plans.
                            </p>
                        </div>
                        <div className="absolute right-[-10%] md:right-[-5%] bottom-[-25%] md:bottom-[-35%] w-[75%] md:w-[50%] transition-transform duration-700 group-hover:translate-y-[-20px] z-10">
                            <Image
                                src="/screenshots/rewards/rewards1.JPG"
                                alt="Gamified Experience"
                                width={500}
                                height={1057}
                                className="rounded-[32px] shadow-2xl border border-white/10 rotate-[-4deg]"
                            />
                        </div>
                    </motion.div>

                    {/* Box 2 (Narrow) - Curated Plans */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="col-span-1 md:col-span-5 bg-gradient-to-br from-[#2e1065] to-[#170530] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col min-h-[450px] md:min-h-[550px] group"
                    >
                        <div className="relative z-20 max-w-[280px]">
                            <h3 className="text-white text-3xl md:text-4xl font-display mb-3">Curated Plans</h3>
                            <p className="text-purple-200/80 text-lg font-sans">
                                Guided workouts and meal plans tailored to your goals—complete with a built-in grocery list.
                            </p>
                        </div>
                        <div className="absolute right-[-20%] md:right-[-15%] top-[40%] md:top-[35%] w-[100%] md:w-[90%] transition-transform duration-700 group-hover:translate-y-[-20px] z-10">
                            <Image
                                src="/screenshots/meal/mealplan.JPG"
                                alt="Curated Plans"
                                width={500}
                                height={1057}
                                className="rounded-[32px] shadow-2xl border border-white/10 rotate-[3deg]"
                            />
                        </div>
                    </motion.div>

                    {/* Box 3 (Narrow) - Track Everything */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="col-span-1 md:col-span-5 bg-gradient-to-br from-[#064e3b] to-[#022c22] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col min-h-[450px] md:min-h-[550px] group"
                    >
                        <div className="relative z-20 max-w-[280px]">
                            <h3 className="text-white text-3xl md:text-4xl font-display mb-3">Track Everything</h3>
                            <p className="text-emerald-300/80 text-lg font-sans">
                                Track 7D, 15D &amp; 30D weight trends, daily hydration goals, and smart workout reminders.
                            </p>
                        </div>
                        <div className="absolute right-[-10%] md:right-[-40%] top-[40%] md:top-[10%] w-[100%] md:w-[90%] transition-transform duration-700 group-hover:translate-y-[-20px] z-10">
                            <Image
                                src="/screenshots/tracking/weight.JPG"
                                alt="Track Everything"
                                width={500}
                                height={1059}
                                className="rounded-[32px] shadow-2xl border border-white/10 rotate-[3deg]"
                            />
                        </div>
                    </motion.div>

                    {/* Box 4 (Wide) - Home & Roadmap */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="col-span-1 md:col-span-7 bg-gradient-to-br from-[#1e3a8a] to-[#0a192f] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] rounded-[32px] p-8 md:p-12 relative overflow-hidden flex flex-col min-h-[450px] md:min-h-[550px] group"
                    >
                        <div className="relative z-20 md:w-[55%]">
                            <h3 className="text-white text-3xl md:text-4xl font-display mb-3">Home &amp; Roadmap</h3>
                            <p className="text-blue-200/80 text-lg font-sans">
                                Stay on top of today&apos;s plan and watch your 6-week level roadmap unlock day by day.
                            </p>
                        </div>
                        <div className="absolute right-[-2%] bottom-[-15%] md:bottom-[-24%] flex gap-6 w-[100%] md:w-[75%] transition-transform duration-700 group-hover:translate-y-[-20px] z-10">
                            <div className="w-[50%] translate-y-16">
                                <Image
                                    src="/screenshots/home/home.JPG"
                                    alt="HitStart Home Dashboard"
                                    width={400}
                                    height={846}
                                    className="rounded-[32px] shadow-2xl border border-white/10"
                                />
                            </div>
                            <div className="w-[50%]">
                                <Image
                                    src="/screenshots/progress_map/progressmap.JPG"
                                    alt="HitStart Progress Roadmap"
                                    width={400}
                                    height={846}
                                    className="rounded-[32px] shadow-2xl border border-[#2563eb]/30"
                                />
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* CTA integrated directly into Features section */}
                <motion.div
                    id="cta"
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mt-24 md:mt-32 relative z-10 w-full max-w-[900px] mx-auto scroll-mt-16"
                >
                    <div className="flex flex-col items-center text-center mb-10">
                        <span className="text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold mb-3">
                            Get Started
                        </span>
                        <h3 className="font-display text-[2.2rem] md:text-[3.2rem] leading-[1.05] text-white">
                            Ready to start?
                        </h3>
                    </div>

                    {/* Glowing background */}
                    <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 blur-[80px] rounded-full z-0"></div>

                    {/* Glassmorphism Container */}
                    <div className="relative z-10 bg-[#0f172a]/40 backdrop-blur-xl border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.5)] rounded-[40px] p-10 md:p-14 flex flex-col items-center text-center">

                        <p className="text-[20px] md:text-[26px] font-display text-white max-w-[500px] mb-2">
                            Get HitStart for iOS and Android today.
                        </p>

                        <div className="flex gap-[16px] md:gap-[24px] justify-center flex-col md:flex-row items-center mt-10 md:mt-12 relative w-full">
                            <a href="#" onClick={handleDownloadClick} className="flex items-center justify-center gap-[16px] w-full md:w-[280px] h-[64px] md:h-[72px] rounded-[24px] bg-white text-black transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                                <IoLogoApple size={34} />
                                <div className="flex flex-col items-start translate-y-[1px]">
                                    <span className="text-[10px] font-semibold leading-none tracking-wider uppercase text-gray-500 mb-1">Download on the</span>
                                    <span className="text-[20px] font-bold leading-none tracking-tight">App Store</span>
                                </div>
                            </a>
                            <a href="#" onClick={handleDownloadClick} className="flex items-center justify-center gap-[16px] w-full md:w-[280px] h-[64px] md:h-[72px] rounded-[24px] bg-[#030303] text-white border border-white/20 transition-all duration-300 hover:scale-[1.03] hover:bg-white/10 hover:border-white/40 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                                <IoLogoGooglePlaystore size={30} />
                                <div className="flex flex-col items-start translate-y-[1px]">
                                    <span className="text-[10px] font-semibold leading-none tracking-wider uppercase text-gray-400 mb-1">Get it on</span>
                                    <span className="text-[20px] font-bold leading-none tracking-tight">Google Play</span>
                                </div>
                            </a>

                            {/* Animated Notification Popup */}
                            <AnimatePresence>
                                {showNotification && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                        className="absolute -bottom-[90px] bg-white text-black px-6 py-4 rounded-full shadow-[0_20px_40px_rgb(0,0,0,0.2)] border border-gray-100 flex items-center gap-3 z-50"
                                    >
                                        <div className="bg-blue-600/10 text-blue-600 p-2 rounded-full">
                                            <IoInformationCircle size={24} />
                                        </div>
                                        <span className="font-semibold text-[1.1rem]">We're coming soon! ✨</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>

                {/* Interactive Tabbed Showcase for All 16 App Screens */}
                <AppShowcase />
            </motion.div>
        </section>
    );
}
