'use client';

import React from 'react';
import Link from 'next/link';
import FaqSection from '@/components/FaqSection';

export default function Home() {
  
  // Custom metrics data
  const metrics = [
    { value: '15.2%', label: 'Average Weight Reduction', suffix: 'after 6 months' },
    { value: '94%', label: 'Clinical Program Success Rate', suffix: 'reported satisfaction' },
    { value: '10k+', label: 'Successful Journeys Started', suffix: 'active patients nationwide' },
    { value: '100%', label: 'Licensed US Board-Certified', suffix: 'licensed in your state' },
  ];

  // Features data
  const features = [
    {
      emoji: '🩺',
      title: 'Doctor-Led Medical Care',
      text: 'Every step is directed by a licensed physician who builds your custom dosing schedule, reviews blood work if necessary, and offers continuous medical oversight.',
      glowClass: 'glass-premium',
    },
    {
      emoji: '🧪',
      title: 'FDA-Registered Compounding',
      text: 'Our pharmacy partners compound custom GLP-1 formulations (Semaglutide and Tirzepatide) in state-of-the-art facilities following strict quality procedures.',
      glowClass: 'glass-glow-cyan',
    },
    {
      emoji: '📦',
      title: 'Cold-Chain Home Delivery',
      text: 'Prescriptions are shipped directly in secure, temperature-regulated insulated packaging with all syringes and medical accessories included.',
      glowClass: 'glass-glow-pink',
    },
  ];

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* Visual Ambient Orbs */}
      <div className="radial-aura aura-purple -top-40 -left-40" />
      <div className="radial-aura aura-cyan top-96 -right-40" />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-32 md:pb-24 text-center">
        <div className="space-y-6 max-w-4xl mx-auto">
          
          {/* Announcement Tag */}
          <div className="inline-flex items-center space-x-2 bg-white/[0.04] border border-white/[0.08] px-4.5 py-1.5 rounded-full text-xs text-gray-300 font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Now Active in 35 States with Local Providers</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none pt-2">
            Clinical Healthcare <br />
            <span className="text-gradient-purple-cyan">Reimagined.</span>
          </h1>

          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Metabolic weight management delivered online. Partner with dedicated, board-licensed providers. Real medications. Genuine results. Shipped directly.
          </p>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
            <Link
              href="/get-started"
              className="btn-radiant px-10 py-4 rounded-full text-sm font-bold text-white tracking-wide shadow-xl w-full sm:w-auto hover:scale-[1.03] transform transition-transform"
            >
              Start Clinical Assessment
            </Link>
            <Link
              href="/services"
              className="px-10 py-4 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] text-sm font-semibold tracking-wide text-white transition-all w-full sm:w-auto"
            >
              Explore Our Services
            </Link>
          </div>

        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="border-y border-white/[0.05] bg-white/[0.01] py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 text-xs font-semibold uppercase tracking-widest text-gray-400">
            <span className="flex items-center gap-2">
              <span>🛡️</span> HIPAA COMPLIANT SECURITY
            </span>
            <span className="flex items-center gap-2">
              <span>🩺</span> STATE-LICENSED PHYSICIANS
            </span>
            <span className="flex items-center gap-2">
              <span>🧪</span> FDA-REGISTERED PHARMACIES
            </span>
            <span className="flex items-center gap-2">
              <span>🚚</span> TEMP-CONTROLLED COLD CHAIN
            </span>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
            Proven Clinical <span className="text-gradient-purple-cyan font-extrabold">Outcomes</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Our doctor-led weight management program delivers evidence-based metabolic reset and health optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="glass-premium rounded-2xl p-6.5 text-center flex flex-col justify-between"
            >
              <div>
                <span className="text-4xl font-extrabold text-white block tracking-tight">
                  {metric.value}
                </span>
                <h3 className="text-sm font-bold text-gray-200 mt-3 leading-snug">
                  {metric.label}
                </h3>
              </div>
              <span className="text-xs text-gray-400 block mt-4 border-t border-white/[0.05] pt-3">
                {metric.suffix}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features/Value Props Section */}
      <section className="mx-auto max-w-7xl px-6 py-12 relative">
        <div className="radial-aura aura-pink -right-20 bottom-0" />
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
            The Premium Care <span className="text-gradient-purple-cyan font-extrabold">Standard</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Experience clinical precision and personalized care at every stage of your health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className={`${feat.glowClass} rounded-3xl p-8.5 hover-lift flex flex-col h-full`}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary/20 to-secondary/20 border border-white/[0.08] flex items-center justify-center text-3xl mb-6 shadow-inner">
                {feat.emoji}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {feat.title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {feat.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded FAQ Section */}
      <section className="border-t border-white/[0.03] pt-12">
        <FaqSection />
      </section>

      {/* High-Impact CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] p-10 md:p-16 text-center bg-gradient-to-tr from-obsidian-card via-purple-950/20 to-obsidian-card shadow-2xl">
          {/* Subtle colored glow inside */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 opacity-30 mix-blend-screen pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Ready to Reset Your <span className="text-gradient-purple-cyan font-extrabold">Metabolic Future?</span>
            </h2>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Take our clinical questionnaire to check pre-qualification and connect with a state-licensed medical provider.
            </p>
            <div className="pt-4">
              <Link
                href="/get-started"
                className="btn-radiant px-12 py-4 rounded-full text-base font-bold text-white tracking-wide shadow-xl hover:scale-105 transform transition-transform inline-block"
              >
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}