import React from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { MEDIA_ASSETS, OPENING_HOURS, SALON_INFO } from '../data/salon';

export function LocationPage() {
  return (
    <div className="bg-[#FBF7F2] min-h-screen">
      {/* Header */}
      <section className="plum-panel text-[#FBF7F2] py-16 lg:py-20 border-b border-[#C4943A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 max-w-3xl">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
            Find Us in Thaltej
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-medium">
            Location & Opening Hours
          </h1>
          <p className="text-sm sm:text-base text-[#FBF7F2]/80 leading-relaxed">
            Located on the 1st Floor of Aditya Complex near Surdhara Circle, Thaltej,
            Ahmedabad. Appointments are recommended before visiting.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Map Frame */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#C4943A]/40 bg-white shadow-sm">
            <div className="aspect-[16/11] bg-[#F3EAE0]">
              <iframe
                title="Angel Beauty salon - Pooja Pandya location map"
                src={SALON_INFO.links.googleMapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#4B0E36]/10">
              <div className="text-xs text-[#5C4456]">
                <span className="font-medium text-[#2A0826]">Plus Code:</span>{' '}
                {SALON_INFO.address.plusCode}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.links.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2A0826] text-[#D9B25F] text-xs font-medium uppercase tracking-[0.14em]"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href={SALON_INFO.links.googleMaps}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4B0E36]/25 text-[#4B0E36] text-xs font-medium uppercase tracking-[0.14em]"
                >
                  Maps Listing
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Address & Hours Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-7 border border-[#4B0E36]/12 shadow-sm space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8F1545] shrink-0 mt-1" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#2A0826]">
                    {SALON_INFO.listingName}
                  </h2>
                  <p className="text-sm text-[#5C4456] mt-1 leading-relaxed">
                    {SALON_INFO.address.line1}
                    <br />
                    {SALON_INFO.address.line2}
                    <br />
                    {SALON_INFO.address.cityStatePin}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#4B0E36]/10" />

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F1545] font-medium">
                  <Clock className="w-4 h-4" />
                  Opening Hours
                </div>
                <ul className="space-y-2 text-sm">
                  {OPENING_HOURS.map((entry) => (
                    <li key={entry.day} className="flex justify-between gap-4">
                      <span className="text-[#5C4456]">{entry.day}</span>
                      <span className="font-medium text-[#2A0826] tabular-nums">
                        {entry.hours}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#5C4456]/80">
                  Public holiday hours may differ — call ahead to confirm.
                </p>
              </div>

              <div className="h-px bg-[#4B0E36]/10" />

              <div className="flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.contact.primaryPhoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C4943A] text-[#2A0826] text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {SALON_INFO.contact.primaryPhone}
                </a>
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#2A0826] text-[#2A0826] text-xs font-semibold uppercase tracking-[0.15em]"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  Book Slot
                </Link>
              </div>
            </div>

            {/* Real Interior Snapshot */}
            <div className="bg-white rounded-2xl p-3 border border-[#C4943A]/35 shadow-sm">
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F3EAE0]">
                <img
                  src={MEDIA_ASSETS.interiorMaps.src}
                  alt={MEDIA_ASSETS.interiorMaps.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-2 px-1 text-[11px] text-[#5C4456]">
                {MEDIA_ASSETS.interiorMaps.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Amenities & Accessibility (verbatim from Google Maps About tab) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F3EAE0] rounded-2xl p-6 border border-[#4B0E36]/10 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F1545] font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Salon Amenities
            </div>
            <ul className="space-y-2 text-sm text-[#261322]">
              <li>Women-only salon environment</li>
              <li>Restroom available</li>
              <li>Good for kids accompanying guests</li>
              <li>Appointment required / recommended</li>
            </ul>
          </div>

          <div className="bg-[#F3EAE0] rounded-2xl p-6 border border-[#4B0E36]/10 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F1545] font-medium">
              <CreditCard className="w-4 h-4" />
              Accepted In-Salon Payments
            </div>
            <ul className="space-y-2 text-sm text-[#261322]">
              <li>Google Pay</li>
              <li>NFC mobile payments</li>
              <li className="text-xs text-[#5C4456]">
                Online checkout on this site is demo-only — no payment is charged.
              </li>
            </ul>
          </div>

          <div className="bg-[#F3EAE0] rounded-2xl p-6 border border-[#4B0E36]/10 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8F1545] font-medium">
              <Accessibility className="w-4 h-4" />
              Accessibility Note
            </div>
            <p className="text-sm text-[#261322] leading-relaxed">
              Google Maps indicates <strong>no wheelchair-accessible entrance</strong>.
              The salon is situated on the 1st Floor of Aditya Complex. Please call ahead
              if you need entry directions or assistance.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
