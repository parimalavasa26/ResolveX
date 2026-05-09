"use client";
import React, { useState } from 'react';
import { Shield, Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authAPI } from '@/lib/api';

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await authAPI.login({ email, password });
      const { data } = res.data;

      // Store token and user info
      localStorage.setItem('resolvex_token', data.token);
      localStorage.setItem('resolvex_user', JSON.stringify(data));

      // Route based on role
      switch (data.role) {
        case 'admin':
        case 'super_admin':
          router.push('/admin');
          break;
        case 'officer':
          router.push('/officer');
          break;
        default:
          router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials or server connection.');
    } finally {
      setLoading(false);
    }
  };

  // Quick login with demo credentials
  const quickLogin = async (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
    try {
      setLoading(true);
      const res = await authAPI.login({ email: demoEmail, password: 'password123' });
      const { data } = res.data;
      localStorage.setItem('resolvex_token', data.token);
      localStorage.setItem('resolvex_user', JSON.stringify(data));
      switch (data.role) {
        case 'admin':
        case 'super_admin':
          router.push('/admin');
          break;
        case 'officer':
          router.push('/officer');
          break;
        default:
          router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Demo login failed. Run `node seed.js` in the backend directory first.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-background px-6 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-[100px] -z-10" />

      <div
        style={{ animation: 'fadeSlideUp 0.4s ease both' }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Shield className="text-white w-7 h-7" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Log in to ResolveX Smart Governance</p>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-card border border-border shadow-2xl">
          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3">
              <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-rose-500 font-medium">{error}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-bold text-muted-foreground uppercase">Password</label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-brand-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/25 active:scale-[0.98] mt-4 disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={20} /> Signing In...</>
              ) : (
                <>Sign In <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          {/* Demo Quick Login */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-4 text-muted-foreground font-bold">Quick Demo Login</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => quickLogin('citizen@resolvex.com')}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-blue-500/10 hover:bg-blue-500/20 transition-all font-semibold text-sm text-blue-500 disabled:opacity-50"
            >
              👤 Citizen
            </button>
            <button 
              onClick={() => quickLogin('officer@resolvex.com')}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 transition-all font-semibold text-sm text-amber-500 disabled:opacity-50"
            >
              🛡️ Officer
            </button>
            <button 
              onClick={() => quickLogin('admin@resolvex.com')}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-purple-500/10 hover:bg-purple-500/20 transition-all font-semibold text-sm text-purple-500 disabled:opacity-50"
            >
              ⚙️ Admin
            </button>
            <button 
              onClick={() => quickLogin('superadmin@resolvex.com')}
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 transition-all font-semibold text-sm text-rose-500 disabled:opacity-50"
            >
              🔑 Super Admin
            </button>
          </div>
        </div>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Don&apos;t have an account? <Link href="/register" className="text-brand-primary font-bold hover:underline">Sign up for free</Link>
        </p>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Login;
