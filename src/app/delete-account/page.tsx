import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Delete Account — HitStart",
    description: "Request deletion of your HitStart account and associated personal data.",
};

export default function DeleteAccountPage() {
    const mailtoHref =
        "mailto:support@hitstart.in?subject=Account%20Deletion%20Request%20%E2%80%93%20HitStart&body=Hello%20HitStart%20Team%2C%0A%0APlease%20delete%20my%20HitStart%20account%20and%20associated%20personal%20data.%0A%0ARegistered%20email%20address%3A%20%0ASign-in%20method%20(Google%20%2F%20Apple)%3A%20%0A";

    return (
        <main className="min-h-screen pt-32 pb-16 px-6 max-w-4xl mx-auto flex flex-col gap-8 text-white font-sans">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Delete Account</h1>
            <p className="text-[#ccc] text-sm -mt-6">
                HitStart &middot; Developer: PHU TSHERING BHUTIA &middot; Last Updated: 28 Dec, 2026
            </p>

            <div className="prose prose-invert prose-lg max-w-none text-[#e0e0e0]">
                <p>
                    You can request permanent deletion of your <strong>HitStart</strong> account and associated personal data at any time—either directly inside the app or from this page without reinstalling or signing back in.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">Option 1: Delete Inside the App</h2>
                <ol className="list-decimal pl-6 space-y-2 my-4">
                    <li>Open the <strong>HitStart</strong> app.</li>
                    <li>Go to the <strong>Profile</strong> tab.</li>
                    <li>Tap the <strong>Settings</strong> gear icon in the top-right corner.</li>
                    <li>Select <strong>Delete Account</strong> and confirm your request.</li>
                </ol>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">Option 2: Request Deletion via Email (No App Required)</h2>
                <p>
                    If you have uninstalled HitStart or cannot access the app, send a deletion request from the <strong>email address associated with your HitStart account</strong>:
                </p>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl my-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <p className="m-0 text-white font-semibold">support@hitstart.in</p>
                        <p className="m-0 text-sm text-[#ccc]">Subject: Account Deletion Request – HitStart</p>
                    </div>
                    <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-[#2563eb] text-white font-semibold text-sm hover:bg-[#1d4ed8] transition-colors whitespace-nowrap no-underline"
                    >
                        Send Deletion Request
                    </a>
                </div>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">What Data Is Deleted vs. Retained</h2>
                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Permanently Deleted</h3>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Account profile and authentication details (name, email address, profile preferences)</li>
                    <li>Health and fitness logs (weight entries, body metrics, hydration logs, workout and meal tracking history)</li>
                    <li>Gamification data (XP, streaks, levels, ranks, badges, and coin balance)</li>
                </ul>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Retained Only Where Legally Required</h3>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>Financial, invoicing, or transaction records that must be retained for tax, accounting, or legal compliance</li>
                    <li>Purchase records independently maintained by the Apple App Store or Google Play under their own policies</li>
                    <li>Basic request logs confirming your account deletion was completed (for audit and security purposes)</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">Processing Timeline</h2>
                <p>
                    Account deletion requests are processed and permanently completed within <strong>30 days</strong> of verification. Once deleted, your account and data cannot be recovered.
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">Note on App Store &amp; Play Store Billing</h2>
                <p>
                    Deleting your HitStart account does not automatically cancel an active subscription or issue a refund for purchases processed through the Apple App Store or Google Play. Please manage subscriptions or refund requests directly in your Apple or Google account settings. See our{" "}
                    <Link href="/cancellation-refund" className="text-blue-400 hover:underline">
                        Cancellation &amp; Refund Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-blue-400 hover:underline">
                        Privacy Policy
                    </Link>{" "}
                    for details.
                </p>
            </div>
        </main>
    );
}
