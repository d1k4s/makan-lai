import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC<{ data: FAQItem[] }> = ({ data }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="w-full space-y-4">
      {data.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="border-b border-primary/20 pb-4">
            <button
              onClick={() => toggle(idx)}
              className="w-full flex justify-between items-center text-left py-2 font-serif text-xl md:text-2xl text-primary-dark hover:text-emas transition-colors"
            >
              <span className="font-bold">{faq.question}</span>
              <span className="text-emas font-serif text-3xl font-light ml-4">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-text-main/80 pt-4 pb-2 font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};