import React from "react";

export default function CancellationRefundPage() {
    return (
        <main className="min-h-screen pt-32 pb-16 px-6 max-w-4xl mx-auto flex flex-col gap-8 text-white font-sans">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Cancellation & Refund Policy</h1>
            <p className="text-[#ccc] text-sm -mt-6">Last Updated: 28 Dec, 2026</p>

            <div className="prose prose-invert prose-lg max-w-none text-[#e0e0e0]">
                <p>
                    This Cancellation and Refund Policy (&quot;Policy&quot;) governs the cancellation and refund rules for digital fitness plans and in-app purchases provided by HitStart (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) through our mobile application and website.
                </p>
                <p>
                    By purchasing a workout plan, meal plan, or other digital service in HitStart, you agree to the terms outlined below:
                </p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">1. PURCHASES &amp; CANCELLATION POLICY</h2>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">In-App Purchases (Apple App Store &amp; Google Play):</h3>
                <p>Purchases of workout and meal plans in HitStart are processed through the Apple App Store or Google Play (managed via RevenueCat). One-time plan unlocks do not auto-renew and cannot be cancelled after access is granted.</p>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Recurring Subscriptions (If Applicable):</h3>
                <p>If you hold an active auto-renewing subscription, you may cancel it at any time through your Apple App Store or Google Play account settings at least 24 hours before the next scheduled billing date. You will retain access until the end of the current paid period.</p>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Coin Discounts:</h3>
                <p>In-app coins redeemed toward eligible plan discounts have no cash value and are non-refundable once applied to a completed purchase.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">2. REFUND POLICY</h2>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Digital Service Nature:</h3>
                <p>Because our services consist of digital workout and meal plans that are unlocked immediately upon purchase, we generally follow a &quot;No Refund&quot; policy.</p>

                <h3 className="text-xl font-medium mt-6 mb-3 text-white">Store-Managed Refunds:</h3>
                <p>All billing and refunds for in-app purchases are handled directly by Apple or Google in accordance with their respective store policies. Except as expressly provided in this Policy or required by applicable law, all sales are final.</p>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">3. EXCEPTIONS (REFUND ELIGIBILITY)</h2>
                <p>Refunds will only be processed under the following specific circumstances:</p>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li><strong>Duplicate Payments:</strong> If you were charged twice for the same subscription due to a technical glitch.</li>
                    <li><strong>Technical Failure:</strong> If a verified technical defect on our end prevents you from accessing the service for more than 7 consecutive working days.</li>
                    <li><strong>Unauthorized Transaction:</strong> If you can prove that the transaction was made fraudulently without your consent.</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">4. REFUND PROCESSING</h2>
                <ul className="list-disc pl-6 space-y-1 my-4">
                    <li>All approved refunds are processed by the Apple App Store or Google Play back to the original payment method used during the purchase.</li>
                    <li>Refund timelines are governed by Apple, Google, and your financial institution (typically 5–7 working days once initiated).</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-10 mb-4 text-white">5. CONTACT US</h2>
                <p>For any questions regarding cancellations or refunds, please contact us:</p>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl mt-4">
                    <ul className="space-y-3 m-0 p-0 list-none">
                        <li><strong>Merchant Legal Entity Name:</strong> HITSTART</li>
                        <li><strong>Telephone No:</strong> +91-9239045109</li>
                        <li><strong>E-Mail ID:</strong> <a href="mailto:support@hitstart.in" className="text-primary hover:underline font-medium">support@hitstart.in</a></li>
                        <li><strong>Operational Address:</strong> GYALSHING, SIKKIM 737111</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
