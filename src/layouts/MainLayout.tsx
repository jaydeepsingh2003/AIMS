import { Outlet, Link, useLocation } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { AdmissionsConcierge } from '../components/common/AdmissionsConcierge';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { siteInfo } from '../data/site';

export function MainLayout() {
  useScrollToTop();
  const location = useLocation();
  const hideStickyBar = location.pathname === '/apply';

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg text-brand-text font-body selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />
      <main className="flex-1 w-full" id="main-content">
        <Outlet />
      </main>
      <Footer />

      {/* Desktop Floating Admissions Concierge Pill */}
      <AdmissionsConcierge />

      {/* Mobile Sticky Bottom CTA Bar (inspired by Home Instead Canada) */}
      {!hideStickyBar && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-brand-border px-3 py-2.5 shadow-[0_-8px_24px_rgba(16,42,86,0.1)]">
          <div className="flex items-center gap-2.5 max-w-md mx-auto">
            <a
              href={`tel:${siteInfo.phone.replace(/[^0-9]/g, '')}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border-2 border-brand-blue/20 bg-brand-sky text-brand-navy text-xs font-bold hover:border-brand-blue transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-teal" />
              <span>Call Campus</span>
            </a>
            <Link
              to="/apply"
              className="flex-[1.35] inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-brand-blue text-white text-xs font-bold shadow-md shadow-brand-blue/25 hover:bg-brand-navy transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
