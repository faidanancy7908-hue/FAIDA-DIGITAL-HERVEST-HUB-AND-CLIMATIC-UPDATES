import React, { useState } from 'react';
import { Mail, Lock, User, Building2, Heart, ShoppingCart, ArrowRight, ShieldCheck, Sparkles, Crown, Layout, Eye, EyeOff, AlertTriangle, Clock } from 'lucide-react';

const CEO_EMAIL = 'faidanancy7908@gmail.com';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const ROLES = [
  { id: 'Farmer',   label: 'I\'m a Farmer',      icon: User,         color: 'emerald' },
  { id: 'Seller',   label: 'Market Seller',       icon: ShoppingCart, color: 'amber' },
  { id: 'NGO',      label: 'NGO / Initiative',    icon: Heart,        color: 'blue' },
  { id: 'Ministry', label: 'Ministry Official',   icon: Building2,    color: 'purple' },
  { id: 'General',  label: 'Just Browsing',       icon: Layout,       color: 'slate' },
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
  const [blocked, setBlocked]           = useState(null);
  const [trialInfo, setTrialInfo]       = useState(null);

  const isCEO = email.trim().toLowerCase() === CEO_EMAIL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBlocked(null);
    if (!email || !password) {
      setError('Oops! Please fill in both your email/phone and password before continuing.');
      return;
    }

    setLoading(true);

    // CEO gets direct access — no server check needed
    if (isCEO) {
      await registerLogin(CEO_EMAIL, 'Faida Nancy', 'Admin');
      onLogin('Admin', { email: CEO_EMAIL, displayName: 'Faida Nancy', title: 'Managing Director / CEO / Supervisor' });
      setLoading(false);
      return;
    }

    try {
      const displayName = name.trim() || email.split('@')[0];
      const result = await registerLogin(email.trim().toLowerCase(), displayName, role);

      if (result.blocked) {
        setBlocked({ reason: result.blockedReason, trialDaysLeft: 0 });
        setLoading(false);
        return;
      }

      // Warn if trial is almost over
      if (result.trialDaysLeft <= 7 && !result.subscribed) {
        setTrialInfo({ daysLeft: result.trialDaysLeft });
      }

      onLogin(role, { email: email.trim().toLowerCase(), displayName, trialDaysLeft: result.trialDaysLeft, subscribed: result.subscribed });
    } catch (err) {
      // Server unreachable — still let them in, just log it
      console.warn('Could not reach server for login tracking:', err);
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

  // ── Blocked screen — shown when admin has blocked this user ──────────────
  if (blocked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{background:'linear-gradient(135deg,#fee2e2 0%,#ffffff 50%,#fef9c3 100%)'}}>
        <div className="max-w-md w-full bg-white rounded-3xl border border-red-200 shadow-2xl p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <AlertTriangle size={32} className="text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Your Account is Paused 😔</h2>
            <p className="text-slate-500 text-sm mt-2">
              It looks like your access to FAIDA Digital Climate Response has been temporarily paused.
              Don't worry — this can be sorted out quickly!
            </p>
          </div>
          <div className="p-4 bg-red-50 rounded-2xl border border-red-200 text-left">
            <p className="text-sm font-bold text-red-700 mb-1">Here's what happened:</p>
            <p className="text-sm text-red-600">{blocked.reason || 'Your free trial period has ended. A subscription is needed to keep going.'}</p>
          </div>
          <div className="space-y-3">
            <a href="https://wa.me/256763927908" target="_blank" rel="noreferrer"
               className="flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-all">
              💬 Chat with us on WhatsApp — +256 763 927 908
            </a>
            <button onClick={() => setBlocked(null)} className="w-full text-slate-500 text-sm hover:text-slate-700 transition-colors">
              ← Try a different account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans selection:bg-emerald-500/30" style={{background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 40%, #f0f9ff 100%)'}}>
      {/* Beautiful African Farm Background */}
      <div className="absolute inset-0 z-0">
        <img src="bountiful_harvest.png" alt="" className="absolute top-0 left-0 w-1/2 h-full object-cover opacity-50" />
        <img src="african_women_harvest.png" alt="" className="absolute top-0 right-0 w-1/2 h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/15 to-white/25"></div>
      </div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-300/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="glass-panel p-8 rounded-3xl border border-emerald-200/60 shadow-2xl bg-white/80 backdrop-blur-xl">

          {/* Logo & Welcome */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-500/30 shadow-lg relative bg-slate-900/50 mb-4">
              <img src="farm_logo.png" alt="FAIDA Logo" className="absolute inset-0 w-full h-full object-cover object-bottom" />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-wider text-slate-800 text-center">
              Welcome to FAIDA 🌿
            </h1>
            <p className="text-slate-500 text-xs text-center mt-1">
              Your smart farming companion for East Africa
            </p>
            <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mt-1 flex items-center gap-1">
              <ShieldCheck size={14} /> Safe & Secure Access
            </p>
          </div>

          {/* Trial warning banner */}
          {trialInfo && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-300 rounded-xl flex items-center gap-3">
              <Clock size={18} className="text-amber-500 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-700">
                  ⏰ Only {trialInfo.daysLeft} day{trialInfo.daysLeft !== 1 ? 's' : ''} left on your free trial!
                </p>
                <p className="text-[10px] text-amber-600">Reach out to us to subscribe and keep your full access.</p>
              </div>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold flex items-center gap-2">
              <AlertTriangle size={14} /> {error}
            </div>
          )}

          {/* Sign In / Create Account Toggle */}
          <div className="flex bg-white/50 rounded-xl p-1 mb-6 border border-emerald-200">
            <button onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${isLogin ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-slate-600'}`}>
              👋 Sign In
            </button>
            <button onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${!isLogin ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-slate-600'}`}>
              ✨ Join Us
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name — only shown when registering */}
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">What's your name?</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><User size={16} className="text-slate-400" /></div>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                    placeholder="e.g. Achan Florence" />
                </div>
              </div>
            )}

            {/* Email / Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">
                Your Email or Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Mail size={16} className="text-slate-400" /></div>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                  placeholder="your@email.com or +256 7XX XXX XXX" required />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Lock size={16} className="text-slate-400" /></div>
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-500"
                  placeholder="Your secret password" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* CEO Recognition Banner */}
            {isCEO && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/40">
                <Crown size={20} className="text-amber-400 shrink-0" />
                <div>
                  <p className="text-amber-300 text-xs font-black uppercase tracking-wider">Hello, Faida Nancy 👑</p>
                  <p className="text-amber-400/70 text-[10px]">You have full access to all portals, including the User Management dashboard.</p>
                </div>
              </div>
            )}

            {/* Role Selection — only for non-CEO */}
            {!isCEO && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider pl-1">
                  Which best describes you?
                </label>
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

            {/* Free Trial Notice — registration only */}
            {!isCEO && !isLogin && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2">
                <Clock size={14} className="text-emerald-600 mt-0.5 shrink-0" />
                <p className="text-xs text-emerald-700 font-semibold">
                  🎉 You get a <strong>FREE 30-day trial</strong> starting from your first login — no payment needed upfront!
                  After that, a small subscription helps us keep the platform running for all East African farmers.
                </p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-3.5 text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 group disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? (
                <><span className="animate-spin">⏳</span> Just a moment...</>
              ) : isCEO ? (
                <><Crown size={16} className="text-amber-300" /> Open Admin Dashboard</>
              ) : isLogin ? (
                <>Let me in 🌿 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
              ) : (
                <>Create My Account <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500 font-medium">
          By joining, you agree to FAIDA's Privacy Policy & Terms of Service. 🤝
        </div>
      </div>
    </div>
  );
}
