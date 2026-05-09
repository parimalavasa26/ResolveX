"use client";
import React, { useState, Suspense } from 'react';
import { Shield, Mail, Lock, ArrowRight, User, Phone, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authAPI } from '@/lib/api';

const Register = () => {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password) {
      setError('Name, email, and password are required.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const res = await authAPI.register({ name: form.name, email: form.email, password: form.password });
      const { data } = res.data;
      localStorage.setItem('resolvex_token', data.token);
      localStorage.setItem('resolvex_user', JSON.stringify(data));
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-background px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-brand-secondary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] -z-10" />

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
          <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
          <p className="text-muted-foreground">Join ResolveX and make your city better</p>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-card border border-border shadow-2xl">
          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3">
              <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-rose-500 font-medium">{error}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)}
                  placeholder="Parimala" disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
                  placeholder="name@example.com" disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input type="password" value={form.password} onChange={(e) => update('password', e.target.value)}
                  placeholder="Min. 6 characters" disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Phone (Optional)</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={20} />
                <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)}
                  placeholder="+91 98765 43210" disabled={loading}
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all disabled:opacity-50" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-4 rounded-2xl bg-brand-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/25 active:scale-[0.98] mt-4 disabled:opacity-50">
              {loading ? <><Loader2 className="animate-spin" size={20} /> Creating Account...</> : <>Create Account <ArrowRight size={20} /></>}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={16} />
              <p className="text-xs text-muted-foreground leading-relaxed">
                By signing up you agree to our Terms of Service. Your complaints will be routed to the appropriate department automatically using AI.
              </p>
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Already have an account? <Link href="/login" className="text-brand-primary font-bold hover:underline">Sign in</Link>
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

export default Register;
