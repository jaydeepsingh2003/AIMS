import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { mainNavigation, moreNavigation } from '../../data/navigation';
import { siteInfo } from '../../data/site';
import { PrimaryButton } from '../common/PrimaryButton';
import { cn } from '../../lib/utils';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isMoreActive = moreNavigation.some((item) => location.pathname === item.href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(16,42,86,0.08)] border-brand-border/80'
          : 'bg-white shadow-sm border-brand-border'
      )}
    >
      {/* Top Bar for Contact & Ontario Info */}
      <div className="bg-brand-navy text-white text-xs py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-site mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <a
              href={`tel:${siteInfo.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-1.5 text-white/85 hover:text-white transition-colors shrink-0"
            >
              <Phone className="w-3 h-3 text-brand-teal" />
              <span>{siteInfo.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <a
              href={`mailto:${siteInfo.email}`}
              className="hidden sm:flex items-center gap-1.5 text-white/85 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3 h-3 text-brand-teal shrink-0" />
              <span className="truncate">{siteInfo.email}</span>
            </a>
            <span className="hidden xl:inline text-white/30">|</span>
            <span className="hidden xl:flex items-center gap-1.5 text-white/70 shrink-0">
              <MapPin className="w-3 h-3 text-brand-teal" />
              <span>Stoney Creek, ON</span>
            </span>
          </div>
          <Link
            to="/apply"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide bg-white/10 hover:bg-white/15 border border-white/15 px-2.5 py-0.5 rounded-full text-white transition-colors shrink-0"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-coral opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-coral" />
            </span>
            <span className="hidden sm:inline">Now Welcoming PSW Students</span>
            <span className="sm:hidden">Next Intake Open</span>
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* College Logo & Tagline */}
          <Link to="/" className="flex items-center gap-2.5 group focus-visible:outline-brand-blue shrink-0">
            <img
              src="/images/aims-logo.jpg"
              alt="AIMS Healthcare College Logo"
              className="h-11 w-11 object-contain rounded-full shadow-sm group-hover:opacity-90 transition-opacity"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold font-heading text-brand-navy tracking-tight leading-tight group-hover:text-brand-blue transition-colors">
                AIMS
              </span>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-blue leading-tight">
                Healthcare College
              </span>
              <span className="text-[9px] text-brand-text/60 italic leading-tight">
                A Way to Success
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-brand-blue whitespace-nowrap',
                    isActive
                      ? 'text-brand-blue bg-brand-sky font-semibold'
                      : 'text-brand-text/80 hover:text-brand-blue hover:bg-brand-sky/60'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={cn(
                  'flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-brand-blue whitespace-nowrap',
                  isMoreActive || moreDropdownOpen
                    ? 'text-brand-blue bg-brand-sky font-semibold'
                    : 'text-brand-text/80 hover:text-brand-blue hover:bg-brand-sky/60'
                )}
                aria-expanded={moreDropdownOpen}
                aria-haspopup="true"
              >
                <span>More</span>
                <ChevronDown
                  className={cn('w-4 h-4 transition-transform duration-200', moreDropdownOpen && 'rotate-180')}
                />
              </button>

              {moreDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-brand-border py-2 z-50 animate-fade-in"
                  role="menu"
                >
                  {moreNavigation.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      role="menuitem"
                      className={cn(
                        'block px-4 py-2.5 text-sm transition-colors hover:bg-brand-lavender/40 hover:text-brand-blue',
                        location.pathname === item.href
                          ? 'text-brand-blue font-semibold bg-brand-lavender/30'
                          : 'text-brand-text/80'
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Action: Apply Now */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <PrimaryButton to="/apply" size="sm">
              Apply Now
            </PrimaryButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/apply"
              className="text-xs font-semibold bg-brand-blue text-white px-4 py-2 rounded-full hover:bg-brand-navy transition-colors shadow-sm"
            >
              Apply
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors focus-visible:outline-brand-blue"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-brand-border px-4 pt-3 pb-6 shadow-xl animate-fade-in">
          <nav className="flex flex-col space-y-1">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2.5 rounded-lg text-base font-medium transition-colors',
                    isActive
                      ? 'text-brand-blue bg-brand-lavender/60 font-semibold'
                      : 'text-brand-text/80 hover:text-brand-blue hover:bg-slate-50'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-2 pb-1 border-t border-brand-border/60 mt-2">
              <span className="px-4 text-xs font-bold text-brand-navy/60 uppercase tracking-wider">
                Explore More
              </span>
            </div>

            {moreNavigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-brand-blue bg-brand-lavender/60 font-semibold'
                      : 'text-brand-text/75 hover:text-brand-blue hover:bg-slate-50'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-2">
              <Link
                to="/apply"
                className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-navy text-white py-3 rounded-xl font-semibold shadow-md transition-colors"
              >
                <span>Apply Now for Next Intake</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
