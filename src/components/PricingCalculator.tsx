'use client';

import React, { useState } from 'react';

export default function PricingCalculator() {
  const [targetWeight, setTargetWeight] = useState(25);
  const [selectedMed, setSelectedMed] = useState<'semaglutide' | 'tirzepatide'>('semaglutide');

  // Dynamic calculations based on target weight
  const getTimeline = (weight: number) => {
    if (weight <= 15) return '2 - 3 Months';
    if (weight <= 30) return '4 - 6 Months';
    if (weight <= 45) return '7 - 9 Months';
    return '10 - 12 Months';
  };

  const getDosingPlan = (weight: number) => {
    if (weight <= 15) return 'Starter Dosing Schedule (0.25mg to 1.0mg)';
    if (weight <= 35) return 'Metabolic Optimization Schedule (0.5mg to 1.7mg)';
    return 'Clinical Maximum Therapeutic Schedule (1.0mg to 2.4mg)';
  };

  // Prices
  const prices = {
    semaglutide: 119,
    tirzepatide: 219,
  };

  const initialConsult = 49;
  const currentMonthlyPrice = prices[selectedMed];
  const estTotalMonths = targetWeight <= 15 ? 3 : targetWeight <= 30 ? 6 : targetWeight <= 45 ? 9 : 12;
  const estTotalCost = initialConsult + currentMonthlyPrice * estTotalMonths;

  return (
    <div className="w-full max-w-4xl mx-auto glass-premium rounded-3xl p-8 bg-obsidian-card border border-white/[0.08] shadow-2xl relative overflow-hidden">
      
      {/* Background radial soft light */}
      <div className="absolute -top-32 right-10 w-72 h-72 rounded-full bg-secondary/5 filter blur-3xl pointer-events-none" />

      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white tracking-wide">
          Metabolic Program Cost & Timeline Projection
        </h3>
        <p className="text-sm text-gray-400 mt-1">
          Adjust the slider below to project your personalized weight management timeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Controls */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Slider */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-gray-300">My Weight Loss Goal:</span>
              <span className="text-3xl font-extrabold text-gradient-purple-cyan">
                {targetWeight} <span className="text-lg font-medium text-white">lbs</span>
              </span>
            </div>
            
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={targetWeight}
              onChange={(e) => setTargetWeight(parseInt(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[11px] text-gray-500 font-medium">
              <span>10 lbs</span>
              <span>25 lbs</span>
              <span>40 lbs</span>
              <span>60+ lbs</span>
            </div>
          </div>

          {/* Medication Selection */}
          <div className="space-y-3">
            <span className="text-sm font-semibold text-gray-300 block">Select Medication Treatment:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Semaglutide card */}
              <button
                type="button"
                onClick={() => setSelectedMed('semaglutide')}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                  selectedMed === 'semaglutide'
                    ? 'border-primary bg-primary/5 shadow-md shadow-primary/5'
                    : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Semaglutide GLP-1</span>
                  <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    selectedMed === 'semaglutide' ? 'border-primary' : 'border-white/20'
                  }`}>
                    {selectedMed === 'semaglutide' && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2">
                  Standard clinical weight management compound. Highly studied, reliable appetite control.
                </p>
                <span className="text-lg font-bold text-white block mt-3">${prices.semaglutide}/mo</span>
              </button>

              {/* Tirzepatide card */}
              <button
                type="button"
                onClick={() => setSelectedMed('tirzepatide')}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                  selectedMed === 'tirzepatide'
                    ? 'border-secondary bg-secondary/5 shadow-md shadow-secondary/5'
                    : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Tirzepatide Dual-Target</span>
                  <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    selectedMed === 'tirzepatide' ? 'border-secondary' : 'border-white/20'
                  }`}>
                    {selectedMed === 'tirzepatide' && <div className="w-1.5 h-1.5 rounded-full bg-secondary" />}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2">
                  Dual GIP/GLP-1 receptor agonist. Superior clinical weight reduction, metabolic reset.
                </p>
                <span className="text-lg font-bold text-white block mt-3">${prices.tirzepatide}/mo</span>
              </button>

            </div>
          </div>

        </div>

        {/* Right Side: Projections (Visual Output) */}
        <div className="lg:col-span-5 p-6 rounded-2xl border border-white/[0.05] bg-white/[0.01] space-y-6">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pb-3 border-b border-white/[0.05]">
            Clinical Projections
          </h4>

          {/* Timeline */}
          <div className="space-y-1">
            <span className="text-[11px] text-gray-400 font-semibold block uppercase">Estimated Journey Time</span>
            <span className="text-2xl font-bold text-white block">{getTimeline(targetWeight)}</span>
          </div>

          {/* Dosing */}
          <div className="space-y-1">
            <span className="text-[11px] text-gray-400 font-semibold block uppercase">Projected Protocol</span>
            <p className="text-xs text-gray-300 leading-normal">{getDosingPlan(targetWeight)}</p>
          </div>

          {/* Costs */}
          <div className="pt-4 border-t border-white/[0.05] space-y-2">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Doctor Visit (one-time)</span>
              <span className="text-white font-medium">${initialConsult}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Medication ({selectedMed === 'semaglutide' ? 'Semaglutide' : 'Tirzepatide'})</span>
              <span className="text-white font-medium">${currentMonthlyPrice}/mo</span>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>Clinical Coaching & Supplies</span>
              <span className="text-emerald-400 font-semibold">Included</span>
            </div>
            <div className="h-[1px] bg-white/[0.05] my-2" />
            
            <div className="flex justify-between items-baseline pt-2">
              <div>
                <span className="text-[11px] text-gray-400 font-bold uppercase block">Est. Program Total</span>
                <span className="text-[10px] text-gray-500">Based on {estTotalMonths}-month cycle</span>
              </div>
              <span className="text-3xl font-extrabold text-white">${estTotalCost}</span>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-2">
            <a
              href="#eligibility"
              className="btn-radiant w-full py-3.5 rounded-full text-center text-sm font-bold text-white tracking-wide shadow-lg block transform hover:scale-[1.02] transition-all"
            >
              Pre-Qualify Now
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
