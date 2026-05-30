'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = '15550199000'; // Mock/Standard support number
  const message = encodeURIComponent(
    'Hi AMBNIS Health, I would like to learn more about the GLP-1 weight loss program.'
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-[88px] right-6 z-50 flex items-center">
      
      {/* Slide-out Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mr-3 px-4 py-2 rounded-xl border border-emerald-500/20 bg-[#0a0f0c]/90 text-emerald-400 text-xs font-bold tracking-wide shadow-lg shadow-emerald-950/20 backdrop-blur-md whitespace-nowrap select-none"
          >
            Direct WhatsApp Support
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-[#10b981] to-emerald-400 flex items-center justify-center text-white shadow-xl shadow-emerald-900/15 border border-white/10 hover:scale-105 active:scale-95 transition-all focus:outline-none"
        aria-label="Contact support on WhatsApp"
      >
        
        {/* Customized Premium SVG WhatsApp Icon */}
        <svg
          className="w-6.5 h-6.5 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.025 14.12 1 11.48 1c-5.44 0-9.866 4.372-9.87 9.802 0 1.714.475 3.393 1.374 4.869l-.938 3.428 3.51-.921zM17.487 14.39c-.322-.162-1.91-.944-2.205-1.051-.295-.108-.51-.162-.724.162-.215.324-.83.108-1.018.324-.188.216-.376.108-.698-.054-.323-.162-1.363-.502-2.596-1.6c-.959-.856-1.607-1.912-1.795-2.236-.188-.324-.02-.5-.181-.661-.146-.145-.323-.378-.484-.567-.161-.189-.215-.324-.322-.54-.108-.217-.054-.405-.027-.567.027-.162.215-.513.322-.676.108-.162.146-.27.215-.405.069-.135.034-.27-.013-.432-.047-.162-.724-1.745-.992-2.393-.261-.63-.529-.54-.724-.55l-.617-.01c-.215 0-.564.081-.86.405-.296.324-1.129 1.102-1.129 2.687 0 1.587 1.155 3.123 1.316 3.339.161.216 2.274 3.473 5.507 4.87.77.33 1.369.527 1.838.676.774.246 1.479.212 2.036.129.62-.093 1.91-.78 2.18-1.533.27-.753.27-1.398.188-1.533-.082-.135-.296-.216-.618-.378z" />
        </svg>

      </a>

    </div>
  );
}
