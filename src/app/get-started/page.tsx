'use client';

import React from 'react';
import Image from 'next/image';
import EligibilityWizard from '@/components/EligibilityWizard';
import PricingCalculator from '@/components/PricingCalculator';

export default function GetStarted() {
  
  // High-end patient success testimonies
  const testimonials = [
    {
      quote: "I lost 32 pounds in 4 months and finally feel confident in my clothes again. The medical team made me feel safe and supported every step of the way.",
      author: "Sarah T., 34",
      achievement: "32 lbs Reduced",
      medication: "Semaglutide",
      imgSrc: "https://images.unsplash.com/photo-1573497019940-1c28f88b40eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    },
    {
      quote: "After struggling with weight for years, this program finally worked. My blood sugar is normalized and I have energy I haven't had in a decade.",
      author: "Marcus R., 48",
      achievement: "45 lbs Reduced",
      medication: "Tirzepatide",
      imgSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    },
    {
      quote: "The convenience of telehealth plus actual medical supervision is exactly what I needed. No more yo-yo dieting, this is structured clinical reset.",
      author: "Jennifer L., 41",
      achievement: "28 lbs Reduced",
      medication: "Semaglutide",
      imgSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300",
    },
  ];

  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Visual Ambient Orbs */}
      <div className="radial-aura aura-purple -top-20 right-10" />
      <div className="radial-aura aura-cyan bottom-40 -left-20" />

      <div className="mx-auto max-w-5xl px-6 space-y-20">
        
        {/* Onboarding Intake Wizard */}
        <section id="eligibility" className="space-y-10 pt-6">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="px-3.5 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-[10px] text-primary font-extrabold uppercase tracking-widest">
              Stage 1: Pre-Qualification
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Begin Your Journey to <br />
              <span className="text-gradient-purple-cyan font-black">Sustainable Health</span>
            </h1>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Complete our clinical eligibility wizard below to instantly check qualification guidelines for custom GLP-1 weight management.
            </p>
          </div>

          <EligibilityWizard />
        </section>

        {/* Dynamic Timeline Cost Estimator */}
        <section className="space-y-10 border-t border-white/[0.04] pt-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="px-3.5 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full text-[10px] text-secondary font-extrabold uppercase tracking-widest">
              Stage 2: Dosing & Cost Projections
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Program Cost & <span className="text-gradient-purple-cyan font-black">Dosing Projections</span>
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Use our interactive selector to map out expected clinical timelines based on metabolic objectives.
            </p>
          </div>

          <PricingCalculator />
        </section>

        {/* Premium Testimonials Grid */}
        <section className="space-y-12 border-t border-white/[0.04] pt-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Real Results, Genuine <span className="text-gradient-purple-cyan font-black">Journeys</span>
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed">
              Read how our doctor-led compounded GLP-1 protocols have successfully helped patients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="glass-premium rounded-3xl overflow-hidden hover-lift flex flex-col h-full bg-obsidian-card border border-white/[0.08]"
              >
                
                {/* Photo & Badge */}
                <div className="relative h-56 w-full bg-gray-950 overflow-hidden">
                  <Image
                    src={test.imgSrc}
                    alt={test.author}
                    fill
                    className="object-cover"
                  />
                  {/* Achievement sticker */}
                  <div className="absolute bottom-4 right-4 bg-primary/95 text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-full shadow-lg border border-white/10 uppercase tracking-wider">
                    {test.achievement}
                  </div>
                  {/* Protocol sticker */}
                  <div className="absolute top-4 left-4 bg-obsidian-deep/80 backdrop-blur-md text-gray-300 text-[9px] font-bold px-2.5 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                    {test.medication}
                  </div>
                </div>

                {/* Text body */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <p className="text-xs text-gray-300 italic leading-relaxed">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest border-t border-white/[0.05] pt-3 block">
                    - {test.author}
                  </span>
                </div>

              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}