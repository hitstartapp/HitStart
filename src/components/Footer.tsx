"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { IoLogoInstagram, IoLogoFacebook, IoLogoTwitter } from "react-icons/io5";

export default function Footer() {
    return (
        <footer className="relative bg-[#050505] text-white pt-20 pb-12 px-6 md:px-16 border-t border-white/10 overflow-hidden font-sans">
            <div className="max-w-[1200px] mx-auto relative z-10">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
                    {/* Brand Column */}
                    <div className="md:col-span-2 flex flex-col items-start gap-4">
                        <Link href="#" className="flex items-center gap-3 text-2xl font-display font-bold">
                            <Image src="/appicon.png" alt="HitStart Icon" width={36} height={36} className="object-contain" />
                            HitStart
                        </Link>
                        <p className="text-gray-400 text-sm max-w-[320px]">
                            Leveling up your daily fitness and wellness routine through gamified tracking and curated plans.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                                <IoLogoInstagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                                <IoLogoTwitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                                <IoLogoFacebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex flex-col gap-3 text-sm">
                        <span className="font-bold text-white uppercase text-xs tracking-wider mb-1">Product</span>
                        <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
                        <a href="#explore" className="text-gray-400 hover:text-white transition-colors">Explore App</a>
                        <a href="#cta" className="text-gray-400 hover:text-white transition-colors">Download App</a>
                    </div>

                    {/* Contact & Legal */}
                    <div className="flex flex-col gap-3 text-sm">
                        <span className="font-bold text-white uppercase text-xs tracking-wider mb-1">Contact & Legal</span>
                        <a href="mailto:support@hitstart.in" className="text-gray-400 hover:text-white transition-colors">support@hitstart.in</a>
                        <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/cancellation-refund" className="text-gray-400 hover:text-white transition-colors">Cancellation &amp; Refund</Link>
                        <Link href="/delete-account" className="text-gray-400 hover:text-white transition-colors">Delete Account</Link>
                    </div>
                </div>

                {/* Bottom Statement & Copyright */}
                <div className="pt-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <motion.h2
                        className="font-display text-[10vw] md:text-[6vw] leading-[0.9] text-white tracking-tight"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        Transforming health.
                    </motion.h2>

                    <div className="text-xs text-gray-500 font-sans whitespace-nowrap">
                        © 2026 HitStart. All Rights Reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
