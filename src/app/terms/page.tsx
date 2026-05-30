'use client';

import React from 'react';
import Link from 'next/link';

export default function TermsOfService() {
  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Background soft ambient glowing lights */}
      <div className="radial-aura aura-cyan -top-20 right-10" />
      <div className="radial-aura aura-purple bottom-40 -left-20" />

      <div className="mx-auto max-w-4xl px-6 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <nav className="pt-4">
          <Link href="/" className="text-xs font-semibold text-gray-400 hover:text-white transition-colors">
            ← Back to Home
          </Link>
        </nav>

        {/* Page Header */}
        <header className="space-y-4">
          <span className="px-3 py-1 rounded-full text-[9px] bg-primary/10 text-primary border border-primary/20 font-extrabold uppercase tracking-widest">
            Clinical Agreement
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Telehealth <span className="text-gradient-purple-cyan font-black">Terms of Service</span>
          </h1>
          <p className="text-xs text-gray-500">
            Last Updated: May 30, 2026 • Legal Binding Telehealth Contract
          </p>
        </header>

        {/* Content Body */}
        <section className="glass-premium rounded-3xl p-8 md:p-10 space-y-8 bg-obsidian-card border border-white/[0.08] text-sm text-gray-300 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              1. Platform Scope & Clinical Relationships
            </h2>
            <p>
              AMBNIS acts as a technology intermediary platform connecting individuals with independent, board-certified medical practitioners. AMBNIS is not a clinic, medical provider, or pharmacy, and does not render direct clinical diagnoses. Medical decisions, prescription protocols, and compounding choices are established solely by the independent physicians on our panel.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              2. Intake Eligibility & Truthfulness
            </h2>
            <p>
              By completing our clinical eligibility surveys, you agree that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>You are at least 18 years of age and reside in the state selected.</li>
              <li>You will provide complete, honest, and accurate measurements (weight, height, and medical history).</li>
              <li>You understand that misrepresentation of clinical health metrics to bypass provider checks poses significant health risks.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              3. Telemedicine Consent & Limitations
            </h2>
            <p>
              Telehealth visits rely on secure video visits, text chats, and electronic medical logs. You recognize that virtual evaluations do not substitute for comprehensive face-to-face primary care. Independent doctors determine at their own clinical discretion if a candidate meets GLP-1 compounding parameters or if they require an in-person cardiometabolic specialist checkup.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              4. Compounding Pharmacy Protocols
            </h2>
            <p>
              All GLP-1 medications are sourced from independent, state-accredited, FDA-registered compounding pharmacies. These medications are custom-prepared for each individual patient according to their state-licensed doctor&rsquo;s instructions. Compounded drugs are not FDA-approved and do not undergo FDA pre-market reviews.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              5. Subscription Scheduling & Payment Billing
            </h2>
            <p>
              Our programs are cash-pay clinical subscriptions billed directly to your payment method on a monthly recurring basis (starting at $119/mo for Semaglutide, $219/mo for Tirzepatide).
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>Billing Frequency:</strong> Charged automatically every 30 days.</li>
              <li><strong>Cancellation Window:</strong> You can cancel your subscription at any time by messaging support at least 5 business days prior to your monthly refill shipping date.</li>
              <li><strong>Pharmacy Orders:</strong> Once a prescription is prepared and shipped by the compounding pharmacy, the fee is non-refundable.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              6. Dispute Resolution & Governing Law
            </h2>
            <p>
              These Terms of Service, clinical agreements, and platform usages are governed by local telemedicine jurisdiction in accordance with regional regulations. Any disputes shall be handled through binding legal arbitration.
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
