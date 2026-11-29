import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid md:grid-cols-2 gap-4 items-start">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={cn(
              'rounded-2xl border transition-all duration-200 bg-white overflow-hidden',
              isOpen
                ? 'border-brand-blue/40 shadow-md shadow-brand-blue/5'
                : 'border-brand-border/80 hover:border-brand-blue/25'
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              <span className="font-heading font-bold text-base text-brand-navy leading-snug">
                {item.question}
              </span>
              <span
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors',
                  isOpen ? 'bg-brand-blue text-white' : 'bg-brand-sky text-brand-blue'
                )}
              >
                <ChevronDown
                  className={cn('w-4 h-4 transition-transform duration-200', isOpen && 'rotate-180')}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-1 text-sm text-brand-text/80 leading-relaxed border-t border-brand-border/50">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
