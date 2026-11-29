import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircleHeart, Phone, Mail, MapPin, ArrowRight, X } from 'lucide-react';
import { siteInfo } from '../../data/site';

export function AdmissionsConcierge() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hidden md:block fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-80 rounded-3xl bg-white border border-brand-border shadow-[0_20px_50px_-12px_rgba(16,42,86,0.22)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-navy to-brand-blue p-5 text-white relative">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close admissions helper"
                className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-coral bg-white/10 px-2.5 py-0.5 rounded-full mb-2">
                Friendly Admissions Support
              </span>
              <h4 className="font-heading font-bold text-lg text-white leading-snug">
                Welcome to AIMS!
              </h4>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                Have questions about our PSW Diploma, schedules, or entry requirements? We&apos;re here to help.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="p-4 space-y-2.5 bg-brand-cream/60">
              <a
                href={`tel:${siteInfo.phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-brand-border/80 hover:border-brand-blue/40 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-brand-sage flex items-center justify-center text-brand-teal shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-brand-navy">Call Campus Office</div>
                  <div className="text-xs text-brand-text/70 truncate">{siteInfo.phone}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-blue/50 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-brand-border/80 hover:border-brand-blue/40 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-brand-sky flex items-center justify-center text-brand-blue shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-brand-navy">Email Admissions</div>
                  <div className="text-xs text-brand-text/70 truncate">{siteInfo.email}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-blue/50 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-brand-border/80 hover:border-brand-blue/40 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-brand-coral/10 flex items-center justify-center text-brand-coral shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-brand-navy">Stoney Creek Campus</div>
                  <div className="text-xs text-brand-text/70 truncate">View hours &amp; directions</div>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-blue/50 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/apply"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-brand-blue hover:bg-brand-navy text-white text-xs font-bold shadow-md transition-colors mt-1"
              >
                <span>Start Your Application</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-brand-navy hover:bg-brand-blue text-white text-sm font-semibold shadow-[0_12px_30px_-6px_rgba(16,42,86,0.4)] hover:-translate-y-0.5 transition-all duration-200 border border-white/15"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-coral opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-coral" />
        </span>
        <MessageCircleHeart className="w-4 h-4 text-brand-teal" />
        <span>Questions? Talk to Admissions</span>
      </button>
    </div>
  );
}
