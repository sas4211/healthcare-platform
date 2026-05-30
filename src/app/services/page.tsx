'use client';

import React from 'react';
import Link from 'next/link';

export default function Services() {
  
  // Services Data
  const services = [
    {
      emoji: '🩺',
      title: 'Clinical Consultation',
      description: 'Comprehensive state-licensed physician evaluation and intake screening to establish your personalized metabolic schedule.',
      price: '$49',
      frequency: 'one-time fee',
      features: [
        'Secure HIPAA health survey review',
        'Board-certified medical consult',
        'Clinical eligibility determination',
        'Custom dosing & volume program',
      ],
      glowClass: 'glass-premium hover:border-primary/40',
      tagColor: 'bg-primary/10 text-primary border border-primary/20',
      actionText: 'Start Consultation',
    },
    {
      emoji: '🧪',
      title: 'Compounded Semaglutide',
      description: 'Accredited custom GLP-1 hormone receptor compound. Highly tested, standard metabolic management for consistent weight reset.',
      price: '$119',
      frequency: 'starting monthly',
      features: [
        'FDA-registered facility compounding',
        'Appetite regulation & sugar balance',
        'All syringes & supplies included',
        'Refrigerated express cold shipment',
      ],
      glowClass: 'glass-premium glass-glow-cyan',
      tagColor: 'bg-secondary/10 text-secondary border border-secondary/20',
      actionText: 'Select Semaglutide Plan',
    },
    {
      emoji: '✨',
      title: 'Compounded Tirzepatide',
      description: 'Advanced dual-acting GIP/GLP-1 receptor agonist. The clinical gold standard for metabolic reset and multi-pathway weight reduction.',
      price: '$219',
      frequency: 'starting monthly',
      features: [
        'Dual GIP/GLP-1 metabolic reset',
        'Advanced efficacy & sugar control',
        'Cold-insulated thermal home pack',
        'Continuous dosing adjustments',
      ],
      glowClass: 'glass-premium glass-glow-pink',
      tagColor: 'bg-accent/10 text-accent border border-accent/20',
      actionText: 'Select Tirzepatide Plan',
    },
  ];

  // accreditations
  const coreAccreditations = [
    { emoji: '🔒', title: 'HIPAA Secure Encrypted PHI' },
    { emoji: '🛡️', title: 'FDA-Registered Accredited Facilities' },
    { emoji: '🩺', title: '100% Board-Certified Care Team' },
  ];

  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Visual Ambient Orbs */}
      <div className="radial-aura aura-cyan -top-20 left-10" />
      <div className="radial-aura aura-purple bottom-40 -right-20" />

      <div className="mx-auto max-w-6xl px-6 space-y-20">
        
        {/* Title */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white pt-6">
            Clinical Programs & <br />
            <span className="text-gradient-purple-cyan font-black">Telemedicine Offerings</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Transparent cash-pay options including professional state-licensed physician reviews, accreditations, express shipping, and medication management.
          </p>
        </section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((serv, idx) => (
            <div
              key={idx}
              className={`${serv.glowClass} rounded-3xl p-8 flex flex-col justify-between h-full bg-obsidian-card relative overflow-hidden`}
            >
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-2xl shadow-inner">
                    {serv.emoji}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${serv.tagColor}`}>
                    Clinical Standard
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {serv.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed min-h-[60px]">
                    {serv.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-4 border-y border-white/[0.05] flex items-baseline justify-between">
                  <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Estimated Cost</span>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-white">{serv.price}</span>
                    <span className="text-[10px] text-gray-500 block">{serv.frequency}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3.5">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">
                    What is Included
                  </span>
                  <ul className="space-y-2.5 text-xs text-gray-300">
                    {serv.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-2.5">
                        <span className="text-emerald-400 font-bold text-[10px]">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href="/get-started"
                  className="w-full py-3.5 rounded-full border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-bold tracking-wide text-white transition-all text-center block"
                >
                  {serv.actionText}
                </Link>
              </div>

            </div>
          ))}
        </section>

        {/* Accreditations & Safety Bar */}
        <section className="glass-premium rounded-3xl p-8 bg-obsidian-card border border-white/[0.06] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-secondary/5 filter blur-2xl" />
          
          <div className="text-center mb-8">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Clinical Quality & Safety Standards
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              AMBNIS prioritizes accredited medical processes and patient safety metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {coreAccreditations.map((acc, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.01] border border-white/[0.04] space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-lg mx-auto shadow-inner">
                  {acc.emoji}
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  {acc.title}
                </h4>
                <p className="text-[10px] text-gray-400 leading-relaxed">
                  Compliance with national healthcare regulations, ensuring complete safety for online pharmacy dispensaries.
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}