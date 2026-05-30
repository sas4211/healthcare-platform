'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ContactSupport() {
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('billing');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const supportCategories = [
    { id: 'billing', label: 'Billing & Subscriptions', icon: '💰' },
    { id: 'prescription', label: 'Shipping & Delivery', icon: '🚚' },
    { id: 'medical', label: 'Clinical Provider Questions', icon: '🩺' },
    { id: 'general', label: 'Technical Account Help', icon: '🔒' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    
    // Simulate API request timing
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="relative w-full overflow-hidden py-16">
      
      {/* Background soft ambient glowing lights */}
      <div className="radial-aura aura-cyan -top-20 right-10" />
      <div className="radial-aura aura-purple bottom-40 -left-20" />

      <div className="mx-auto max-w-5xl px-6 space-y-16">
        
        {/* Navigation Breadcrumb */}
        <nav className="pt-4">
          <Link href="/" className="text-xs font-semibold text-gray-400 hover:text-white transition-colors">
            ← Back to Home
          </Link>
        </nav>

        {/* Page Header */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-[10px] text-primary font-extrabold uppercase tracking-widest">
            AMBNIS Clinical Support
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Connect With Our <br />
            <span className="text-gradient-purple-cyan font-black">Support Team</span>
          </h1>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-xl mx-auto">
            Have questions about billing, shipments, or eligibility? Drop us a line below. Our dedicated clinical team responds within 4 business hours.
          </p>
        </section>

        {/* Contact Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Contact Form */}
          <div className="lg:col-span-7 glass-premium rounded-3xl p-8 bg-obsidian-card border border-white/[0.08] shadow-2xl relative">
            <AnimatePresence>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Hidden Input for Standard Form Serialization */}
                  <input type="hidden" name="category" value={category} />

                  {/* Category cards */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                      Choose Help Category
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Support category selection">
                      {supportCategories.map((cat) => {
                        const isSelected = category === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setCategory(cat.id)}
                            role="radio"
                            aria-checked={isSelected}
                            className={`flex items-center justify-between p-4.5 rounded-2xl border text-left hover-lift transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                              isSelected
                                ? 'border-primary bg-primary/10 text-white shadow-lg shadow-primary/5'
                                : 'border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.1] text-gray-400'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <span className="text-xl shrink-0">{cat.icon}</span>
                              <span className="text-[11px] font-bold tracking-wide leading-tight">{cat.label}</span>
                            </div>
                            
                            {/* Premium circular radio indicator */}
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                              isSelected ? 'border-primary bg-primary/20 text-primary' : 'border-white/20'
                            }`}>
                              {isSelected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-tr from-primary to-secondary" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Input details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] focus:border-primary/50 text-white rounded-xl focus:outline-none text-xs transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] focus:border-primary/50 text-white rounded-xl focus:outline-none text-xs transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                      Message Inquiries
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Write your clinical support message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.08] focus:border-primary/50 text-white rounded-xl focus:outline-none text-xs transition-all leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-radiant w-full py-4 rounded-full text-xs font-bold text-white uppercase tracking-widest disabled:opacity-50 transition-all flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Submit Support Query</span>
                      )}
                    </button>
                  </div>

                </form>
              ) : (
                <div className="text-center py-10 space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center text-2xl mx-auto shadow-lg shadow-emerald-500/10 animate-bounce">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white tracking-wide">
                      Support Inquiry Received!
                    </h3>
                    <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting AMBNIS. Your inquiry regarding <strong className="text-primary font-bold">&ldquo;{supportCategories.find(c => c.id === category)?.label || 'General Inquiry'}&rdquo;</strong> has been logged. A clinical support advocate has been notified and will reply to your email address within 4 hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-white/10 hover:bg-white/5 text-[10px] font-bold uppercase tracking-widest text-white transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side: Coordinates / Accreditations */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Coordination details */}
            <div className="glass-premium rounded-3xl p-6.5 bg-obsidian-card border border-white/[0.06] space-y-5">
              <h3 className="text-base font-bold text-white tracking-wide border-b border-white/[0.05] pb-3">
                Clinical Coordinates
              </h3>
              
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3.5">
                  <span className="text-lg">📧</span>
                  <div>
                    <strong className="text-white block">Email Support</strong>
                    <span className="text-gray-400">support@ambnis.com</span>
                    <p className="text-[10px] text-gray-500 mt-1 leading-normal">
                      Monitored 24/7 for urgent clinical issues or delivery updates.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="text-lg">📞</span>
                  <div>
                    <strong className="text-white block">Care Phone Line</strong>
                    <span className="text-gray-400">+1 (800) 555-0199</span>
                    <p className="text-[10px] text-gray-500 mt-1 leading-normal">
                      Mon-Fri: 9 AM - 6 PM EST • Direct patient support line.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="text-lg">🏢</span>
                  <div>
                    <strong className="text-white block">AMBNIS HQ Corporate</strong>
                    <span className="text-gray-400">AMBNIS Inc, San Francisco, CA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="glass-premium rounded-3xl p-6 bg-obsidian-card border border-white/[0.06] flex items-center space-x-4">
              <div className="text-2xl w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-center shadow-inner shrink-0">
                ⏱️
              </div>
              <div>
                <strong className="text-white text-xs block">4-Hour Response Guarantee</strong>
                <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                  Every support ticket is triaged immediately, matching billing questions or shipping issues to direct advocates.
                </p>
              </div>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

// Minimal mock transition wrapper inside contact to maintain compile integrity
function AnimatePresence({ children }: { children: React.ReactNode; mode?: 'wait' | 'popLayout' }) {
  return <div className="w-full h-full">{children}</div>;
}
