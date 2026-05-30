'use client';

import React from 'react';
import Image from 'next/image';

export default function About() {
  
  // Care Team Data
  const doctors = [
    {
      name: 'Dr. Sarah Chen, MD',
      role: 'Internal Medicine Specialist',
      credentials: 'Board-Certified in Obesity Medicine',
      imgSrc: '/images/dr_sarah.jpg',
      activeIn: 'NY, CA, TX',
    },
    {
      name: 'Dr. Maria Rodriguez, MD',
      role: 'Endocrinologist',
      credentials: 'Specialist in Cardiometabolic Reset',
      imgSrc: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      activeIn: 'FL, IL, PA',
    },
    {
      name: 'Dr. James Wilson, MD',
      role: 'Preventive Care Advisor',
      credentials: 'Board-Certified in Endocrinology',
      imgSrc: '/images/dr_james.jpg',
      activeIn: 'GA, NC, OH',
    },
  ];

  // Clinical timeline stages
  const timelineStages = [
    {
      num: 1,
      title: 'Digital Onboarding',
      text: 'Submit health history, vitals, and metabolic objectives through our secure HIPAA form.',
    },
    {
      num: 2,
      title: 'Medical Director Evaluation',
      text: 'Our local licensed doctors review your charts, assess biometrics, and approve compounding parameters.',
    },
    {
      num: 3,
      title: 'Refrigerated Delivery',
      text: 'Compounded GLP-1 medications are shipped inside temperature-regulated insulated cold-chain packages.',
    },
    {
      num: 4,
      title: 'Active Optimization',
      text: 'Receive continuous dosage supervision, monthly refills, and medical direct messaging with your care team.',
    },
  ];

  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Visual Ambient Orbs */}
      <div className="radial-aura aura-purple -top-20 right-10" />
      <div className="radial-aura aura-cyan bottom-40 -left-20" />

      <div className="mx-auto max-w-5xl px-6 space-y-20">
        
        {/* Page Title */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white pt-6">
            Clinical Standards & <br />
            <span className="text-gradient-purple-cyan font-black">Our Care Team</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            AMBNIS was established by leading medical practitioners and technologists to provide highly clinical, premium metabolic care without the wait rooms.
          </p>
        </section>

        {/* Our Story Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              The Need for <span className="text-gradient-purple-cyan">True Clinical Oversight</span>
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Traditional healthcare environments subject patients to months of scheduling delays, insurance hurdles, and expensive co-pays. The rise of generic telehealth platforms often solved this by removing patient care altogether, replacing certified doctors with basic algorithms.
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              AMBNIS bridges this gap. We combine high-end technology with dedicated, licensed physicians who are specialists in cardiometabolic reset and weight optimization. We supervise every step to ensure your metabolic health is tracked safely.
            </p>
          </div>

          <div className="glass-premium rounded-3xl p-8 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary/5 filter blur-xl" />
            <h3 className="text-lg font-bold text-white border-b border-white/[0.05] pb-3">
              Our Core Clinical Pillars
            </h3>
            <ul className="space-y-4 text-xs text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold">✓</span>
                <div>
                  <strong>Dedicated Physician Assignment:</strong> You are overseen by the same local board-certified provider, ensuring coherent care.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold">✓</span>
                <div>
                  <strong>Compounding Standards:</strong> Medications are formulated in accredited FDA-registered facilities to precise state guidelines.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold">✓</span>
                <div>
                  <strong>Complete Transparency:</strong> All visit fees, compounding pricing, and shipping expenses are included upfront with no hidden co-pays.
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Doctors Section */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Meet Our Board-Certified <span className="text-gradient-purple-cyan font-black">Medical Panel</span>
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              All AMBNIS clinicians are fully board-certified and state-licensed, ensuring clinical excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doc, idx) => (
              <div
                key={idx}
                className="glass-premium rounded-3xl overflow-hidden hover-lift flex flex-col h-full bg-obsidian-card border border-white/[0.08]"
              >
                
                {/* Photo with absolute overlay */}
                <div className="relative h-64 w-full bg-gray-950 overflow-hidden">
                  <Image
                    src={doc.imgSrc}
                    alt={doc.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {/* Active Indicator Dot */}
                  <div className="absolute top-4 left-4 bg-obsidian-deep/80 border border-white/10 px-3 py-1 rounded-full text-[10px] text-white flex items-center space-x-1.5 backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-md shadow-emerald-500" />
                    <span className="font-semibold tracking-wide uppercase">Active Care</span>
                  </div>
                </div>

                {/* Doctor Metadata */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-primary font-semibold tracking-wide">
                      {doc.role}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {doc.credentials}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.05] pt-3 flex justify-between items-center text-[10px] text-gray-500 font-semibold tracking-wider">
                    <span>LICENSED STATES</span>
                    <span className="text-gray-300 font-bold">{doc.activeIn}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Timeline Journey Section */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              The Path to <span className="text-gradient-purple-cyan font-black">Metabolic Success</span>
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              We have structured an efficient four-stage timeline to evaluate, optimize, and reset your health.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {timelineStages.map((stage, idx) => (
              <div
                key={idx}
                className="glass-premium rounded-2xl p-6.5 bg-obsidian-card relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-extrabold text-sm flex items-center justify-center mb-5 shadow-lg">
                    {stage.num}
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {stage.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}