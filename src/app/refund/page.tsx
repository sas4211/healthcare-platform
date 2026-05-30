'use client';

import React from 'react';
import Link from 'next/link';

export default function RefundPolicy() {
  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Background soft ambient glowing lights */}
      <div className="radial-aura aura-purple -top-20 right-10" />
      <div className="radial-aura aura-cyan bottom-40 -left-20" />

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
            Billing Safeguard
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Patient Refund <span className="text-gradient-purple-cyan font-black">Policy</span>
          </h1>
          <p className="text-xs text-gray-500">
            Last Updated: May 30, 2026 • Transparent Patient Billing Safeguards
          </p>
        </header>

        {/* Content Body */}
        <section className="glass-premium rounded-3xl p-8 md:p-10 space-y-8 bg-obsidian-card border border-white/[0.08] text-sm text-gray-300 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              1. Medical Consultation Fee Refund
            </h2>
            <p>
              Your initial clinical assessment visit is a one-time fee of $49.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>If Medically Ineligible:</strong> If our state-licensed physician reviews your metrics and determines that you are not medically eligible for GLP-1 compounded treatments, your $49 visit fee is **100% refunded** immediately.</li>
              <li><strong>Completed Consultations:</strong> Once your assigned physician reviews your data, establishes clinical guidelines, and issues a treatment prescription, the consultation fee is non-refundable.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              2. Compounded Pharmacy Sourced Shipments
            </h2>
            <p>
              Accredited compounding pharmacies prepare each patient&rsquo;s Semaglutide or Tirzepatide vial individually based on custom medical dosing schedules.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>Federal Restrictions:</strong> Under federal healthcare and pharmacy guidelines, pharmacies are strictly prohibited from accepting returned prescription items.</li>
              <li><strong>Non-Returnable:</strong> Once a custom vial is prepared and leaves the compounding pharmacy facility, the order is **non-returnable and non-refundable**.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              3. Subscription Cancellation Refill Windows
            </h2>
            <p>
              AMBNIS runs on a monthly clinical cycle. To avoid unwanted charges:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>Refill Pauses:</strong> You must request a pause, dosage adjustment, or cancellation at least **5 business days prior** to your monthly auto-billing date.</li>
              <li><strong>Post-Billing Changes:</strong> Refill requests submitted after payment processing has been executed by the compounding pharmacy are locked and cannot be cancelled or refunded.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              4. Compromised or Damaged Shipments
            </h2>
            <p>
              We guarantee cold-chain shipment safety. If your insulated box arrives:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>Physically damaged, cracked, or leaking.</li>
              <li>Fully melted with ice packs warm to the touch due to courier transit delays.</li>
              <li>Please email photos of the package within 24 hours of delivery. We will issue a **100% free expedited replacement shipment** immediately.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              5. Submitting Billing & Refund Inquiries
            </h2>
            <p>
              To check billing logs, file replacement requests, or request consult refunds, please message your support advocate directly or email:
              <span className="text-primary font-semibold block mt-1">support@ambnis.com</span>
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
