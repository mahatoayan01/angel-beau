import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, ShieldAlert } from 'lucide-react';
import { DEMO_OWNER_AUTH } from '../data/salon';
import { useSalon } from '../context/SalonContext';
import { CrestLogo } from '../components/CrestLogo';

export function OwnerLoginPage() {
  const { isOwnerLoggedIn, loginOwner } = useSalon();
  const navigate = useNavigate();

  const [email, setEmail] = useState(DEMO_OWNER_AUTH.email);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isOwnerLoggedIn) {
    return <Navigate to="/owner/dashboard" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = loginOwner(email, password);
    if (!ok) {
      setError('Invalid demo credentials. Use the demo email & password shown below.');
      return;
    }
    setError('');
    navigate('/owner/dashboard');
  };

  return (
    <div className="min-h-[82vh] bg-[#F3EAE0] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#C4943A]/40 shadow-xl overflow-hidden">
        <div className="plum-panel text-[#FBF7F2] px-8 py-8 text-center space-y-3">
          <div className="flex justify-center">
            <CrestLogo light compact />
          </div>
          <h1 className="font-display text-3xl font-medium">Owner Demo Portal</h1>
          <p className="text-xs text-[#EBD399] uppercase tracking-[0.2em]">
            Preview Access Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Demo access — not real security.</strong> Client-side preview only.
              Use:<br />
              Email: <code>{DEMO_OWNER_AUTH.email}</code>
              <br />
              Password: <code>{DEMO_OWNER_AUTH.password}</code>
            </span>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="owner-email"
              className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
            >
              Demo Email
            </label>
            <input
              id="owner-email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
            />
          </div>

          <div>
            <label
              htmlFor="owner-pass"
              className="block text-xs uppercase tracking-[0.14em] text-[#4B0E36] mb-1.5"
            >
              Demo Password
            </label>
            <input
              id="owner-pass"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Angel@123"
              className="w-full px-4 py-3 rounded-xl border border-[#4B0E36]/20 bg-[#FBF7F2] text-sm focus:outline-none focus:border-[#8F1545]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#2A0826] hover:bg-[#4B0E36] text-[#D9B25F] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Sign In to Demo Dashboard
          </button>

          <button
            type="button"
            onClick={() => {
              setEmail(DEMO_OWNER_AUTH.email);
              setPassword(DEMO_OWNER_AUTH.password);
            }}
            className="w-full text-center text-xs text-[#8F1545] hover:underline"
          >
            Auto-fill demo credentials
          </button>
        </form>
      </div>
    </div>
  );
}
