'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <footer className="relative z-10 w-full bg-obsidian-deep/90 border-t border-white/[0.05] pt-16 pb-12 mt-auto">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-primary via-accent to-secondary shadow-md">
                <svg
                  className="w-4.5 h-4.5 text-white fill-none stroke-current"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4.5 16.5c-1.5-1.5-2.5-3.5-2.5-5.5s1-4 2.5-5.5" />
                  <path d="M19.5 7.5c1.5 1.5 2.5 3.5 2.5 5.5s-1 4-2.5 5.5" />
                  <circle cx="12" cy="12" r="4.5" />
                </svg>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-gradient-purple-cyan">
                AMBNIS
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Premium doctor-led metabolic health and weight loss programs delivered straight to your home. Redefining modern telemedicine.
            </p>
            
            {/* Newsletter input */}
            <form onSubmit={handleSubmit} className="space-y-3 max-w-md pt-2">
              <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-widest">
                Subscribe to Metabolic Insights
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.06] border border-white/[0.08] focus:border-primary/50 text-white rounded-full focus:outline-none transition-all duration-300 shadow-inner"
                />
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-white text-black hover:bg-gray-200 rounded-full transition-all duration-300 shadow-lg shrink-0"
                >
                  {submitted ? 'Joined ✓' : 'Subscribe'}
                </button>
              </div>
            </form>
          </div>

          {/* Grid Columns */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider">Programs</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Weight Loss Program
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Compounded Semaglutide
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Compounded Tirzepatide
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Metabolic Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Our Care
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  Our Providers
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider">Security & Legal</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  HIPAA Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/consent" className="hover:text-primary transition-colors">
                  Informed Consent
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-primary transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white/[0.05] my-8" />

        {/* Regulatory/Medical Disclaimer */}
        <div className="space-y-6 text-[11px] text-gray-500 leading-relaxed text-justify">
          <p>
            <strong>Disclaimer:</strong> AMBNIS provides a platform connecting patients with independent, board-certified healthcare providers. The information on this website is for informational purposes only and does not substitute professional medical advice, diagnosis, or treatment. Compounded drugs are not FDA-approved, which means they do not undergo FDA pre-market review for safety, effectiveness, or quality. Healthcare providers determine eligibility based on a comprehensive medical assessment.
          </p>
          <p>
            Prescriptions are filled at the discretion of the licensed physician after virtual consultation. Not all patients qualify for Semaglutide or Tirzepatide. Under HIPAA regulations, all personal health information (PHI) transmitted through this platform is fully encrypted and secure.
          </p>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} AMBNIS Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>HIPAA Compliant Platform</span>
            </span>
            <span>FDA-Registered Compounding Facilities</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
