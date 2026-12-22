import { SAMPLE_BOOKINGS } from '../data/salon';

const BOOKINGS_KEY = 'angel_beauty_salon_bookings_v1';
const CART_KEY = 'angel_beauty_salon_cart_v1';
const OWNER_SESSION_KEY = 'angel_beauty_salon_owner_demo_v1';

export function loadBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(SAMPLE_BOOKINGS));
      return [...SAMPLE_BOOKINGS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SAMPLE_BOOKINGS];
  } catch {
    return [...SAMPLE_BOOKINGS];
  }
}

export function saveBookings(bookings) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch {
    // ignore storage quota errors in demo mode
  }
}

export function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(serviceIds) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(serviceIds));
  } catch {
    // ignore
  }
}

export function loadOwnerSession() {
  try {
    return sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveOwnerSession(isAuthenticated) {
  try {
    if (isAuthenticated) {
      sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return 'Price on request';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateBookingId(existingBookings = []) {
  const maxNum = existingBookings.reduce((max, b) => {
    const match = String(b.id || '').match(/(\d+)$/);
    const num = match ? Number(match[1]) : 1000;
    return Math.max(max, num);
  }, 1000);
  return `ABS-${maxNum + 1}`;
}
