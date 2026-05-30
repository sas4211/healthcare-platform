'use client';

import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicy() {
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
          <span className="px-3 py-1 rounded-full text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-extrabold uppercase tracking-widest">
            HIPAA Compliant Security
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            HIPAA & Patient <span className="text-gradient-purple-cyan font-black">Privacy Policy</span>
          </h1>
          <p className="text-xs text-gray-500">
            Last Updated: May 30, 2026 • Federal HIPAA Standards Compliant
          </p>
        </header>

        {/* Content Body */}
        <section className="glass-premium rounded-3xl p-8 md:p-10 space-y-8 bg-obsidian-card border border-white/[0.08] text-sm text-gray-300 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              1. Our Clinical Privacy Commitment
            </h2>
            <p>
              At AMBNIS, we understand that medical privacy is the foundation of trustworthy care. All personal health records, clinical survey evaluations, and communication transactions made on our telemedicine platform are protected in full accordance with federal HIPAA (Health Insurance Portability and Accountability Act) standards.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              2. Protected Health Information (PHI) We Collect
            </h2>
            <p>
              To check eligibility and custom compound your metabolic plan, our independent licensed providers collect the following records:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>Biometrics including weight, height, state residency, and physical health history.</li>
              <li>Underlying medical conditions (e.g. Type 2 Diabetes, High Blood Pressure, thyroid history).</li>
              <li>Virtual clinical logs, provider evaluations, dosage records, and support messages.</li>
              <li>Billing addresses and encrypted credit card tokens (fully compliant with PCI DSS regulations).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              3. Data Security & Encryption Standards
            </h2>
            <p>
              We implement comprehensive physical, administrative, and technical guardrails to protect your health records:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>End-to-End Encryption:</strong> All client data is encrypted in transit using SSL/TLS protocols and at rest with secure 256-bit AES database encryptions.</li>
              <li><strong>Controlled Physician Access:</strong> Access to clinical records is restricted strictly to your state-licensed physician and partner pharmacists who process your prescriptions.</li>
              <li><strong>Audited Transactions:</strong> We execute secure clinical log audits to monitor all database entries and ensure zero commercial leaks.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              4. When Data is Disclosed
            </h2>
            <p>
              Your Protected Health Information (PHI) is shared exclusively to facilitate treatment:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>With your state-assigned licensed physician to conduct telehealth evaluations.</li>
              <li>With our partner accredited compounding pharmacies to dispense, compound, and ship custom refrigerated GLP-1 medications.</li>
              <li>We strictly guarantee that your clinical data is **never sold or rented** to any commercial marketing organizations.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              5. Your Legal Rights Under HIPAA
            </h2>
            <p>
              As an AMBNIS patient, you maintain complete legal authority over your medical data:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>Record Access:</strong> You may request complete electronic copies of your telehealth charts and medical records at any time.</li>
              <li><strong>Amendment Authority:</strong> You may request updates or corrections to any historical vitals or records in your profile.</li>
              <li><strong>Disclosure Accounting:</strong> You have the right to request a complete log detailing when and where your PHI has been processed.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              6. Contact Our Compliance Office
            </h2>
            <p>
              For legal inquiries, data amendment requests, or security concerns, please contact our chief compliance officer at: 
              <span className="text-primary font-semibold block mt-1">compliance@ambnis.com</span>
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
