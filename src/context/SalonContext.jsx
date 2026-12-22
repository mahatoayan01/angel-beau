import React, { createContext, useContext, useMemo, useState } from 'react';
import { DEMO_OWNER_AUTH, SERVICES } from '../data/salon';
import {
  generateBookingId,
  loadBookings,
  loadCart,
  loadOwnerSession,
  saveBookings,
  saveCart,
  saveOwnerSession,
} from '../lib/storage';

const SalonContext = createContext(null);

export function SalonProvider({ children }) {
  const [selectedServiceIds, setSelectedServiceIds] = useState(() => loadCart());
  const [bookings, setBookings] = useState(() => loadBookings());
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => loadOwnerSession());

  const selectedServices = useMemo(
    () =>
      selectedServiceIds
        .map((id) => SERVICES.find((s) => s.id === id))
        .filter(Boolean),
    [selectedServiceIds]
  );

  const addServiceToBooking = (serviceId) => {
    setSelectedServiceIds((prev) => {
      if (prev.includes(serviceId)) return prev;
      const next = [...prev, serviceId];
      saveCart(next);
      return next;
    });
  };

  const toggleServiceInBooking = (serviceId) => {
    setSelectedServiceIds((prev) => {
      const next = prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId];
      saveCart(next);
      return next;
    });
  };

  const removeServiceFromBooking = (serviceId) => {
    setSelectedServiceIds((prev) => {
      const next = prev.filter((id) => id !== serviceId);
      saveCart(next);
      return next;
    });
  };

  const clearBookingCart = () => {
    setSelectedServiceIds([]);
    saveCart([]);
  };

  const createBooking = ({
    customerName,
    customerPhone,
    date,
    timeSlot,
    stylist,
    notes,
    paymentChoice,
    services,
  }) => {
    const chosen = services && services.length > 0 ? services : selectedServices;
    const estimatedTotal = chosen.reduce(
      (sum, s) => sum + (typeof s.priceValue === 'number' ? s.priceValue : 0),
      0
    );
    const hasOnRequestPrice = chosen.some((s) => typeof s.priceValue !== 'number');

    const newBooking = {
      id: generateBookingId(bookings),
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      date,
      timeSlot,
      stylist,
      services: chosen.map((s) => ({
        id: s.id,
        name: s.name,
        priceDisplay: s.priceDisplay,
        priceValue: s.priceValue,
      })),
      estimatedTotal,
      hasOnRequestPrice,
      paymentMethod:
        paymentChoice === 'demo-online'
          ? 'Demo Payment — Simulated (No charge)'
          : 'Pay at Salon (Google Pay / NFC)',
      paymentStatus: paymentChoice === 'demo-online' ? 'Demo Paid' : 'Pay at Salon',
      status: 'Pending',
      notes: (notes || '').trim(),
      isSample: false,
    };

    const next = [newBooking, ...bookings];
    setBookings(next);
    saveBookings(next);
    clearBookingCart();
    return newBooking;
  };

  const updateBookingStatus = (bookingId, status) => {
    const next = bookings.map((b) => {
      if (b.id !== bookingId) return b;
      const paymentStatus =
        status === 'Cancelled'
          ? 'Demo Cancelled'
          : status === 'Completed'
          ? 'Demo Paid'
          : b.paymentStatus;
      return { ...b, status, paymentStatus };
    });
    setBookings(next);
    saveBookings(next);
  };

  const loginOwner = (email, password) => {
    const valid =
      email.trim().toLowerCase() === DEMO_OWNER_AUTH.email.toLowerCase() &&
      password === DEMO_OWNER_AUTH.password;
    if (valid) {
      setIsOwnerLoggedIn(true);
      saveOwnerSession(true);
      return true;
    }
    return false;
  };

  const logoutOwner = () => {
    setIsOwnerLoggedIn(false);
    saveOwnerSession(false);
  };

  const value = {
    selectedServiceIds,
    selectedServices,
    addServiceToBooking,
    toggleServiceInBooking,
    removeServiceFromBooking,
    clearBookingCart,
    bookings,
    createBooking,
    updateBookingStatus,
    isOwnerLoggedIn,
    loginOwner,
    logoutOwner,
  };

  return <SalonContext.Provider value={value}>{children}</SalonContext.Provider>;
}

export function useSalon() {
  const ctx = useContext(SalonContext);
  if (!ctx) throw new Error('useSalon must be used inside SalonProvider');
  return ctx;
}
