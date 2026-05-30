'use client';

import React from 'react';
import Link from 'next/link';

export default function InformedConsent() {
  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Background soft ambient glowing lights */}
      <div className="radial-aura aura-pink -top-20 right-10" />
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
          <span className="px-3 py-1 rounded-full text-[9px] bg-accent/10 text-accent border border-accent/20 font-extrabold uppercase tracking-widest">
            Medical Informed Consent
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Compounded Medication <span className="text-gradient-purple-cyan font-black">Informed Consent</span>
          </h1>
          <p className="text-xs text-gray-500">
            Last Updated: May 30, 2026 • Electronic Signature Informed Disclosure
          </p>
        </header>

        {/* Content Body */}
        <section className="glass-premium rounded-3xl p-8 md:p-10 space-y-8 bg-obsidian-card border border-white/[0.08] text-sm text-gray-300 leading-relaxed">
          
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              1. Telemedicine Clinical Evaluation Consent
            </h2>
            <p>
              By agreeing to undergo medical checkups on our platform, you consent to receive virtual healthcare services. These virtual assessments rely on asynchronous clinical questionnaire data, uploaded measurements, and direct video consultations with state-licensed providers. You acknowledge that telehealth has structural limitations and does not completely substitute for physical examination or standard primary care checkups.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              2. Compounded Drug Specific Disclosures
            </h2>
            <p>
              Your state-assigned physician may prescribe compounded Semaglutide or Tirzepatide. Compounded pharmaceutical preparations are custom-prepared medications mixed in state-accredited, FDA-registered outsourcing pharmacies to meet your exact clinical dosing parameters.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>You recognize that compounded medications are **not FDA-approved** and do not undergo pre-market testing for safety.</li>
              <li>Compounding is clinically utilized when branded commercial alternatives (e.g. Wegovy, Zepbound) are unavailable or cost-prohibitive.</li>
              <li>All pharmacy operations comply with Section 503A/503B of the Federal Food, Drug, and Cosmetic Act.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              3. Potential Clinical Side Effects & Risks
            </h2>
            <p>
              GLP-1 receptor agonist therapies (Semaglutide and Tirzepatide) slow gastrointestinal digestion and optimize insulin release. While highly effective, they pose standard side effects:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li><strong>Common Side Effects:</strong> Nausea, diarrhea, constipation, vomiting, acid reflux, abdominal cramping, and headache.</li>
              <li><strong>Severe Risks (Rare):</strong> Acute pancreatitis, gallbladder disease, severe hypoglycemia, and acute kidney injury.</li>
              <li><strong>Black Box Warning:</strong> In animal studies, GLP-1 drugs have caused thyroid C-cell tumors. You must NOT take these medications if you or anyone in your family has a history of Medullary Thyroid Carcinoma (MTC) or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              4. Dosing Compliance & Self-Administration
            </h2>
            <p>
              You agree to strictly adhere to the dosing volume schedules designated by your state-licensed medical provider:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-400">
              <li>You will only self-administer the medication using the specific dosing syringes and clinical accessories supplied with your kit.</li>
              <li>You will not increase, decrease, or share your dosage with anyone without formal written physician approval.</li>
              <li>You will immediately report any severe side effects, abdominal pains, or physical changes to your assigned AMBNIS provider via secure direct messaging.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white tracking-wide">
              5. Final Patient Consent Affirmation
            </h2>
            <p>
              By proceeding with our clinical assessments, completing payments, and checking the onboarding consent checkboxes, you certify that you have read, understood, and consented to this Informed Consent. You accept all medical responsibilities and risk-balances associated with virtual telemedicine and custom compounded GLP-1 therapies.
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
