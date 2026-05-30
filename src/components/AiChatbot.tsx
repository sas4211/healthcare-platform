'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Hi there! I am AMBNIS, your clinical assistant. How can I help you learn more about our medical weight loss programs today?',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Quick reply chips
  const quickReplies = [
    { label: 'What is the cost?', query: 'How much does the program cost?' },
    { label: 'Am I eligible?', query: 'Am I eligible for GLP-1 medications?' },
    { label: 'Semaglutide vs Tirzepatide', query: 'What is the difference between Semaglutide and Tirzepatide?' },
    { label: 'How is it shipped?', query: 'How does shipping and delivery work?' },
  ];

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Client-side NLP parsing for responses
  const getAiResponse = (text: string): string => {
    const query = text.toLowerCase();

    if (query.includes('cost') || query.includes('price') || query.includes('pricing') || query.includes('pay') || query.includes('insurance')) {
      return 'Our programs are completely cash-pay with transparent pricing. Our virtual physician consultation is a one-time fee of $49. Compounded Semaglutide starts at $119/month, and Tirzepatide starts at $219/month. This includes all syringes, cold-shipment packaging, and continuous medical support. No insurance is required!';
    }

    if (query.includes('eligib') || query.includes('BMI') || query.includes(' BMI') || query.includes('bmi') || query.includes('qualify') || query.includes('qualification')) {
      return 'Generally, candidates qualify with a Body Mass Index (BMI) of 27 or higher, or 25+ if diagnosed with weight-related conditions like high blood pressure or type 2 diabetes. You must be 18+ and have no contraindications such as medullary thyroid cancer. You can check your eligibility instantly using our checkup wizard on the Get Started page!';
    }

    if (query.includes('ship') || query.includes('deliver') || query.includes('mail') || query.includes('arriving') || query.includes('door')) {
      return 'Accredited prescriptions are compounded in FDA-registered compounding facilities. Once medical directors approve your plan, your medication is packed in thermal-insulated cold cold-chain boxes with ice packs and shipped via express delivery directly to your door in highly discreet packaging. It typically takes 3-5 business days from doctor approval.';
    }

    if (query.includes('semaglutide') && query.includes('tirzepatide')) {
      return 'Semaglutide is a single GLP-1 hormone receptor agonist that mimics appetite control. Tirzepatide is a newer, dual-targeting GIP and GLP-1 receptor agonist. Both are highly effective, but clinical data suggests Tirzepatide reset offers slightly superior metabolic reduction. Semaglutide starts at $119/mo, while Tirzepatide starts at $219/mo.';
    }

    if (query.includes('semaglutide')) {
      return 'Compounded Semaglutide is a customized version of the highly popular GLP-1 receptor agonist. It acts on appetite centers in the brain to slow digestion, stabilize insulin, and promote safe, steady weight management. Our Semaglutide plan starts at just $119/month.';
    }

    if (query.includes('tirzepatide')) {
      return 'Compounded Tirzepatide is a custom dual GIP/GLP-1 multi-receptor agonist. By targeting two metabolic pathways instead of one, it provides advanced weight management and metabolic reset. Our Tirzepatide plan starts at $219/month.';
    }

    if (query.includes('side effect') || query.includes('sick') || query.includes('nausea') || query.includes('fatigue')) {
      return 'GLP-1 side effects are generally mild and temporary, commonly presenting as mild nausea, acid reflux, or slight fatigue. To minimize discomfort, our state-licensed physicians initiate your protocol at conservative micro-doses (e.g. 0.25mg Semaglutide) and scale up gradually as your metabolism adapts.';
    }

    if (query.includes('doctor') || query.includes('physician') || query.includes('provider') || query.includes('medical')) {
      return 'Every AMBNIS patient is assigned to a dedicated, US board-certified, state-licensed doctor. Your assigned physician conducts a secure medical assessment, reviews your vitals, defines your customized dosing volume, and provides ongoing prescription adjustments through direct patient messaging.';
    }

    if (query.includes('hipaa') || query.includes('secure') || query.includes('privacy') || query.includes('private')) {
      return 'Your privacy is our utmost clinical priority. All personal health records (PHI) and consult chats are encrypted and securely stored in full compliance with federal HIPAA standards. We also ship medications in plain, unbranded packaging to maintain privacy.';
    }

    return 'I want to make sure you get the exact clinical info you need! I can help you with: \n\n• Compounding pricing ($119/mo Semaglutide vs $219/mo Tirzepatide)\n• State eligibility requirements (BMI 27+)\n• Cold-chain express shipping logistics\n• Assigned board-certified doctor oversight\n\nFeel free to write another question or select one of the quick options!';
  };

  const messageIdRef = useRef(0);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    messageIdRef.current += 1;
    const userMsgId = `user-${messageIdRef.current}`;

    // Add user message
    const userMsg: Message = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking and typing latency
    setTimeout(() => {
      const responseText = getAiResponse(text);
      messageIdRef.current += 1;
      const aiMsgId = `ai-${messageIdRef.current}`;
      const aiMsg: Message = {
        id: aiMsgId,
        sender: 'ai',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputText);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Expanded Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-96 h-[520px] rounded-3xl glass-premium bg-obsidian-deep/95 border border-white/[0.08] shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            
            {/* Chat Drawer Header */}
            <div className="p-5 border-b border-white/[0.05] bg-white/[0.01] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-base font-bold shadow-md shadow-primary/20">
                  A
                  {/* Green pulsing active dot */}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-[#030207] shadow-inner animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    AMBNIS Assistant
                  </h4>
                  <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase block">
                    Online & Supportive
                  </span>
                </div>
              </div>
              
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white text-xs transition-colors focus:outline-none"
              >
                ✕
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 text-xs leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-none shadow-md shadow-primary/5'
                        : 'bg-white/[0.03] border border-white/[0.05] text-gray-300 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {/* Typing Loader */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/[0.05] text-gray-400 text-xs flex items-center space-x-1.5 rounded-bl-none">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick replies block */}
            {messages.length === 1 && !isTyping && (
              <div className="px-5 pb-3 flex flex-wrap gap-1.5">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(reply.query)}
                    className="px-3 py-1.5 text-[10px] font-semibold text-primary-glow bg-primary/5 hover:bg-primary/10 border border-primary/20 hover:border-primary/30 text-white rounded-full transition-all duration-300 focus:outline-none"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>
            )}

            {/* Text Input Footer */}
            <div className="p-4 border-t border-white/[0.05] bg-white/[0.01] flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about pricing, shipping, BMI..."
                className="w-full px-4 py-2 text-xs bg-white/[0.03] border border-white/[0.08] focus:border-primary/50 text-white rounded-full focus:outline-none transition-all"
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0 focus:outline-none"
                aria-label="Send message"
              >
                ➔
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Bubble Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary via-accent to-secondary flex items-center justify-center text-white text-2xl shadow-xl shadow-primary/25 cursor-pointer transform hover:scale-105 active:scale-95 transition-all focus:outline-none border border-white/10"
        aria-label="Toggle chat assistant"
      >
        💬
      </button>

    </div>
  );
}
