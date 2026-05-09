"use client";
import React, { useEffect, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { 
  Search, 
  Bell, 
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Shield,
  Map,
  Loader2,
  WifiOff,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { complaintsAPI } from '@/lib/api';
import { useSocket, useSocketEvent } from '@/lib/socket';
import type { Complaint } from '@/types';

const Sidebar = dynamic(() => import('@/components/dashboard/Sidebar'), { ssr: false });

const CitizenDashboard = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isConnected } = useSocket();

  const fetchComplaints = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await complaintsAPI.getAll();
      setComplaints(res.data.data || []);
    } catch (err: any) {
      // If 401, the interceptor handles redirect. Otherwise show error.
      if (err.response?.status !== 401) {
        setError(err.response?.data?.message || 'Failed to connect to server. Make sure MongoDB is running.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  // Real-time: listen for new complaints
  const handleNewComplaint = useCallback((payload: any) => {
    if (payload.data) {
      setComplaints(prev => [payload.data, ...prev]);
    }
  }, []);
  useSocketEvent('new_complaint', handleNewComplaint);

  // Real-time: listen for updated complaints
  const handleUpdatedComplaint = useCallback((payload: any) => {
    if (payload.data) {
      setComplaints(prev => prev.map(c => c._id === payload.data._id ? payload.data : c));
    }
  }, []);
  useSocketEvent('complaint_updated', handleUpdatedComplaint);

  // Compute stats from real data
  const stats = [
    { label: 'Total Submitted', value: complaints.length.toString(), icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'In Progress', value: complaints.filter(c => c.status === 'in_progress' || c.status === 'assigned').length.toString(), icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Resolved', value: complaints.filter(c => c.status === 'resolved').length.toString(), icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Escalated', value: complaints.filter(c => c.status === 'escalated').length.toString(), icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const statusLabel = (status: string) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar role="citizen" />
      
      <main className="flex-1 ml-64 p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, Parimala</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              Here&apos;s what&apos;s happening with your reports.
              {isConnected ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-500 font-bold">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Live
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs text-amber-500 font-bold">
                  <WifiOff size={10} /> Offline
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-brand-primary transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search complaints..." 
                className="bg-secondary/50 border border-border rounded-xl py-2.5 pl-10 pr-4 w-64 outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all"
              />
            </div>
            <button className="relative p-2.5 rounded-xl bg-secondary hover:bg-secondary/80 transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-background" />
            </button>
            <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center font-bold text-white text-sm">
               P
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{ animation: 'fadeSlideUp 0.4s ease both', animationDelay: `${i * 60}ms` }}
              className="p-6 rounded-3xl bg-card border border-border shadow-sm hover:shadow-md transition-all"
            >
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className="text-3xl font-bold mb-1">{loading ? '—' : stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Recent Complaints Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold">Recent Complaints</h2>
                <button 
                  onClick={fetchComplaints}
                  className="text-sm font-medium text-brand-primary flex items-center gap-1 hover:underline"
                >
                  <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
                </button>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
                  <p className="text-muted-foreground text-sm">Loading complaints from server...</p>
                </div>
              )}

              {/* Error State */}
              {error && !loading && (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-rose-500" />
                  </div>
                  <p className="text-rose-500 font-semibold text-center">{error}</p>
                  <button 
                    onClick={fetchComplaints}
                    className="px-5 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-blue-600 transition-all"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* Empty State */}
              {!loading && !error && complaints.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                    <Clock className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground font-semibold">No complaints found</p>
                  <Link href="/submit" className="px-5 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold">
                    Submit Your First Complaint
                  </Link>
                </div>
              )}

              {/* Data Table */}
              {!loading && !error && complaints.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border">
                        <th className="pb-4 font-semibold">Complaint</th>
                        <th className="pb-4 font-semibold">Category</th>
                        <th className="pb-4 font-semibold">Status</th>
                        <th className="pb-4 font-semibold">Priority</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {complaints.slice(0, 6).map((complaint) => (
                        <tr key={complaint._id} className="group hover:bg-secondary/30 transition-all cursor-pointer">
                          <td className="py-4">
                            <Link href={`/complaints/${complaint._id}`} className="block">
                              <div className="text-sm font-semibold group-hover:text-brand-primary transition-colors">{complaint.title}</div>
                              <div className="text-xs text-muted-foreground">{formatDate(complaint.createdAt)} • {complaint.department}</div>
                            </Link>
                          </td>
                          <td className="py-4 text-sm capitalize">{complaint.category.replace(/_/g, ' ')}</td>
                          <td className="py-4">
                            <span className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-bold",
                              complaint.status === 'resolved' ? 'bg-emerald-500/10 text-emerald-500' :
                              complaint.status === 'in_progress' ? 'bg-blue-500/10 text-blue-500' :
                              complaint.status === 'escalated' ? 'bg-rose-500/10 text-rose-500' :
                              'bg-amber-500/10 text-amber-500'
                            )}>
                              {statusLabel(complaint.status)}
                            </span>
                          </td>
                          <td className="py-4">
                            <span className={cn(
                              "text-xs font-bold",
                              complaint.priority === 'emergency' ? 'text-rose-500' :
                              complaint.priority === 'high' ? 'text-orange-500' :
                              complaint.priority === 'medium' ? 'text-amber-500' :
                              'text-emerald-500'
                            )}>
                              ● {complaint.priority.charAt(0).toUpperCase() + complaint.priority.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            {/* AI Assistant Card */}
            <div className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden border border-white/10 shadow-xl">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-[60px]" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center mb-6">
                  <Shield size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">ResolveX AI Assistant</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  &quot;Hello! I can help you draft a complaint or check the status of existing ones.&quot;
                </p>
                <Link href="/submit" className="block w-full py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-200 transition-all text-center">
                  File New Complaint
                </Link>
              </div>
            </div>

            {/* Connection Status */}
            <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
              <h3 className="text-lg font-bold mb-4">System Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                  <span className="text-sm font-medium">API Server</span>
                  <span className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-bold",
                    !error ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                  )}>
                    {!error ? '● Connected' : '● Error'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                  <span className="text-sm font-medium">Real-time</span>
                  <span className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-bold",
                    isConnected ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                  )}>
                    {isConnected ? '● Live' : '● Offline'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                  <span className="text-sm font-medium">Complaints</span>
                  <span className="text-xs font-bold text-muted-foreground">{complaints.length} total</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CitizenDashboard;
