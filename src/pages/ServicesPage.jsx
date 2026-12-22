import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Check, Clock, Plus, Search } from 'lucide-react';
import { SEASONAL_OFFERS, SERVICE_CATEGORIES, SERVICES } from '../data/salon';
import { useSalon } from '../context/SalonContext';

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const { selectedServiceIds, selectedServices, toggleServiceInBooking } = useSalon();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const catMatch = activeCategory === 'all' || s.category === activeCategory;
      const textMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeCategory, query]);

  return (
    <div className="bg-[#FBF7F2] min-h-screen">
      {/* Page Hero */}
      <section className="plum-panel text-[#FBF7F2] py-16 lg:py-20 border-b border-[#C4943A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
              Women-Only Service Menu
            </span>
            <h1 className="font-display text-5xl sm:text-6xl font-medium leading-tight">
              Services & Packages
            </h1>
            <p className="text-sm sm:text-base text-[#FBF7F2]/80 leading-relaxed">
              Showing only the categories confirmed for Angel Beauty salon on Google Maps:
              hair, skin cleanup, occasion makeup & saree wrapping, waxing & threading, and
              value packages. Add treatments below to build your appointment request.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-20 bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#4B0E36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                    active
                      ? 'bg-[#2A0826] text-[#D9B25F]'
                      : 'border border-[#4B0E36]/20 text-[#4B0E36] hover:border-[#8F1545]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#5C4456] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hair, waxing, cleanup..."
              aria-label="Search services"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#4B0E36]/20 text-sm focus:outline-none focus:border-[#8F1545]"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5C4456]">
          <span>
            Showing <strong className="text-[#2A0826]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'service' : 'services'}
          </span>
          <span>
            * Poster rates from Aug 2026 Rakshabandhan offers on Google Maps — confirm
            current pricing at booking.
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#4B0E36]/12">
            <p className="font-display text-2xl text-[#2A0826]">
              No matching services found.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#2A0826] text-[#FBF7F2] text-xs uppercase tracking-[0.16em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((service) => {
              const added = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className="editorial-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#F3EAE0] overflow-hidden">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2A0826]/80 text-[#EBD399] text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm">
                      Sample Image
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/92 text-[#4B0E36] text-[10px] uppercase tracking-[0.14em] font-medium">
                      {SERVICE_CATEGORIES.find((c) => c.id === service.category)?.label}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-2xl font-semibold text-[#2A0826] leading-snug">
                          {service.name}
                        </h2>
                        <span className="font-display text-xl font-semibold text-[#8F1545] tabular-nums shrink-0 text-right">
                          {service.priceDisplay}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs text-[#5C4456]">
                        <Clock className="w-3.5 h-3.5 text-[#C4943A]" />
                        {service.duration}
                      </div>

                      <p className="text-sm text-[#5C4456] leading-relaxed">
                        {service.shortDesc}
                      </p>

                      {service.includes && (
                        <ul className="pt-2 flex flex-wrap gap-1.5">
                          {service.includes.map((inc) => (
                            <li
                              key={inc}
                              className="px-2.5 py-1 rounded-full bg-[#F3EAE0] text-[#4B0E36] text-[11px]"
                            >
                              {inc}
                            </li>
                          ))}
                        </ul>
                      )}

                      <p className="text-[11px] text-[#5C4456]/80 italic pt-1">
                        {service.priceNote}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleServiceInBooking(service.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                        added
                          ? 'bg-[#2A0826] text-[#D9B25F]'
                          : 'border border-[#2A0826] text-[#2A0826] hover:bg-[#2A0826] hover:text-[#FBF7F2]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" /> Added to Booking
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" /> Add to Booking
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Compact Note on Seasonal Poster Reference */}
        <div className="mt-16 rounded-2xl bg-[#F3EAE0] border border-[#C4943A]/35 p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8F1545] font-medium">
              Need help choosing a shade or treatment?
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#2A0826]">
              Book a slot and consult our team in person.
            </h3>
            <p className="text-sm text-[#5C4456]">{SEASONAL_OFFERS.subtitle}</p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2A0826] hover:bg-[#4B0E36] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.16em] shrink-0 self-start md:self-auto transition-colors"
          >
            <CalendarDays className="w-4 h-4" />
            Proceed to Booking
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Floating Cart Bar when services are selected */}
      {selectedServices.length > 0 && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-xl">
          <div className="plum-panel text-[#FBF7F2] rounded-full px-5 py-3 border border-[#D9B25F]/60 shadow-2xl flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm truncate">
              <strong className="text-[#D9B25F]">{selectedServices.length}</strong>{' '}
              {selectedServices.length === 1 ? 'service' : 'services'} selected for booking
            </span>
            <Link
              to="/book"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C4943A] text-[#2A0826] text-[11px] font-semibold uppercase tracking-[0.14em]"
            >
              Checkout
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
