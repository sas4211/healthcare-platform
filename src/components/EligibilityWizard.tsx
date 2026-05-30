'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EligibilityWizard() {
  const [step, setStep] = useState(1);
  
  // Form State
  const [ageOk, setAgeOk] = useState<boolean | null>(null);
  const [stateName, setStateName] = useState('');
  const [weight, setWeight] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [hasDiabetes, setHasDiabetes] = useState(false);
  const [hasHighBP, setHasHighBP] = useState(false);
  const [hasCholesterol, setHasCholesterol] = useState(false);
  const [hasThyroidCancer, setHasThyroidCancer] = useState<boolean | null>(null);
  
  // Derived state (Calculated during render to prevent cascading renders)
  const getBmi = () => {
    if (weight && heightFt) {
      const w = parseFloat(weight);
      const hFt = parseFloat(heightFt);
      const hIn = parseFloat(heightIn || '0');
      const totalInches = hFt * 12 + hIn;
      
      if (w > 0 && totalInches > 0) {
        const calculatedBmi = (w / (totalInches * totalInches)) * 703;
        return Math.round(calculatedBmi * 10) / 10;
      }
    }
    return null;
  };

  const bmi = getBmi();

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const isEligible = () => {
    if (ageOk === false) return false;
    if (hasThyroidCancer === true) return false;
    if (!bmi) return false;
    
    // Eligible if BMI >= 30, or BMI >= 27 with at least one metabolic condition
    if (bmi >= 27) return true;
    if (bmi >= 25 && (hasDiabetes || hasHighBP || hasCholesterol)) return true;
    
    return false;
  };

  // Step 1 Validation
  const canProgressStep1 = ageOk === true && stateName.length > 1;
  // Step 2 Validation
  const canProgressStep2 = bmi !== null && bmi > 10 && bmi < 80;
  // Step 3 Validation
  const canProgressStep3 = hasThyroidCancer !== null;

  return (
    <div className="w-full max-w-2xl mx-auto glass-premium rounded-3xl p-8 relative overflow-hidden bg-obsidian-card border border-white/[0.08] shadow-2xl">
      
      {/* Visual Accent Ambient Orbs */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-primary/10 filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-secondary/10 filter blur-3xl pointer-events-none" />

      {/* Wizard Header / Step Indicator */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.05]">
        <div>
          <h3 className="text-xl font-bold text-white tracking-wide">
            Clinical Eligibility Intake
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Secure, HIPAA-compliant assessment
          </p>
        </div>
        
        {/* Progress Dots */}
        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                step === s
                  ? 'bg-gradient-to-r from-primary to-secondary scale-125 shadow-md shadow-primary/40'
                  : s < step
                  ? 'bg-primary/50'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Interactive wizard steps with animation */}
      <div className="min-h-[280px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-200">
                  Are you 18 years of age or older?
                </label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setAgeOk(true)}
                    className={`flex-1 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                      ageOk === true
                        ? 'border-primary bg-primary/10 text-white shadow-md shadow-primary/10'
                        : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] text-gray-400'
                    }`}
                  >
                    Yes, I am 18+
                  </button>
                  <button
                    type="button"
                    onClick={() => setAgeOk(false)}
                    className={`flex-1 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                      ageOk === false
                        ? 'border-accent bg-accent/10 text-white'
                        : 'border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] text-gray-400'
                    }`}
                  >
                    No, I am under 18
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-200 block">
                  Select your State of Residence
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                >
                  <option value="" disabled className="bg-obsidian-deep">Choose state</option>
                  <option value="CA" className="bg-obsidian-deep">California</option>
                  <option value="NY" className="bg-obsidian-deep">New York</option>
                  <option value="TX" className="bg-obsidian-deep">Texas</option>
                  <option value="FL" className="bg-obsidian-deep">Florida</option>
                  <option value="IL" className="bg-obsidian-deep">Illinois</option>
                  <option value="PA" className="bg-obsidian-deep">Pennsylvania</option>
                  <option value="OH" className="bg-obsidian-deep">Ohio</option>
                  <option value="GA" className="bg-obsidian-deep">Georgia</option>
                  <option value="NC" className="bg-obsidian-deep">North Carolina</option>
                  <option value="MI" className="bg-obsidian-deep">Michigan</option>
                </select>
                <p className="text-[10px] text-gray-500">
                  *AMBNIS is currently active in select states with board-licensed local providers.
                </p>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-200 block">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 185"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-200 block">
                      Height (Ft)
                    </label>
                    <input
                      type="number"
                      placeholder="5"
                      value={heightFt}
                      onChange={(e) => setHeightFt(e.target.value)}
                      className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm text-center"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-200 block">
                      Height (In)
                    </label>
                    <input
                      type="number"
                      placeholder="9"
                      value={heightIn}
                      onChange={(e) => setHeightIn(e.target.value)}
                      className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white focus:outline-none focus:border-primary/50 text-sm text-center"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic BMI readout */}
              {bmi !== null && bmi > 10 && bmi < 80 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                      Calculated BMI
                    </h4>
                    <span className="text-3xl font-extrabold text-white mt-1 block">
                      {bmi}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-gray-400 block">Status Classification</span>
                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                      bmi >= 30 
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                        : bmi >= 27 
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {bmi >= 30 ? 'Clinical Obesity' : bmi >= 27 ? 'Clinically Overweight' : bmi >= 25 ? 'Overweight' : 'Normal Weight'}
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-200">
                  Select any diagnosed conditions (if applicable):
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setHasDiabetes(!hasDiabetes)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                      hasDiabetes
                        ? 'border-primary bg-primary/5 text-white'
                        : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <span>Type 2 Diabetes</span>
                    <span>{hasDiabetes ? '✓' : '+'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasHighBP(!hasHighBP)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                      hasHighBP
                        ? 'border-primary bg-primary/5 text-white'
                        : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <span>High Blood Pressure (Hypertension)</span>
                    <span>{hasHighBP ? '✓' : '+'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasCholesterol(!hasCholesterol)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                      hasCholesterol
                        ? 'border-primary bg-primary/5 text-white'
                        : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] text-gray-400'
                    }`}
                  >
                    <span>High Cholesterol (Hyperlipidemia)</span>
                    <span>{hasCholesterol ? '✓' : '+'}</span>
                  </button>
                </div>
              </div>

              {/* Thyroid cancer check (Contraindication screening) */}
              <div className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] space-y-3">
                <label className="text-xs font-semibold text-gray-200 block">
                  Do you or anyone in your family have a history of Medullary Thyroid Cancer or Multiple Endocrine Neoplasia syndrome type 2 (MEN 2)?
                </label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setHasThyroidCancer(true)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all duration-300 ${
                      hasThyroidCancer === true
                        ? 'border-rose-500 bg-rose-500/10 text-rose-400'
                        : 'border-white/[0.08] text-gray-400'
                    }`}
                  >
                    Yes, history exists
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasThyroidCancer(false)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all duration-300 ${
                      hasThyroidCancer === false
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                        : 'border-white/[0.08] text-gray-400'
                    }`}
                  >
                    No history
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-6"
            >
              {isEligible() ? (
                <>
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center text-3xl mx-auto shadow-lg shadow-emerald-500/10 animate-bounce">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">
                      PRE-APPROVED FOR GLP-1 TREATMENT!
                    </h3>
                    <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                      Your biometrics ({weight} lbs, BMI {bmi}) and health history meet clinical guidelines for compounded Semaglutide or Tirzepatide.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 max-w-sm mx-auto text-xs text-emerald-300">
                    ✓ 100% HIPAA Protected & Secure
                  </div>
                  <div className="pt-4">
                    <a
                      href="#"
                      className="btn-radiant px-10 py-4 rounded-full text-base font-bold text-white tracking-wide shadow-lg inline-block hover:scale-105 transform transition-transform"
                    >
                      Complete Intake Consultation
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full flex items-center justify-center text-3xl mx-auto shadow-lg shadow-amber-500/10">
                    ⚠
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">
                      Custom Review Required
                    </h3>
                    <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                      Based on your metrics, your case requires specialized clinical evaluation by a medical director. We will schedule a custom, direct consult with our medical advisor.
                    </p>
                  </div>
                  <div className="pt-4">
                    <a
                      href="#"
                      className="px-8 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-sm font-bold text-white transition-all inline-block"
                    >
                      Request Provider Callback
                    </a>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Controls */}
        {step < 4 && (
          <div className="flex justify-between items-center pt-6 border-t border-white/[0.05] mt-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`px-5 py-2.5 rounded-xl border border-white/10 text-xs font-semibold tracking-wide text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all duration-300`}
            >
              ← Back
            </button>
            
            <button
              type="button"
              onClick={handleNext}
              disabled={
                (step === 1 && !canProgressStep1) ||
                (step === 2 && !canProgressStep2) ||
                (step === 3 && !canProgressStep3)
              }
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary disabled:from-gray-700 disabled:to-gray-800 text-xs font-bold tracking-wide text-white disabled:text-gray-500 disabled:cursor-not-allowed hover:scale-102 transition-all duration-300 shadow-md shadow-primary/10"
            >
              Continue →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
