import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import { useSalon } from '../context/SalonContext';
import { formatINR, getTodayISO } from '../lib/storage';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const STATUS_STYLES = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-200',
  Confirmed: 'bg-sky-100 text-sky-900 border-sky-200',
  Completed: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  Cancelled: 'bg-rose-100 text-rose-900 border-rose-200',
};

export function OwnerDashboardPage() {
  const { isOwnerLoggedIn, logoutOwner, bookings, updateBookingStatus } = useSalon();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState('All');

  if (!isOwnerLoggedIn) {
    return <Navigate to="/owner/login" replace />;
  }

  const todayISO = getTodayISO();

  const stats = useMemo(() => {
    const todays = bookings.filter((b) => b.date === todayISO);
    const activeRevenue = bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + (b.estimatedTotal || 0), 0);
    const todayRevenue = todays
      .filter((b) => b.status !== 'Cancelled')
      .reduce((sum, b) => sum + (b.estimatedTotal || 0), 0);
    const completedCount = bookings.filter((b) => b.status === 'Completed').length;
    return {
      todayCount: todays.length,
      todayRevenue,
      activeRevenue,
      totalCount: bookings.length,
      completedCount,
    };
  }, [bookings, todayISO]);

  const visibleBookings = useMemo(() => {
    if (filterStatus === 'All') return bookings;
    return bookings.filter((b) => b.status === filterStatus);
  }, [bookings, filterStatus]);

  const handleLogout = () => {
    logoutOwner();
    navigate('/owner/login');
  };

  return (
    <div className="bg-[#FBF7F2] min-h-screen pb-16">
      {/* Header Band */}
      <section className="plum-panel text-[#FBF7F2] py-12 border-b border-[#C4943A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#D9B25F]">
              Angel Beauty salon · Demo Owner View
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">
              Appointments Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D9B25F]/45 text-xs uppercase tracking-[0.16em] text-[#FBF7F2] hover:bg-[#C4943A] hover:text-[#2A0826] transition-colors self-start sm:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Demo Notice */}
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Demo dashboard — not real security.</strong> Pre-loaded records labeled
            &ldquo;Sample&rdquo; are fictional examples for preview. New bookings made on
            this browser appear automatically via <code>localStorage</code>.
          </span>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#4B0E36]/12 shadow-sm">
            <div className="flex items-center justify-between text-[#8F1545] mb-3">
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                Today&rsquo;s Appointments
              </span>
              <CalendarCheck className="w-4 h-4" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#2A0826] tabular-nums">
              {stats.todayCount}
            </p>
            <p className="text-xs text-[#5C4456] mt-1">Date: {todayISO}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#4B0E36]/12 shadow-sm">
            <div className="flex items-center justify-between text-[#8F1545] mb-3">
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                Today&rsquo;s Est. Revenue
              </span>
              <IndianRupee className="w-4 h-4" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#2A0826] tabular-nums">
              {formatINR(stats.todayRevenue)}
            </p>
            <p className="text-xs text-[#5C4456] mt-1">Demo figures (incl. samples)</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#4B0E36]/12 shadow-sm">
            <div className="flex items-center justify-between text-[#8F1545] mb-3">
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                Total Active Pipeline
              </span>
              <CreditCard className="w-4 h-4" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#2A0826] tabular-nums">
              {formatINR(stats.activeRevenue)}
            </p>
            <p className="text-xs text-[#5C4456] mt-1">
              Excludes cancelled bookings
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#4B0E36]/12 shadow-sm">
            <div className="flex items-center justify-between text-[#8F1545] mb-3">
              <span className="text-[11px] uppercase tracking-[0.16em] font-medium">
                Completed Visits
              </span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <p className="font-display text-4xl font-semibold text-[#2A0826] tabular-nums">
              {stats.completedCount} / {stats.totalCount}
            </p>
            <p className="text-xs text-[#5C4456] mt-1">All recorded bookings</p>
          </div>
        </div>

        {/* Filter Pills & Bookings Table */}
        <div className="bg-white rounded-2xl border border-[#4B0E36]/12 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#4B0E36]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-3xl text-[#2A0826]">
              Bookings & Payment History
            </h2>
            <div className="flex flex-wrap gap-2">
              {['All', ...STATUS_OPTIONS].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    filterStatus === status
                      ? 'bg-[#2A0826] text-[#D9B25F]'
                      : 'bg-[#F3EAE0] text-[#4B0E36] hover:bg-[#E8DDD0]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[820px]">
              <thead className="bg-[#F3EAE0] text-[11px] uppercase tracking-[0.16em] text-[#4B0E36]">
                <tr>
                  <th className="py-3.5 px-5">ID</th>
                  <th className="py-3.5 px-5">Client</th>
                  <th className="py-3.5 px-5">Services</th>
                  <th className="py-3.5 px-5">Date & Time</th>
                  <th className="py-3.5 px-5">Estimate & Payment</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4B0E36]/10">
                {visibleBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-[#FBF7F2]/70">
                    <td className="py-4 px-5 align-top">
                      <span className="font-medium text-[#2A0826] tabular-nums block">
                        {booking.id}
                      </span>
                      {booking.isSample ? (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#F3EAE0] text-[#5C4456] text-[10px] uppercase tracking-wider">
                          Sample
                        </span>
                      ) : (
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#2A0826] text-[#D9B25F] text-[10px] uppercase tracking-wider">
                          New
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5 align-top">
                      <p className="font-medium text-[#2A0826]">{booking.customerName}</p>
                      <p className="text-xs text-[#5C4456]">{booking.customerPhone}</p>
                      <p className="text-xs text-[#8F1545] mt-0.5">
                        Stylist: {booking.stylist}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top max-w-xs">
                      <ul className="space-y-1 text-xs text-[#261322]">
                        {booking.services.map((s) => (
                          <li key={s.id}>• {s.name}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-4 px-5 align-top tabular-nums whitespace-nowrap">
                      <p className="font-medium text-[#2A0826]">{booking.date}</p>
                      <p className="text-xs text-[#5C4456]">{booking.timeSlot}</p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <p className="font-semibold text-[#4B0E36] tabular-nums">
                        {booking.estimatedTotal > 0
                          ? `${formatINR(booking.estimatedTotal)}${
                              booking.hasOnRequestPrice ? '+' : ''
                            }`
                          : 'On request'}
                      </p>
                      <p className="text-xs text-[#5C4456] mt-0.5">
                        {booking.paymentStatus}
                      </p>
                    </td>
                    <td className="py-4 px-5 align-top">
                      <select
                        aria-label={`Update status for ${booking.id}`}
                        value={booking.status}
                        onChange={(e) =>
                          updateBookingStatus(booking.id, e.target.value)
                        }
                        className={`px-3 py-1.5 rounded-full border text-xs font-medium focus:outline-none ${
                          STATUS_STYLES[booking.status] || ''
                        }`}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {visibleBookings.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-sm text-[#5C4456]"
                    >
                      No bookings match the selected status filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
