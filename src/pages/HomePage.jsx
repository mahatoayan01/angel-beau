import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ExternalLink,
  Instagram,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  FAQS,
  GALLERY_ITEMS,
  INSTAGRAM_PLACEHOLDERS,
  MEDIA_ASSETS,
  REVIEWS,
  SALON_INFO,
  SEASONAL_OFFERS,
  SERVICES,
  TEAM_MEMBERS,
} from '../data/salon';
import { useSalon } from '../context/SalonContext';

const RITUAL_STEPS = [
  {
    num: '01',
    title: 'Reserve Your Slot',
    desc: 'Pick your preferred services, date, and time within 11 AM–8 PM daily hours.',
  },
  {
    num: '02',
    title: 'Personal Consultation',
    desc: 'Discuss hair shade, skin sensitivity, or occasion styling before your service begins.',
  },
  {
    num: '03',
    title: 'Thoughtful Care',
    desc: 'Enjoy unhurried, hygienic women-only care from a polite and experienced team.',
  },
  {
    num: '04',
    title: 'Step Out Glowing',
    desc: 'Finish refreshed with easy Google Pay or NFC mobile payment at the salon.',
  },
];

export function HomePage() {
  const { selectedServiceIds, toggleServiceInBooking } = useSalon();
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  const popularMenu = SERVICES.filter((s) => s.popular).slice(0, 6);
  const displayTeam = TEAM_MEMBERS.filter((t) => !t.isOptionOnly);
  const featuredReviews = REVIEWS.slice(0, 6);

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          1. ASYMMETRIC DEEP PLUM EDITORIAL HERO
      ================================================================ */}
      <section className="plum-panel relative text-[#FBF7F2] pt-12 pb-20 lg:pt-16 lg:pb-24 border-b border-[#C4943A]/25">
        {/* Subtle decorative hairline corner lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute top-10 left-10 w-24 h-24 border-l border-t border-[#C4943A]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute bottom-10 right-10 w-24 h-24 border-r border-b border-[#C4943A]/25"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7 animate-fade-up">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#D9B25F]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#EBD399]">
                Women Only Salon · Thaltej, Ahmedabad
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[68px] font-medium leading-[1.03] tracking-tight text-[#FBF7F2]">
              Be Beautiful,
              <span className="block italic text-[#D9B25F] font-normal mt-1">
                Be You.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#FBF7F2]/80 font-light leading-relaxed max-w-xl">
              {SALON_INFO.listingName} welcomes women to a calm, hygienic beauty parlour
              at Aditya Complex, near Surdhara Circle — offering hair care, colour, herbal
              cleanups, waxing packages, and occasion styling.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C4943A] hover:bg-[#D9B25F] text-[#2A0826] text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-lg shadow-black/20"
              >
                <CalendarDays className="w-4 h-4" />
                Book Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D9B25F]/45 hover:border-[#D9B25F] text-[#FBF7F2] text-xs font-medium uppercase tracking-[0.18em] transition-colors"
              >
                View Service Menu
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Quiet Fact Bar */}
            <div className="pt-6 border-t border-[#C4943A]/20 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#D9B25F] tabular-nums">
                  {SALON_INFO.rating}★
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#FBF7F2]/65 mt-0.5">
                  {SALON_INFO.reviewCount} Google Reviews
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#FBF7F2] tabular-nums">
                  11–8
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#FBF7F2]/65 mt-0.5">
                  Open Every Day
                </div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl text-[#FBF7F2]">
                  Women
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#FBF7F2]/65 mt-0.5">
                  Only Sanctuary
                </div>
              </div>
            </div>
          </div>

          {/* Right Layered Arch Composition */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end animate-fade-up-delay-1">
            <div className="relative w-full max-w-[430px]">
              {/* Outer hairline gold arch */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 arch-frame border border-[#C4943A]/35 pointer-events-none"
              />

              {/* Primary Arched Editorial Image */}
              <div className="relative arch-frame overflow-hidden bg-[#3E0C34] shadow-2xl shadow-black/40 aspect-[3/4]">
                <img
                  src={MEDIA_ASSETS.heroEditorial.src}
                  alt={MEDIA_ASSETS.heroEditorial.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0826]/60 via-transparent to-transparent" />
                <span className="absolute bottom-5 right-5 px-2.5 py-1 rounded-full bg-[#2A0826]/75 backdrop-blur-sm border border-[#D9B25F]/40 text-[10px] uppercase tracking-[0.16em] text-[#EBD399]">
                  Sample Image
                </span>
              </div>

              {/* Overlapping Square Detail Inset (Hair Updo inspiration) */}
              <div className="hidden sm:block absolute -bottom-6 -left-10 w-36 h-36 rounded-xl overflow-hidden border-2 border-[#D9B25F]/70 shadow-2xl shadow-black/40 bg-[#2A0826]">
                <img
                  src={MEDIA_ASSETS.hairUpdo.src}
                  alt={MEDIA_ASSETS.hairUpdo.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute bottom-1.5 inset-x-1.5 text-center rounded bg-[#2A0826]/80 text-[8px] uppercase tracking-[0.14em] text-[#EBD399] py-0.5">
                  Sample Look
                </span>
              </div>

              {/* Floating Circular Gold Crest */}
              <div className="absolute -top-4 -right-2 sm:-right-6 w-24 h-24 rounded-full bg-[#2A0826] border border-[#D9B25F] shadow-xl flex flex-col items-center justify-center text-center px-2">
                <Star className="w-4 h-4 fill-[#D9B25F] text-[#D9B25F] mb-0.5" />
                <span className="font-display text-xl leading-none text-[#FBF7F2] tabular-nums">
                  {SALON_INFO.rating}
                </span>
                <span className="text-[8px] uppercase tracking-[0.16em] text-[#EBD399] mt-1">
                  Google Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. ABOUT & REAL SALON INTERIOR SPLIT (Warm Ivory)
      ================================================================ */}
      <section className="py-20 lg:py-28 bg-[#FBF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Real Google Maps Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative p-3 border border-[#C4943A]/45 rounded-2xl bg-white shadow-sm">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F3EAE0]">
                <img
                  src={MEDIA_ASSETS.interiorMaps.src}
                  alt={MEDIA_ASSETS.interiorMaps.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-[#5C4456]">
                <span className="uppercase tracking-[0.16em] font-medium text-[#8F1545]">
                  Google Maps Photo
                </span>
                <span>{SALON_INFO.address.floorLabel}</span>
              </div>
            </div>
          </div>

          {/* Story Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-px bg-[#C4943A]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
                {SALON_INFO.aboutCopy.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.1] text-[#2A0826]">
              {SALON_INFO.aboutCopy.headline}
            </h2>

            <div className="space-y-4 text-[#5C4456] leading-relaxed text-[15px] sm:text-base">
              {SALON_INFO.aboutCopy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#4B0E36]/12">
              {SALON_INFO.aboutCopy.promisePoints.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#2A0826]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4456] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. HAIRLINE-RULED POPULAR SERVICE MENU (Silk Cream)
      ================================================================ */}
      <section className="py-20 lg:py-28 bg-[#F3EAE0] border-y border-[#4B0E36]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-px bg-[#C4943A]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
                  Curated Service Menu
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2A0826]">
                Popular Treatments
              </h2>
              <p className="text-sm sm:text-base text-[#5C4456]">
                Prices marked with <span className="font-medium text-[#2A0826]">*</span> are
                referenced from the salon’s August 2026 Google Maps seasonal posters.
                Confirm current rates when booking.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-[#4B0E36] border-b border-[#C4943A] pb-1.5 hover:text-[#8F1545] transition-colors shrink-0 self-start md:self-auto"
            >
              Browse All {SERVICES.length} Services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Two-Column Hairline Menu List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-2 bg-[#FBF7F2] p-6 sm:p-10 rounded-2xl border border-[#4B0E36]/12 shadow-sm">
            {popularMenu.map((service) => {
              const added = selectedServiceIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className="py-6 border-b border-[#4B0E36]/12 flex items-start justify-between gap-4 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-medium text-[#2A0826] group-hover:text-[#8F1545] transition-colors">
                        {service.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-[#5C4456]">
                        · {service.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C4456] leading-relaxed max-w-md">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 shrink-0">
                    <span className="font-display text-xl font-semibold text-[#4B0E36] tabular-nums whitespace-nowrap">
                      {service.priceDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleServiceInBooking(service.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.14em] font-medium transition-colors ${
                        added
                          ? 'bg-[#2A0826] text-[#D9B25F]'
                          : 'border border-[#4B0E36]/30 text-[#4B0E36] hover:bg-[#4B0E36] hover:text-[#FBF7F2]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-3 h-3" /> Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" /> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. NUMBERED 4-STEP RITUAL BAND (Deep Plum)
      ================================================================ */}
      <section className="plum-panel text-[#FBF7F2] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
              How Your Visit Flows
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              A Calm, Unhurried Ritual
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RITUAL_STEPS.map((step) => (
              <div
                key={step.num}
                className="relative pt-6 border-t border-[#C4943A]/40 space-y-2.5"
              >
                <span className="font-display text-3xl text-[#D9B25F] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#FBF7F2]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#FBF7F2]/75 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. SEASONAL WAXING PACKAGES & REAL MENU POSTERS (Warm Ivory)
      ================================================================ */}
      <section className="py-20 lg:py-28 bg-[#FBF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C4943A]" />
              {SEASONAL_OFFERS.title}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2A0826]">
              Care Packages for Women
            </h2>
            <p className="text-sm text-[#5C4456] leading-relaxed">
              {SEASONAL_OFFERS.subtitle}
            </p>
          </div>

          {/* 3 Waxing Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SEASONAL_OFFERS.waxingTiers.map((tier) => {
              const added = selectedServiceIds.includes(tier.serviceId);
              return (
                <div
                  key={tier.name}
                  className={`rounded-2xl p-8 flex flex-col justify-between transition-all ${
                    tier.featured
                      ? 'plum-panel text-[#FBF7F2] border border-[#D9B25F]/60 shadow-2xl shadow-[#2A0826]/20 md:-translate-y-2'
                      : 'editorial-card text-[#261322]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-[10px] uppercase tracking-[0.22em] font-medium ${
                          tier.featured ? 'text-[#EBD399]' : 'text-[#8F1545]'
                        }`}
                      >
                        Aug 2026 Poster
                      </span>
                      {tier.featured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#C4943A] text-[#2A0826] text-[10px] font-semibold uppercase tracking-[0.14em]">
                          Popular
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-display text-3xl font-medium ${
                        tier.featured ? 'text-[#FBF7F2]' : 'text-[#2A0826]'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <div
                      className={`mt-3 font-display text-4xl font-semibold tabular-nums ${
                        tier.featured ? 'text-[#D9B25F]' : 'text-[#4B0E36]'
                      }`}
                    >
                      {tier.price}
                    </div>
                    <div
                      className={`h-px my-6 ${
                        tier.featured ? 'bg-[#D9B25F]/30' : 'bg-[#4B0E36]/12'
                      }`}
                    />
                    <ul className="space-y-2.5 text-sm">
                      {tier.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              tier.featured ? 'text-[#D9B25F]' : 'text-[#8F1545]'
                            }`}
                          />
                          <span
                            className={
                              tier.featured ? 'text-[#FBF7F2]/88' : 'text-[#5C4456]'
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleServiceInBooking(tier.serviceId)}
                    className={`mt-8 w-full py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      added
                        ? 'bg-emerald-700 text-white'
                        : tier.featured
                        ? 'bg-[#C4943A] hover:bg-[#D9B25F] text-[#2A0826]'
                        : 'bg-[#2A0826] hover:bg-[#4B0E36] text-[#FBF7F2]'
                    }`}
                  >
                    {added ? 'Added to Booking ✓' : 'Add Package to Booking'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Original Google Maps Menu Posters */}
          <div className="pt-4">
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#5C4456]">
                Original Seasonal Menu Posters — Google Maps (Aug 2026)
              </p>
              <span className="text-xs text-[#8F1545]">Click to enlarge</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SEASONAL_OFFERS.posters.map((poster) => (
                <button
                  key={poster.src}
                  type="button"
                  onClick={() => setLightboxImage(poster)}
                  className="text-left group overflow-hidden rounded-2xl border border-[#C4943A]/40 bg-white p-2.5 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#2A0826]">
                    <img
                      src={poster.src}
                      alt={poster.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-2.5 px-1 text-xs text-[#5C4456]">{poster.caption}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          6. WORK & INSPIRATION LOOKBOOK (Silk Cream)
      ================================================================ */}
      <section className="py-20 lg:py-24 bg-[#F3EAE0] border-y border-[#4B0E36]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2.5">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
                Gallery & Lookbook
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2A0826]">
                Inside the Salon & Service Mood
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C4456] max-w-md">
              Real salon photography is labeled <strong className="text-[#8F1545]">Google Maps Photo</strong>.
              Service mood visuals are labeled <strong>Sample Image</strong> and are not
              presented as past client work.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxImage(item.image)}
                className="group text-left overflow-hidden rounded-2xl bg-white border border-[#4B0E36]/10 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DDD0]">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur-sm ${
                      item.isRealPhoto
                        ? 'bg-[#2A0826]/85 text-[#D9B25F] border border-[#D9B25F]/40'
                        : 'bg-white/90 text-[#4B0E36]'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="font-display text-xl text-[#2A0826]">
                    {item.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#C4943A] shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. MEET THE TEAM — Neutral Monogram Cards (Warm Ivory)
      ================================================================ */}
      <section className="py-20 lg:py-24 bg-[#FBF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
              The People Behind the Care
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2A0826]">
              Meet the Team
            </h2>
            <p className="text-sm text-[#5C4456]">
              Only names publicly appearing on the Google Maps listing and client reviews
              are shown here. Replace monogram placeholders with real portraits and bios in{' '}
              <code className="text-xs bg-[#F3EAE0] px-1.5 py-0.5 rounded">
                src/data/salon.js
              </code>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {displayTeam.map((member) => (
              <div
                key={member.id}
                className="editorial-card rounded-2xl p-8 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-[#2A0826] border-2 border-[#C4943A] flex items-center justify-center mb-5">
                  <span className="font-display text-2xl text-[#D9B25F] tracking-wider">
                    {member.initials}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#2A0826]">
                  {member.name}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#8F1545] mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-[#5C4456] leading-relaxed mt-4">
                  {member.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          8. VERBATIM GOOGLE REVIEWS (Silk Cream)
      ================================================================ */}
      <section className="py-20 lg:py-28 bg-[#F3EAE0] border-y border-[#4B0E36]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
                Client Voices · Verbatim from Google Maps
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#2A0826]">
                Rated {SALON_INFO.rating}★ by {SALON_INFO.reviewCount} Guests
              </h2>
            </div>

            <a
              href={SALON_INFO.links.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#4B0E36]/30 hover:bg-[#2A0826] hover:text-[#FBF7F2] text-xs font-medium uppercase tracking-[0.16em] text-[#2A0826] transition-colors self-start lg:self-auto"
            >
              Read all reviews on Google
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl p-7 border border-[#4B0E36]/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#C4943A] text-[#C4943A]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#261322]/90 leading-relaxed whitespace-pre-line">
                    “{review.text}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#4B0E36]/10">
                  <p className="font-display text-lg font-semibold text-[#2A0826]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#5C4456]">{review.meta}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-[#5C4456] text-center">
            Reviews shown verbatim as published on Google Maps. Overall distribution:{' '}
            {SALON_INFO.ratingBreakdown.map((b) => `${b.stars}★: ${b.count}`).join(' · ')}.
            Visit Google Maps to view every positive and critical review transparently.
          </p>
        </div>
      </section>

      {/* ================================================================
          9. INSTAGRAM PLACEHOLDERS (Warm Ivory)
      ================================================================ */}
      <section className="py-16 lg:py-20 bg-[#FBF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#8F1545] font-medium">
                <Instagram className="w-3.5 h-3.5" />
                Instagram · Placeholder Preview
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2A0826]">
                Follow Our Latest Looks
              </h2>
            </div>
            <p className="text-xs text-[#5C4456] max-w-sm">
              No official Instagram handle was listed on Google Maps. Add it inside{' '}
              <code className="bg-[#F3EAE0] px-1.5 py-0.5 rounded">src/data/salon.js</code>{' '}
              to connect real posts.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_PLACEHOLDERS.map((post) => (
              <div
                key={post.id}
                className="group relative aspect-square overflow-hidden rounded-xl border border-[#4B0E36]/12 bg-[#F3EAE0]"
              >
                <img
                  src={post.image.src}
                  alt={post.label}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0826]/85 via-[#2A0826]/20 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#D9B25F]">
                    Placeholder · Sample
                  </span>
                  <span className="font-display text-lg text-[#FBF7F2] leading-tight">
                    {post.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          10. FAQ ACCORDION (Silk Cream)
      ================================================================ */}
      <section className="py-20 bg-[#F3EAE0] border-t border-[#4B0E36]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#8F1545] font-medium">
              Good to Know
            </span>
            <h2 className="font-display text-4xl font-medium text-[#2A0826]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#4B0E36]/15 border-y border-[#4B0E36]/15">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-xl sm:text-2xl font-medium text-[#2A0826]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8F1545] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#5C4456] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          11. CLOSING DEEP PLUM BOOKING BANNER
      ================================================================ */}
      <section className="plum-panel text-[#FBF7F2] py-20 border-t border-[#C4943A]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
            Ready for Your Visit?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight">
            Reserve a calm chair at Angel Beauty salon.
          </h2>
          <p className="text-sm sm:text-base text-[#FBF7F2]/80 max-w-xl mx-auto">
            {SALON_INFO.address.full} · Open daily from 11:00 AM to 8:00 PM.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#C4943A] hover:bg-[#D9B25F] text-[#2A0826] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              Book Appointment
            </Link>
            <Link
              to="/location"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#D9B25F]/45 hover:border-[#D9B25F] text-[#FBF7F2] text-xs font-medium uppercase tracking-[0.18em] transition-colors"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Posters & Gallery */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-[#1A0518]/90 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#2A0826] rounded-2xl border border-[#C4943A]/40 overflow-hidden shadow-2xl"
          >
            <div className="max-h-[78vh] flex items-center justify-center bg-black/30">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-t border-[#C4943A]/20">
              <span className="text-xs sm:text-sm text-[#EBD399]">
                {lightboxImage.caption || lightboxImage.alt}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="px-4 py-1.5 rounded-full border border-[#D9B25F]/40 text-xs uppercase tracking-[0.16em] text-[#FBF7F2] hover:bg-[#C4943A] hover:text-[#2A0826] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
