"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    IoChevronBack,
    IoChevronForward,
    IoHome,
    IoMap,
    IoBarbell,
    IoRestaurant,
    IoAnalytics,
    IoTrophy,
} from "react-icons/io5";

type ScreenItem = {
    src: string;
    label: string;
    description: string;
};

type ShowcaseTab = {
    id: string;
    label: string;
    icon: React.ReactNode;
    headline: string;
    summary: string;
    screens: ScreenItem[];
};

const SHOWCASE_TABS: ShowcaseTab[] = [
    {
        id: "home",
        label: "Home",
        icon: <IoHome size={16} />,
        headline: "Your daily command center.",
        summary: "See today's workout, level progress, streaks, coins, XP, hydration, and weight at a glance.",
        screens: [
            {
                src: "/screenshots/home/home.JPG",
                label: "Daily Dashboard",
                description: "Quick access to today's plan, streak status, hydration counter, and weight log.",
            },
        ],
    },
    {
        id: "roadmap",
        label: "Roadmap",
        icon: <IoMap size={16} />,
        headline: "Structured week by week.",
        summary: "Follow a clear 6-week level roadmap so you always know what's completed and what's next.",
        screens: [
            {
                src: "/screenshots/progress_map/progressmap.JPG",
                label: "Progress Roadmap",
                description: "Unlock each week as you complete sessions and watch your level percentage climb.",
            },
        ],
    },
    {
        id: "workouts",
        label: "Workouts",
        icon: <IoBarbell size={16} />,
        headline: "Guided from warm-up to finish.",
        summary: "Preview today's lineup, track sets and reps, use built-in rest & hold timers, and claim rewards when done.",
        screens: [
            {
                src: "/screenshots/workouts/workoutlist1.JPG",
                label: "Today's Lineup",
                description: "See estimated duration, exercise count, total sets, and jump straight into your session.",
            },
            {
                src: "/screenshots/workouts/workout1.JPG",
                label: "Exercise Guidance",
                description: "Clear exercise visuals, form tips, rep targets, and set progress tracking.",
            },
            {
                src: "/screenshots/workouts/workout2.JPG",
                label: "Smart Rest Timer",
                description: "Auto-advancing rest countdown with +15s, Skip Rest, and a preview of what's up next.",
            },
            {
                src: "/screenshots/workouts/workout3.JPG",
                label: "Focused Form View",
                description: "Step through every exercise distraction-free with quick tips whenever you need them.",
            },
            {
                src: "/screenshots/workouts/workout4.JPG",
                label: "Timed Holds",
                description: "Built-in countdown timer for holds like planks with instant finish controls.",
            },
            {
                src: "/screenshots/workouts/workout5.JPG",
                label: "Session Complete",
                description: "Review completed exercises, sets, and duration—then claim your XP, coins, and streak.",
            },
            {
                src: "/screenshots/workouts/workoutlist2.JPG",
                label: "Daily Wrap-Up",
                description: "Confirmation that your session is logged and your streak is safe for the day.",
            },
        ],
    },
    {
        id: "meals",
        label: "Meals",
        icon: <IoRestaurant size={16} />,
        headline: "Simple nutrition & groceries.",
        summary: "Follow calorie-matched daily meal options and check off ingredients with the built-in grocery list.",
        screens: [
            {
                src: "/screenshots/meal/mealplan.JPG",
                label: "Daily Meal Plan",
                description: "Flexible meal options, calorie targets, and one-tap check-offs throughout your day.",
            },
            {
                src: "/screenshots/meal/grocerylist.JPG",
                label: "Smart Grocery List",
                description: "Everything you need for your plan organized into a clean, checkable shopping list.",
            },
        ],
    },
    {
        id: "tracking",
        label: "Tracking",
        icon: <IoAnalytics size={16} />,
        headline: "Trends that keep you honest.",
        summary: "Inspect weight changes across 7D, 15D, and 30D windows and customize your daily hydration goal.",
        screens: [
            {
                src: "/screenshots/tracking/weight.JPG",
                label: "Weight Insights",
                description: "Interactive 7D / 15D / 30D trend graph with average, lowest, highest, and recent entries.",
            },
            {
                src: "/screenshots/tracking/hydration.JPG",
                label: "Hydration Goals",
                description: "Customize your cup size (200ml–500ml) and daily target in seconds.",
            },
        ],
    },
    {
        id: "rewards",
        label: "Rewards",
        icon: <IoTrophy size={16} />,
        headline: "Consistency pays off.",
        summary: "Earn XP, coins, and streaks after every workout, rank up, unlock badges, and share your progress.",
        screens: [
            {
                src: "/screenshots/rewards/rewards1.JPG",
                label: "Rewards Celebration",
                description: "Instant feedback showing the XP, coins, and streak you earned from your session.",
            },
            {
                src: "/screenshots/rewards/rewards2.JPG",
                label: "Rank & Bonus Progress",
                description: "Track your journey to the next rank and unlock Weekly Fire bonus rewards.",
            },
            {
                src: "/screenshots/rewards/profile.JPG",
                label: "Profile & Badges",
                description: "Showcase your current rank, level progress, lifetime stats, earned badges, and share card.",
            },
        ],
    },
];

export default function AppShowcase() {
    const [activeTabId, setActiveTabId] = useState<string>("home");
    const [slideIndex, setSlideIndex] = useState<number>(0);

    const activeTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) ?? SHOWCASE_TABS[0];
    const currentScreen = activeTab.screens[slideIndex] ?? activeTab.screens[0];
    const hasMultiple = activeTab.screens.length > 1;

    const handleTabChange = (tabId: string) => {
        setActiveTabId(tabId);
        setSlideIndex(0);
    };

    const handlePrev = () => {
        setSlideIndex((prev) => (prev === 0 ? activeTab.screens.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setSlideIndex((prev) => (prev === activeTab.screens.length - 1 ? 0 : prev + 1));
    };

    return (
        <motion.div
            id="explore"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-24 md:mt-32 relative z-10 w-full scroll-mt-16"
        >
            <div className="flex flex-col items-center text-center mb-10">
                <span className="text-xs uppercase tracking-[0.2em] text-blue-400 font-semibold mb-3">
                    Inside HitStart
                </span>
                <h3 className="font-display text-[2.2rem] md:text-[3.2rem] leading-[1.05] text-white mb-4">
                    Explore the app.
                </h3>
                <p className="text-gray-400 font-sans text-base md:text-lg max-w-[520px]">
                    Click through every core flow—from your morning dashboard to guided workouts, meal prep, and rewards.
                </p>
            </div>

            {/* Pill Tabs */}
            <div
                role="tablist"
                aria-label="App screen categories"
                className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10"
            >
                {SHOWCASE_TABS.map((tab) => {
                    const isActive = tab.id === activeTabId;
                    return (
                        <button
                            key={tab.id}
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleTabChange(tab.id)}
                            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                                isActive
                                    ? "bg-[#2563eb] text-white border-[#3b82f6] shadow-[0_0_25px_rgba(37,99,235,0.45)]"
                                    : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:text-white"
                            }`}
                        >
                            {tab.icon}
                            <span>{tab.label}</span>
                            {tab.screens.length > 1 && (
                                <span
                                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                                        isActive ? "bg-white/20 text-white" : "bg-white/10 text-gray-400"
                                    }`}
                                >
                                    {tab.screens.length}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Showcase Panel */}
            <div className="bg-[#0f172a]/50 backdrop-blur-xl border border-white/10 rounded-[36px] p-6 sm:p-10 md:p-14 shadow-[0_0_80px_rgba(0,0,0,0.45)]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
                    {/* Left Copy & Screen Controls */}
                    <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${activeTab.id}-copy`}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.28, ease: "easeOut" }}
                                className="w-full"
                            >
                                <h4 className="font-display text-3xl md:text-4xl text-white mb-4 leading-tight">
                                    {activeTab.headline}
                                </h4>
                                <p className="text-slate-300 font-sans text-base md:text-lg leading-relaxed mb-8 max-w-[460px] mx-auto md:mx-0">
                                    {activeTab.summary}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Current Screen Caption */}
                        <div className="w-full max-w-[460px] bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
                            <div className="flex items-center justify-between gap-4 mb-1.5">
                                <span className="text-white font-semibold text-base">
                                    {currentScreen.label}
                                </span>
                                {hasMultiple && (
                                    <span className="text-xs font-mono text-gray-400">
                                        {slideIndex + 1} / {activeTab.screens.length}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {currentScreen.description}
                            </p>
                        </div>

                        {/* Carousel Controls */}
                        {hasMultiple && (
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    aria-label="Previous screen"
                                    className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                                >
                                    <IoChevronBack size={20} />
                                </button>
                                <div className="flex items-center gap-2">
                                    {activeTab.screens.map((screen, idx) => (
                                        <button
                                            key={screen.src}
                                            type="button"
                                            onClick={() => setSlideIndex(idx)}
                                            aria-label={`View ${screen.label}`}
                                            className={`h-2 rounded-full transition-all duration-300 ${
                                                idx === slideIndex
                                                    ? "w-7 bg-[#2563eb]"
                                                    : "w-2 bg-white/25 hover:bg-white/50"
                                            }`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    aria-label="Next screen"
                                    className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                                >
                                    <IoChevronForward size={20} />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right Phone Preview */}
                    <div className="md:col-span-6 flex justify-center order-1 md:order-2">
                        <div className="relative w-[240px] sm:w-[270px] md:w-[290px] aspect-[1440/3045] rounded-[36px] p-[8px] bg-[#0a0f1c] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                            {/* Subtle Glow */}
                            <div className="absolute -inset-4 bg-blue-600/15 blur-2xl rounded-[48px] -z-10 pointer-events-none" />
                            <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-white">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentScreen.src}
                                        initial={{ opacity: 0, x: 18, scale: 0.98 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -18, scale: 0.98 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="relative w-full h-full"
                                    >
                                        <Image
                                            src={currentScreen.src}
                                            alt={currentScreen.label}
                                            fill
                                            sizes="(max-width: 768px) 270px, 290px"
                                            className="object-cover object-top"
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
