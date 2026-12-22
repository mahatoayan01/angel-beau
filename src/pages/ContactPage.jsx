import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SALON_INFO } from '../data/salon';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = `https://wa.me/${SALON_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    SALON_INFO.contact.whatsappPrefill
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[0-9+\s-]{10,15}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a short message or enquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FBF7F2] min-h-screen">
      <section className="plum-panel text-[#FBF7F2] py-16 lg:py-20 border-b border-[#C4943A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 max-w-3xl">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
            Get in Touch
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-medium">
            Contact Angel Beauty salon
          </h1>
          <p className="text-sm sm:text-base text-[#FBF7F2]/80 leading-relaxed">
            Call us to confirm current service rates, seasonal offers, or appointment
            availability. Open daily from 11:00 AM to 8:00 PM.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Direct Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-7 border border-[#4B0E36]/12 shadow-sm space-y-6">
            <h2 className="font-display text-3xl text-[#2A0826]">Reach the Salon</h2>

            <div className="space-y-4 text-sm">
              <a
                href={SALON_INFO.contact.primaryPhoneHref}
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center shrink-0 text-[#8F1545] group-hover:bg-[#2A0826] group-hover:text-[#D9B25F] transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    Primary Phone (Google Maps)
                  </span>
                  <span className="text-base font-medium text-[#2A0826]">
                    {SALON_INFO.contact.primaryPhone}
                  </span>
                </div>
              </a>

              <a
                href={SALON_INFO.contact.secondaryPhoneHref}
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center shrink-0 text-[#8F1545] group-hover:bg-[#2A0826] group-hover:text-[#D9B25F] transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    Alternate Phone (Aug 2026 Poster)
                  </span>
                  <span className="text-base font-medium text-[#2A0826]">
                    {SALON_INFO.contact.secondaryPhone}
                  </span>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center shrink-0 text-[#8F1545] group-hover:bg-[#2A0826] group-hover:text-[#D9B25F] transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    WhatsApp Enquiry (Confirm Number)
                  </span>
                  <span className="text-base font-medium text-[#2A0826]">
                    Start a chat →
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center shrink-0 text-[#5C4456]">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    Email (Placeholder)
                  </span>
                  <span className="text-sm text-[#5C4456] italic">
                    {SALON_INFO.contact.emailPlaceholder}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F3EAE0] flex items-center justify-center shrink-0 text-[#8F1545]">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    Address
                  </span>
                  <span className="text-sm text-[#2A0826] leading-relaxed">
                    {SALON_INFO.address.full}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#4B0E36]/10 flex flex-wrap gap-3">
              <a
                href={SALON_INFO.links.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4B0E36]/25 text-xs uppercase tracking-[0.14em] text-[#2A0826] hover:bg-[#2A0826] hover:text-[#FBF7F2] transition-colors"
              >
                Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EAE0] text-xs text-[#5C4456]">
                <Instagram className="w-3.5 h-3.5" />
                Instagram: add handle
              </span>
            </div>
          </div>
        </div>

        {/* Enquiry Form (Static Demo) */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-7 sm:p-10 border border-[#4B0E36]/12 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                <h2 className="font-display text-3xl text-[#2A0826]">
                  Enquiry Received (Demo)
                </h2>
                <p className="text-sm text-[#5C4456] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{name}</strong>. Because this is a static demo
                  website with no backend, no email or SMS was actually sent. To reach
                  Angel Beauty salon directly, please call{' '}
                  <a
                    href={SALON_INFO.contact.primaryPhoneHref}
                    className="text-[#8F1545] underline"
                  >
                    {SALON_INFO.contact.primaryPhone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#2A0826] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.16em]"
                >
                  Send Another Demo Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#8F1545] font-medium">
                    Quick Message · Static Demo Form
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#2A0826]">
                    Send an Enquiry
                  </h2>
                  <p className="text-xs text-[#5C4456]">
                    Ask about current package pricing, bridal/engagement availability, or
                    hair treatment consultations.
                  </p>
                </div>

                {error && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Anjali Patel"
                      className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us the service or date you are enquiring about..."
                    className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2A0826] hover:bg-[#4B0E36] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Submit Demo Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
