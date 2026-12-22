import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Plus,
  ShieldAlert,
  Trash2,
  User,
} from 'lucide-react';
import {
  SALON_INFO,
  SERVICES,
  TEAM_MEMBERS,
  TIME_SLOTS,
} from '../data/salon';
import { useSalon } from '../context/SalonContext';
import { formatINR, getTodayISO } from '../lib/storage';

export function BookingPage() {
  const {
    selectedServices,
    selectedServiceIds,
    addServiceToBooking,
    removeServiceFromBooking,
    createBooking,
  } = useSalon();

  const todayISO = getTodayISO();
  const [date, setDate] = useState(todayISO);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [stylist, setStylist] = useState(TEAM_MEMBERS[0].name);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentChoice, setPaymentChoice] = useState('pay-at-salon');
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const estimatedTotal = useMemo(
    () =>
      selectedServices.reduce(
        (sum, s) => sum + (typeof s.priceValue === 'number' ? s.priceValue : 0),
        0
      ),
    [selectedServices]
  );

  const hasOnRequest = useMemo(
    () => selectedServices.some((s) => typeof s.priceValue !== 'number'),
    [selectedServices]
  );

  const quickAddList = useMemo(
    () => SERVICES.filter((s) => !selectedServiceIds.includes(s.id)).slice(0, 4),
    [selectedServiceIds]
  );

  const handleConfirm = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setError('Please select at least one service to book.');
      return;
    }
    if (!date || date < todayISO) {
      setError('Please choose today or a future date.');
      return;
    }
    if (!timeSlot) {
      setError('Please choose a preferred time slot.');
      return;
    }
    if (customerName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digitsOnly = customerPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    const record = createBooking({
      customerName,
      customerPhone,
      date,
      timeSlot,
      stylist,
      notes,
      paymentChoice,
    });
    setConfirmedBooking(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedBooking) {
    return (
      <div className="bg-[#FBF7F2] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#C4943A]/40 shadow-xl overflow-hidden">
          <div className="plum-panel text-[#FBF7F2] px-8 py-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#D9B25F] mx-auto" />
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#EBD399]">
              Demo Booking Confirmed
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium">
              We look forward to welcoming you
            </h1>
            <p className="text-sm text-[#FBF7F2]/80">
              Booking Reference:{' '}
              <strong className="text-[#D9B25F] tracking-wider">
                {confirmedBooking.id}
              </strong>
            </p>
          </div>

          <div className="p-8 space-y-6">
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Demo payment — no money is charged.</strong> This booking is saved
                locally in your browser only so you can inspect it inside the Owner Demo
                Dashboard. Call {SALON_INFO.contact.primaryPhone} to schedule a real visit.
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-[#4B0E36]/12 py-5">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5C4456]">
                  Guest Name
                </dt>
                <dd className="font-medium text-[#2A0826] mt-0.5">
                  {confirmedBooking.customerName}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5C4456]">
                  Phone
                </dt>
                <dd className="font-medium text-[#2A0826] mt-0.5">
                  {confirmedBooking.customerPhone}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5C4456]">
                  Date & Time
                </dt>
                <dd className="font-medium text-[#2A0826] mt-0.5 tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5C4456]">
                  Preferred Specialist
                </dt>
                <dd className="font-medium text-[#2A0826] mt-0.5">
                  {confirmedBooking.stylist}
                </dd>
              </div>
            </dl>

            <div className="space-y-2.5">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#8F1545] font-medium">
                Selected Services
              </h2>
              <ul className="space-y-2 text-sm">
                {confirmedBooking.services.map((s) => (
                  <li key={s.id} className="flex justify-between gap-4">
                    <span className="text-[#261322]">{s.name}</span>
                    <span className="font-medium text-[#4B0E36] tabular-nums">
                      {s.priceDisplay}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#4B0E36]/10 flex justify-between font-display text-2xl text-[#2A0826]">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  {confirmedBooking.estimatedTotal > 0
                    ? `${formatINR(confirmedBooking.estimatedTotal)}${
                        confirmedBooking.hasOnRequestPrice ? '+' : ''
                      }`
                    : 'Confirmed at salon'}
                </span>
              </div>
              <p className="text-xs text-[#5C4456]">
                Payment choice: {confirmedBooking.paymentMethod} ({confirmedBooking.paymentStatus})
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/owner/login"
                className="flex-1 text-center py-3 px-5 rounded-full bg-[#2A0826] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.16em]"
              >
                View in Owner Demo Dashboard
              </Link>
              <Link
                to="/"
                className="flex-1 text-center py-3 px-5 rounded-full border border-[#4B0E36]/25 text-[#2A0826] text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF7F2] min-h-screen">
      {/* Header */}
      <section className="plum-panel text-[#FBF7F2] py-14 lg:py-18 border-b border-[#C4943A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 max-w-3xl">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D9B25F]">
            Appointment Request · Demo Checkout
          </span>
          <h1 className="font-display text-5xl sm:text-6xl font-medium">
            Book Appointment
          </h1>
          <p className="text-sm text-[#FBF7F2]/80">
            Select your services, date, time (11:00 AM–8:00 PM daily), and preferred
            specialist. Demo payment only — no real money is charged.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <form
          onSubmit={handleConfirm}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          noValidate
        >
          {/* Left Form Steps */}
          <div className="lg:col-span-7 space-y-6">
            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Step 1: Date & Time */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#4B0E36]/12 shadow-sm space-y-5">
              <div className="flex items-center gap-2.5">
                <CalendarDays className="w-5 h-5 text-[#8F1545]" />
                <h2 className="font-display text-3xl text-[#2A0826]">
                  1. Date & Time Slot
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayISO}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-stylist"
                    className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                  >
                    Specialist Preference
                  </label>
                  <select
                    id="booking-stylist"
                    value={stylist}
                    onChange={(e) => setStylist(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                  >
                    {TEAM_MEMBERS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#C4943A]" />
                  Available Slots (11:00 AM – 8:00 PM)
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-medium tabular-nums transition-colors ${
                          active
                            ? 'bg-[#2A0826] text-[#D9B25F] border border-[#2A0826]'
                            : 'bg-[#FBF7F2] text-[#261322] border border-[#4B0E36]/18 hover:border-[#8F1545]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Guest Details */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#4B0E36]/12 shadow-sm space-y-5">
              <div className="flex items-center gap-2.5">
                <User className="w-5 h-5 text-[#8F1545]" />
                <h2 className="font-display text-3xl text-[#2A0826]">
                  2. Your Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Riya Shah"
                    className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
                >
                  Optional Notes
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Hair length, sensitive skin preference, occasion timing..."
                  className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
                />
              </div>
            </div>

            {/* Step 3: Demo Payment Only */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#C4943A]/45 shadow-sm space-y-4">
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Demo payment — no money is charged.</strong> We never collect
                  real card numbers, CVV, or UPI PINs on this website.
                </span>
              </div>

              <h2 className="font-display text-3xl text-[#2A0826]">
                3. Payment Option (Demo Only)
              </h2>

              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 rounded-xl border border-[#4B0E36]/18 bg-[#FBF7F2] cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="pay-at-salon"
                    checked={paymentChoice === 'pay-at-salon'}
                    onChange={() => setPaymentChoice('pay-at-salon')}
                    className="mt-1 accent-[#2A0826]"
                  />
                  <span className="text-sm">
                    <strong className="block text-[#2A0826]">
                      Pay at Salon (Google Pay / NFC)
                    </strong>
                    <span className="text-xs text-[#5C4456]">
                      Confirmed on Google Maps as accepted in-store. No online charge.
                    </span>
                  </span>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl border border-[#4B0E36]/18 bg-[#FBF7F2] cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="demo-online"
                    checked={paymentChoice === 'demo-online'}
                    onChange={() => setPaymentChoice('demo-online')}
                    className="mt-1 accent-[#2A0826]"
                  />
                  <span className="text-sm">
                    <strong className="block text-[#2A0826]">
                      Simulate Demo Online Confirmation
                    </strong>
                    <span className="text-xs text-[#5C4456]">
                      Marks booking as “Demo Paid” in the Owner Dashboard preview — zero
                      real money is charged.
                    </span>
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#C4943A]/40 shadow-lg space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-3xl text-[#2A0826]">Your Selection</h2>
                <Link
                  to="/services"
                  className="text-xs uppercase tracking-[0.16em] text-[#8F1545] underline"
                >
                  Browse Menu
                </Link>
              </div>

              {selectedServices.length === 0 ? (
                <div className="py-6 text-center space-y-3 bg-[#FBF7F2] rounded-xl border border-dashed border-[#4B0E36]/25">
                  <p className="text-sm text-[#5C4456]">No services added yet.</p>
                  <Link
                    to="/services"
                    className="inline-block px-4 py-2 rounded-full bg-[#2A0826] text-[#D9B25F] text-xs uppercase tracking-[0.15em]"
                  >
                    Choose Services
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#4B0E36]/10">
                  {selectedServices.map((s) => (
                    <li key={s.id} className="py-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-[#2A0826]">{s.name}</p>
                        <p className="text-xs text-[#5C4456]">{s.duration}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-semibold text-[#4B0E36] tabular-nums">
                          {s.priceDisplay}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeServiceFromBooking(s.id)}
                          aria-label={`Remove ${s.name}`}
                          className="p-1 text-[#5C4456] hover:text-rose-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Quick Add Suggestions */}
              {quickAddList.length > 0 && (
                <div className="pt-3 border-t border-[#4B0E36]/10 space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#5C4456]">
                    Quick Add
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickAddList.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => addServiceToBooking(s.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#4B0E36]/20 bg-[#FBF7F2] text-xs text-[#261322] hover:border-[#8F1545]"
                      >
                        <Plus className="w-3 h-3 text-[#8F1545]" />
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#4B0E36]/15 space-y-1.5">
                <div className="flex justify-between font-display text-2xl text-[#2A0826]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">
                    {estimatedTotal > 0
                      ? `${formatINR(estimatedTotal)}${hasOnRequest ? '+' : ''}`
                      : 'On request'}
                  </span>
                </div>
                <p className="text-[11px] text-[#5C4456]">
                  Poster prices are reference figures (Aug 2026). Final total is confirmed
                  at the salon before service begins.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#2A0826] hover:bg-[#4B0E36] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-lg"
              >
                Confirm Demo Booking
              </button>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
