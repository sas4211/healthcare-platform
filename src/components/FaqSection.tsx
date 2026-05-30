'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: 'What are compounded GLP-1 medications?',
      answer: 'Compounded GLP-1 medications (like Semaglutide and Tirzepatide) are customized pharmaceutical preparations prescribed by licensed physicians. They mimic natural metabolic hormones to regulate appetite, enhance insulin sensitivity, and promote safe, sustainable weight loss. They are mixed in specialized, FDA-registered compounding pharmacies to match your exact prescribed dosage.',
    },
    {
      question: 'Do I need insurance to join this program?',
      answer: 'No, insurance is not required! Our programs are offered at transparent, cash-pay rates which include physician evaluations, regular check-ins, medical support, and shipped compounded prescription medications starting at just $119/month. There are no hidden fees or deductibles.',
    },
    {
      question: 'How does the shipping and delivery process work?',
      answer: 'Once our medical provider approves your treatment plan, your prescription is sent to one of our partner FDA-regulated compounding pharmacies. Your medication is compounded, securely packaged in cold-chain temperature-controlled insulated kits, and shipped directly to your door via express delivery in discreet packaging. It includes all necessary dosing syringes and medical supplies.',
    },
    {
      question: 'What happens during the virtual doctor consultation?',
      answer: 'You will fill out a secure, HIPAA-compliant clinical assessment regarding your health history, current metrics, and metabolic goals. A licensed provider in your state reviews your data and conducts a virtual evaluation to confirm eligibility, establish your personalized dosing schedule, and write your prescription.',
    },
    {
      question: 'Are there any potential side effects?',
      answer: 'Like all medications, GLP-1 therapies can have side effects, which are typically mild and temporary. The most common side effects include mild nausea, indigestion, or fatigue as your body adapts. Our medical team monitors you closely, starting at low initial doses and scaling gradually to ensure optimal tolerance and comfort.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
          Frequently Asked <span className="text-gradient-purple-cyan font-extrabold">Questions</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Everything you need to know about our doctor-led clinical weight loss program, prescription delivery, and support services.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={idx}
              className={`glass-premium rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen ? 'border-primary/30 shadow-lg shadow-primary/5 bg-obsidian-card' : 'bg-white/[0.02]'
              }`}
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-base md:text-lg font-semibold text-white pr-4">
                  {faq.question}
                </span>
                
                {/* Custom glowing arrow indicator */}
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-white/10 bg-white/5 text-gray-400'
                  }`}
                >
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  >
                    ▼
                  </motion.span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 pt-1 text-sm md:text-base text-gray-300 border-t border-white/[0.04] leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
