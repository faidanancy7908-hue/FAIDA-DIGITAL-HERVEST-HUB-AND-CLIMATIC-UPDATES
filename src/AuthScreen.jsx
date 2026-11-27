import React, { useState } from 'react';
import { Mail, Lock, User, Building2, Heart, ShoppingCart, ArrowRight, ShieldCheck, Sparkles, Crown, Layout, Eye, EyeOff, AlertTriangle, Clock } from 'lucide-react';

const CEO_EMAIL = 'faidanancy7908@gmail.com';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const ROLES = [
  { id: 'Farmer',   label: 'Farmer',          icon: User,         color: 'emerald' },
  { id: 'Seller',   label: 'Market Seller',    icon: ShoppingCart, color: 'amber' },
  { id: 'NGO',      label: 'NGO / Initiative', icon: Heart,        color: 'blue' },
  { id: 'Ministry', label: 'Ministry',         icon: Building2,    color: 'purple' },
  { id: 'General',  label: 'Overview',         icon: Layout,       color: 'slate' },
];

const COLOR_MAP = {
  emerald: { active: 'bg-emerald-500/20 border-emerald-500 text-emerald-400', hover: 'hover:border-emerald-700 hover:text-emerald-400' },
  amber:   { active: 'bg-amber-500/20 border-amber-500 text-amber-400',       hover: 'hover:border-amber-700 hover:text-amber-400' },
  blue:    { active: 'bg-white/20 border-white/50 text-white',                hover: 'hover:border-white/40 hover:text-white' },
  purple:  { active: 'bg-purple-500/20 border-purple-500 text-purple-400',    hover: 'hover:border-purple-700 hover:text-purple-400' },
  slate:   { active: 'bg-slate-500/20 border-slate-400 text-slate-300',       hover: 'hover:border-slate-500 hover:text-slate-300' },
};

export default function AuthScreen({ onLogin }) {
  const [isLogin, setIsLogin]           = useState(true);
  const [email, setEmail]               = useState('');
  const [name, setName]                 = useState('');
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole]                 = useState('Farmer');
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState('');
  const [blocked, setBlocked]           = useState(null); // null | { reason, trialDaysLeft }
  const [trialInfo, setTrialInfo]       = useState(null); // { daysLeft }

  const isCEO = email.trim().toLowerCase() === CEO_EMAIL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBlocked(null);
    if (!email || !password) {
      setError('Please enter both email/contact and password.');
      return;
    }

    setLoading(true);

    // CEO bypass — no API check needed
    if (isCEO) {
      await registerLogin(CEO_EMAIL, 'Faida Nancy', 'Admin');
      onLogin('Admin', { email: CEO_EMAIL, displayName: 'Faida Nancy', title: 'Managing Director / CEO / Supervisor' });
      setLoading(false);
      return;
    }

    try {
      // Register login & get user status
      const displayName = name.trim() || email.split('@')[0];
      const result = await registerLogin(email.trim().toLowerCase(), displayName, role);

      if (result.blocked) {
        setBlocked({ reason: result.blockedReason, trialDaysLeft: 0 });
        setLoading(false);
        return;
      }

      // Show trial warning if < 7 days left
      if (result.trialDaysLeft <= 7 && !result.subscribed) {
        setTrialInfo({ daysLeft: result.trialDaysLeft });
      }

      onLogin(role, { email: email.trim().toLowerCase(), displayName, trialDaysLeft: result.trialDaysLeft, subscribed: result.subscribed });
    } catch (err) {
      // Network error — allow login but warn
      console.warn('Could not reach server:', err);
      const displayName = name.trim() || email.split('@')[0];
      onLogin(role, { email: email.trim().toLowerCase(), displayName });
    }

    setLoading(false);
  };

  const registerLogin = async (emailKey, displayName, roleVal) => {
    try {
      const res = await fetch(`${API_BASE}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailKey, displayName, role: roleVal })
      });
      return await res.json();
    } catch { return {}; }
  };

  // ── Blocked screen ──────────────────────────────────────────────────────
  if (blocked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{background:'linear-gradient(135deg,#fee2e2 0%,#ffffff 50%,#fef9c3 100%)'}}>
        <div className="max-w-md w-full bg-white rounded-3xl border border-red-200 shadow-2xl p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <AlertTriangle size={32} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide">Account Blocked</h2>
            <p className="text-slate-500 text-sm mt-2">Your access to FAIDA Digital Climate Response has been restricted.</p>
          </div>
          <div className="p-4 bg-red-50 rounded-2xl border border-red-200 text-left">
            <p className="text-sm font-bold text-red-700 uppercase tracking-wider mb-1">Reason</p>
            <p className="text-sm text-red-600">{blocked.reason || 'Trial period expired. Please subscribe to continue.'}</p>
          </div>
          <div className="space-y-3">
            <a href="https://wa.me/256763927908" target="_blank" rel="noreferrer"
               className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all">
              💬 Contact Admin to Subscribe — +256 763 927 908
            </a>
            <button onClick={() => setBlocked(null)} className="w-full text-slate-500 text-sm hover:text-slate-700 transition-colors">
              ← Try different account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-emerald-500/30" style={{background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 40%, #f0f9ff 100%)'}}>
      {/* African Farm Background Images */}
      <div className="absolute inset-0 z-0">
        <img src="bountiful_harvest.png" alt="" className="absolute top-0 left-0 w-1/2 h-full object-cover opacity-50" />
        <img src="african_women_harvest.png" alt="" className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/15 to-white/25"></div>
      </div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-300/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="glass-panel p-8 rounded-3xl border border-emerald-200/60 shadow-2xl bg-white/80 backdrop-blur-xl">

          {/* Logo & Title */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-500/30 shadow-lg relative bg-slate-900/50 mb-4">
              <img src="farm_logo.png" alt="FAIDA Logo" className="absolute inset-0 w-full h-full object-cover object-bottom" />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-wider text-slate-800 text-center">FAIDA Harvest Hub</h1>
            <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
              <ShieldCheck size={14} /> Secure Access
            </p>
          </div>

          {/* Trial info banner */}
          {trialInfo && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center gap-3">
              <Clock size={18} className="text-amber-500 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-700">Free Trial: {trialInfo.daysLeft} day{trialInfo.daysLeft !== 1 ? 's' : ''} remaining</p>
                <p className="text-[10px] text-amber-600">Contact admin to subscribe and keep full access.</p>
              </div>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold">{error}</div>
          )}

          {/* Sign In / Register Toggle */}
          <div className="flex bg-white/50 rounded-xl p-1 mb-6 border border-emerald-200">
            <button onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${isLogin ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>
              Sign In
            </button>
            <button onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${!isLogin ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'}`}>
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">Your Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User size={16} className="text-slate-400" /></div>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                  placeholder="e.g. Achan Florence" />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">Email or Phone Contact</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail size={16} className="text-slate-400" /></div>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                  placeholder="Enter email or +256..." required />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock size={16} className="text-slate-400" /></div>
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                  placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* CEO Banner */}
            {isCEO && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/40">
                <Crown size={20} className="text-amber-400 shrink-0" />
                <div>
                  <p className="text-amber-300 text-xs font-black uppercase tracking-wider">Managing Director / CEO</p>
                  <p className="text-amber-400/70 text-[10px]">Full access to all portals — including User Management</p>
                </div>
              </div>
            )}

            {/* Role Selection */}
            {!isCEO && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">Select Your Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {ROLES.map(({ id, label, icon: Icon, color }) => {
                    const isActive = role === id;
                    const colors = COLOR_MAP[color];
                    return (
                      <button key={id} type="button" onClick={() => setRole(id)}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center ${isActive ? colors.active : `bg-slate-900 border-slate-800 text-slate-500 ${colors.hover}`}`}>
                        <Icon size={18} />
                        <span className="text-[10px] font-bold uppercase tracking-wider leading-tight">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Free Trial Notice */}
            {!isCEO && !isLogin && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2">
                <Clock size={14} className="text-emerald-600 mt-0.5 shrink-0" />
                <p className="text-xs text-emerald-700 font-semibold">
                  🎉 <strong>30-Day Free Trial</strong> starts on first login. After that, a subscription is required to maintain access.
                </p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-3.5 text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 group disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? (
                <><span className="animate-spin">⏳</span> Verifying access...</>
              ) : isCEO ? (
                <><Crown size={16} className="text-amber-300" /> Enter Admin Dashboard</>
              ) : isLogin ? (
                <>Access Hub <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
              ) : (
                <>Create Account <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500 font-medium">
          By accessing this system, you agree to the FAIDA Privacy Policy & Terms of Service.
        </div>
      </div>
    </div>
  );
}
