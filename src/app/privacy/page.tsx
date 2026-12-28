import React from "react";
import Link from "next/link";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen pt-32 pb-16 px-6 max-w-4xl mx-auto flex flex-col gap-8 text-white font-sans">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-[#ccc] text-sm -mt-6">Last Updated: 28 Dec, 2026</p>

            <div className="prose prose-invert prose-lg max-w-none text-[#e0e0e0]">
                <p>
                    HitStart (“we”, “our”, or “us”) operate the HitStart mobile application (“App”). This Privacy Policy explains how we collect, use, and protect your information when you use our App.
                </p>
                <p>
                    By using HitStart, you agree to the practices described in this Privacy Policy.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">1. Information We Collect</h2>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">1.1 Personal Information</h3>
                <p>We may collect the following information when you create or use your account:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Profile details</li>
                </ul>
                <p className="text-sm text-[#ccc] italic">Source: Supabase Authentication (Google Sign-In &amp; Sign in with Apple)</p>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">1.2 Health & Fitness Data</h3>
                <p>The App may collect fitness-related information, including:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Weight and body metrics</li>
                    <li>Water and hydration tracking</li>
                    <li>Meal and nutrition plan tracking</li>
                    <li>Progress tracking and insights</li>
                    <li>Workout and activity completion data</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">1.3 Purchases & Gamification Data</h3>
                <p>To support plan unlocks and rewards, we store:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>XP, streaks, levels, ranks, badges, and coin balance/transactions</li>
                    <li>Workout and meal plan purchase history and entitlement status</li>
                    <li>Account deletion requests submitted by you</li>
                </ul>
                <p className="text-sm text-[#ccc] italic">In-app payments are processed securely by the Apple App Store / Google Play and managed via RevenueCat. We do not collect or store your raw payment card details.</p>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">1.4 Automatically Collected Information</h3>
                <p>We may automatically collect:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Device information</li>
                    <li>IP address</li>
                    <li>Usage data</li>
                    <li>Crash logs</li>
                    <li>Analytics events</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">2. How We Use Your Information</h2>
                <p>We use the collected data to:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Create and manage your account</li>
                    <li>Track your fitness progress</li>
                    <li>Improve user experience</li>
                    <li>Provide insights and analytics</li>
                    <li>Send workout reminders, streak alerts, and app updates</li>
                    <li>Ensure security and prevent misuse</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">3. Data Storage & Security</h2>
                <p>Your data is securely stored using:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Supabase (database & authentication)</li>
                    <li>FlutterFlow services</li>
                    <li>Industry-standard encryption and access controls</li>
                </ul>
                <p>Although we follow best practices, no system is 100% secure.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">4. Sharing of Your Information</h2>
                <p>We do not sell your personal data.</p>
                <p>We may share information with:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Service providers (e.g., Supabase, RevenueCat, Apple App Store / Google Play)</li>
                    <li>Analytics tools</li>
                </ul>
                <p>Only to the extent required to operate the App.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">5. Children’s Privacy</h2>
                <p>HitStart is intended solely for users aged <strong>18 and older</strong>.</p>
                <p>We do not knowingly collect, track, or process personal data from anyone under 18 years of age. If we become aware that personal data of a minor has been collected, we will promptly delete it.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">6. Your Rights</h2>
                <p>Depending on your region (including India’s Digital Personal Data Protection Act, 2023), you may request:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Access to your personal data</li>
                    <li>Correction or updating of inaccurate data</li>
                    <li>Erasure / deletion of your account and data</li>
                    <li>Withdrawal of consent (as easily as it was given)</li>
                    <li>Export / portability of your data</li>
                    <li>Grievance redressal regarding how your data is handled</li>
                </ul>
                <p>
                    You can request account deletion directly within the App settings, via our{" "}
                    <Link href="/delete-account" className="text-blue-400 hover:underline">
                        Delete Account page
                    </Link>
                    , or by emailing <a href="mailto:support@hitstart.in" className="text-primary hover:underline">support@hitstart.in</a>.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">7. Retention &amp; Deletion Timeline</h2>
                <p>We retain personal data only as long as necessary to:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Operate and maintain your HitStart account and features</li>
                    <li>Comply with tax, accounting, or other legal obligations</li>
                    <li>Resolve disputes and prevent fraud or misuse</li>
                </ul>
                <p>
                    You may request account deletion at any time. Verified deletion requests are permanently completed within <strong>30 days</strong>, except for limited transaction or legal records that we are required by law to retain.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">8. Third-Party Services</h2>
                <p>HitStart may integrate third-party tools, including:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Supabase</li>
                    <li>RevenueCat</li>
                    <li>Apple App Store / Google Play Billing</li>
                    <li>Google Sign-In &amp; Sign in with Apple</li>
                    <li>Analytics services</li>
                    <li>Cloud hosting</li>
                </ul>
                <p>These services handle data via their own policies.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">9. International Users (GDPR &amp; CCPA)</h2>
                <p>
                    If you access HitStart from outside India, your data may be processed on servers operated by our service providers (such as Supabase and RevenueCat) in jurisdictions outside your country. Where applicable under the EU/UK GDPR, we process health and fitness data on the basis of your explicit consent, and you have the right to lodge a complaint with your local supervisory authority. For California residents (CCPA/CPRA), we do not sell or share personal information for cross-context behavioral advertising.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">10. Changes to This Policy</h2>
                <p>We may update this Privacy Policy. Changes will be reflected with a new “Last Updated” date.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">11. Grievance Officer &amp; Contact Us</h2>
                <p>For questions about privacy, exercising your data rights, or registering a grievance under India’s DPDP Act, 2023, please contact our Grievance Officer (we aim to respond within 30 days):</p>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl mt-4">
                    <ul className="space-y-3 m-0 p-0 list-none">
                        <li><strong>Grievance Officer / Legal Entity:</strong> PHU TSHERING BHUTIA</li>
                        <li><strong>Telephone No:</strong> +91-9239045109</li>
                        <li><strong>E-Mail ID:</strong> <a href="mailto:support@hitstart.in" className="text-primary hover:underline font-medium">support@hitstart.in</a></li>
                        <li><strong>Operational Address:</strong> Kyongsha, Gyalshing West Sikkim SIKKIM 737111, India</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
