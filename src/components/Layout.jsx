import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CalendarDays, Lock, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { OPENING_HOURS, SALON_INFO } from '../data/salon';
import { useSalon } from '../context/SalonContext';
import { CrestLogo } from './CrestLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/location', label: 'Location' },
  { to: '/contact', label: 'Contact' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { selectedServices, isOwnerLoggedIn } = useSalon();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = `https://wa.me/${SALON_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.contact.whatsappPrefill
  )}`;

  const headerSolid = !isHome || scrolled || menuOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7F2] text-[#261322]">
      {/* Delicate top announcement strip */}
      <div className="bg-[#2A0826] text-[#EBD399] border-b border-[#C4943A]/25 text-[11px] tracking-[0.18em] uppercase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <span className="truncate">
            {SALON_INFO.exclusivityLabel} · Thaltej, Ahmedabad
          </span>
          <span className="hidden sm:inline text-[#FBF7F2]/80">
            Open Daily · 11:00 AM – 8:00 PM
          </span>
          <a
            href={SALON_INFO.contact.primaryPhoneHref}
            className="shrink-0 hover:text-white transition-colors"
          >
            {SALON_INFO.contact.primaryPhone}
          </a>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          headerSolid
            ? 'bg-[#2A0826]/95 backdrop-blur-md border-b border-[#C4943A]/25 shadow-lg shadow-[#2A0826]/10'
            : 'bg-[#2A0826] border-b border-[#C4943A]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Angel Beauty salon home" className="shrink-0">
            <CrestLogo light />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#D9B25F]'
                      : 'text-[#FBF7F2]/85 hover:text-[#D9B25F]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`block h-px mt-1 transition-all duration-300 ${
                        isActive ? 'w-full bg-[#D9B25F]' : 'w-0 bg-[#D9B25F]'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#FBF7F2]/70 hover:text-[#D9B25F] transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              {isOwnerLoggedIn ? 'Dashboard' : 'Owner'}
            </Link>

            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C4943A] hover:bg-[#D9B25F] text-[#2A0826] text-[12px] font-medium uppercase tracking-[0.16em] transition-colors"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Book Now
              {selectedServices.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#2A0826] text-[#FBF7F2] text-[10px]">
                  {selectedServices.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C4943A]/40 text-[#FBF7F2]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#C4943A]/20 bg-[#2A0826] px-5 pt-4 pb-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block py-3 border-b border-[#FBF7F2]/10 text-sm uppercase tracking-[0.18em] ${
                    isActive ? 'text-[#D9B25F]' : 'text-[#FBF7F2]/90'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#C4943A] text-[#2A0826] text-xs font-medium uppercase tracking-[0.18em]"
            >
              <CalendarDays className="w-4 h-4" />
              Book Appointment
              {selectedServices.length > 0 ? ` (${selectedServices.length})` : ''}
            </Link>
            <Link
              to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
              className="flex items-center justify-center gap-1.5 pt-3 text-xs uppercase tracking-[0.18em] text-[#FBF7F2]/70"
            >
              <Lock className="w-3.5 h-3.5" />
              {isOwnerLoggedIn ? 'Owner Dashboard' : 'Owner Demo Login'}
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Editorial Deep Plum Footer */}
      <footer className="plum-panel text-[#FBF7F2] border-t border-[#C4943A]/25 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-5">
              <CrestLogo light />
              <p className="font-display italic text-xl text-[#EBD399]">
                “{SALON_INFO.tagline}”
              </p>
              <p className="text-sm text-[#FBF7F2]/75 leading-relaxed max-w-sm">
                {SALON_INFO.listingName} — a {SALON_INFO.exclusivityLabel.toLowerCase()} in
                Thaltej, Ahmedabad, known for polite care, hygienic treatments, and
                thoughtful personal attention.
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D9B25F]">
                Demo website · Appointments saved in browser only
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#D9B25F]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FBF7F2]/80">
                <li>
                  <Link to="/" className="hover:text-[#D9B25F] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#D9B25F] transition-colors">
                    Services & Packages
                  </Link>
                </li>
                <li>
                  <Link to="/book" className="hover:text-[#D9B25F] transition-colors">
                    Book Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/location" className="hover:text-[#D9B25F] transition-colors">
                    Location & Hours
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#D9B25F] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to={isOwnerLoggedIn ? '/owner/dashboard' : '/owner/login'}
                    className="hover:text-[#D9B25F] transition-colors"
                  >
                    Owner Demo Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#D9B25F]">
                Opening Hours
              </h3>
              <ul className="space-y-1.5 text-sm text-[#FBF7F2]/80">
                {OPENING_HOURS.map((entry) => (
                  <li key={entry.day} className="flex justify-between gap-4 max-w-xs">
                    <span className="text-[#FBF7F2]/65">{entry.day}</span>
                    <span className="tabular-nums">{entry.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#FBF7F2]/55">
                Holiday hours may vary — call ahead to confirm.
              </p>
            </div>

            {/* Visit & Contact */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#D9B25F]">
                Visit Us
              </h3>
              <div className="flex items-start gap-2.5 text-sm text-[#FBF7F2]/80 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D9B25F] shrink-0 mt-1" />
                <span>{SALON_INFO.address.full}</span>
              </div>
              <div className="space-y-1.5 text-sm text-[#FBF7F2]/85">
                <a
                  href={SALON_INFO.contact.primaryPhoneHref}
                  className="flex items-center gap-2.5 hover:text-[#D9B25F] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D9B25F]" />
                  {SALON_INFO.contact.primaryPhone}
                </a>
                <a
                  href={SALON_INFO.contact.secondaryPhoneHref}
                  className="flex items-center gap-2.5 hover:text-[#D9B25F] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D9B25F]/75" />
                  {SALON_INFO.contact.secondaryPhone} (from menu poster)
                </a>
              </div>
              <a
                href={SALON_INFO.links.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-xs uppercase tracking-[0.18em] text-[#D9B25F] border-b border-[#D9B25F]/50 pb-0.5 hover:text-white transition-colors"
              >
                Open Google Maps Listing →
              </a>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#C4943A]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF7F2]/55">
            <span>
              © {new Date().getFullYear()} {SALON_INFO.listingName}. Static demo website.
            </span>
            <span>
              Google Rating: {SALON_INFO.rating}★ ({SALON_INFO.reviewCount} reviews) · No real payments processed.
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp / Call Action (desktop & tablet) */}
      <div className="hidden sm:flex fixed right-5 bottom-6 z-30 flex-col gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Enquire on WhatsApp"
          title="WhatsApp enquiry"
          className="group flex items-center justify-center w-12 h-12 rounded-full bg-[#2A0826] border border-[#C4943A]/60 text-[#D9B25F] shadow-xl hover:bg-[#8F1545] hover:text-white transition-all"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href={SALON_INFO.contact.primaryPhoneHref}
          aria-label="Call Angel Beauty salon"
          title={`Call ${SALON_INFO.contact.primaryPhone}`}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-[#C4943A] text-[#2A0826] shadow-xl hover:bg-[#D9B25F] transition-all"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* Sticky Mobile Bottom Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-[#2A0826]/95 backdrop-blur-md border-t border-[#C4943A]/35 px-4 py-3 flex items-center gap-3">
        <a
          href={SALON_INFO.contact.primaryPhoneHref}
          className="flex items-center justify-center w-11 h-11 rounded-full border border-[#C4943A]/50 text-[#D9B25F] shrink-0"
          aria-label="Call salon"
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center w-11 h-11 rounded-full border border-[#C4943A]/50 text-[#D9B25F] shrink-0"
          aria-label="WhatsApp salon"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
        <Link
          to="/book"
          className="flex-1 flex items-center justify-center gap-2 h-11 rounded-full bg-[#C4943A] text-[#2A0826] text-xs font-semibold uppercase tracking-[0.16em]"
        >
          <CalendarDays className="w-4 h-4" />
          Book Now
          {selectedServices.length > 0 ? ` (${selectedServices.length})` : ''}
        </Link>
      </div>
    </div>
  );
}
