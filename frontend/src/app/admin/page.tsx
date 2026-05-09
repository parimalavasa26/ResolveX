"use client";
import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  Users, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import { cn } from '@/lib/utils';
import { complaintsAPI } from '@/lib/api';
import { useSocket } from '@/lib/socket';
import type { Complaint, AnalyticsSummary } from '@/types';

const PIE_COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444', '#ec4899', '#f97316'];

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isConnected } = useSocket();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await complaintsAPI.getAll({ limit: 100 });
      setComplaints(res.data.data || []);
    } catch (err: any) {
      if (err.response?.status !== 401) {
        setError(err.response?.data?.message || 'Failed to load data. Ensure backend + MongoDB are running.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Compute analytics from live complaint data
  const total = complaints.length;
  const resolved = complaints.filter(c => c.status === 'resolved').length;
  const resolutionRate = total > 0 ? ((resolved / total) * 100).toFixed(1) : '0';
  const critical = complaints.filter(c => c.priority === 'emergency' || c.status === 'escalated').length;
  const inProgress = complaints.filter(c => c.status === 'in_progress' || c.status === 'assigned').length;

  // Category distribution for pie chart
  const categoryMap: Record<string, number> = {};
  complaints.forEach(c => {
    const cat = c.category.replace(/_/g, ' ');
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  });
  const categoryData = Object.entries(categoryMap).map(([name, value], i) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    color: PIE_COLORS[i % PIE_COLORS.length]
  }));

  // Status data for trend chart (simplified)
  const statusCounts = {
    submitted: complaints.filter(c => c.status === 'submitted').length,
    verified: complaints.filter(c => c.status === 'verified').length,
    assigned: complaints.filter(c => c.status === 'assigned').length,
    in_progress: complaints.filter(c => c.status === 'in_progress').length,
    escalated: complaints.filter(c => c.status === 'escalated').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
  };
  const trendData = Object.entries(statusCounts).map(([name, count]) => ({
    name: name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    count
  }));

  // Department efficiency
  const deptMap: Record<string, { total: number; resolved: number }> = {};
  complaints.forEach(c => {
    if (!c.department) return;
    if (!deptMap[c.department]) deptMap[c.department] = { total: 0, resolved: 0 };
    deptMap[c.department].total++;
    if (c.status === 'resolved') deptMap[c.department].resolved++;
  });
  const deptData = Object.entries(deptMap).map(([name, d]) => ({
    name,
    score: d.total > 0 ? Math.round((d.resolved / d.total) * 100) : 0,
    color: d.total > 0 && (d.resolved / d.total) > 0.7 ? 'bg-emerald-500' : 
           d.total > 0 && (d.resolved / d.total) > 0.4 ? 'bg-amber-500' : 'bg-rose-500'
  }));

  // Escalated complaints for the critical section
  const escalated = complaints
    .filter(c => c.status === 'escalated' || c.priority === 'emergency')
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex bg-background min-h-screen">
        <Sidebar role="admin" />
        <main className="flex-1 ml-64 p-8 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
            <p className="text-muted-foreground">Loading admin dashboard...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-50 dark:bg-background min-h-screen">
      <Sidebar role="admin" />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Executive Supervision</h1>
            <p className="text-muted-foreground">Smart City Operations Control Center</p>
          </div>
          <div className="flex gap-4">
             <div className={cn(
               "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold",
               isConnected 
                 ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                 : "bg-amber-500/10 text-amber-500 border-amber-500/20"
             )}>
                <div className={cn("w-2 h-2 rounded-full", isConnected ? "bg-emerald-500 animate-ping" : "bg-amber-500")} />
                {isConnected ? 'SYSTEM LIVE' : 'OFFLINE'}
             </div>
             <button onClick={fetchData} className="px-5 py-2.5 bg-brand-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2">
                <RefreshCw size={14} /> Refresh Data
             </button>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3">
            <AlertCircle className="text-rose-500 shrink-0" size={18} />
            <p className="text-sm text-rose-500 font-medium">{error}</p>
          </div>
        )}

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Complaints', value: total.toString(), icon: FileText, trend: `${total}`, isUp: true },
            { label: 'In Progress', value: inProgress.toString(), icon: TrendingUp, trend: `${inProgress}`, isUp: true },
            { label: 'Resolution Rate', value: `${resolutionRate}%`, icon: CheckCircle2, trend: `${resolved} resolved`, isUp: true },
            { label: 'Critical Issues', value: critical.toString(), icon: AlertTriangle, trend: `${critical} active`, isUp: critical > 0, critical: true },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-card border border-border shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", card.critical ? "bg-rose-500/10" : "bg-brand-primary/10")}>
                  <card.icon className={cn("w-6 h-6", card.critical ? "text-rose-500" : "text-brand-primary")} />
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{card.value}</div>
              <div className="text-sm text-muted-foreground">{card.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Status Distribution Bar Chart */}
          <div className="lg:col-span-2 p-8 rounded-3xl bg-card border border-border shadow-sm">
            <h3 className="font-bold text-lg mb-8">Complaint Pipeline</h3>
            {trendData.length > 0 ? (
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11}} angle={-15} textAnchor="end" height={60} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} allowDecimals={false} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[350px] flex items-center justify-center text-muted-foreground">No data available</div>
            )}
          </div>

          {/* Pie Chart */}
          <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
             <h3 className="font-bold text-lg mb-8">Issue Distribution</h3>
             {categoryData.length > 0 ? (
               <>
                 <div className="h-[220px]">
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value">
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                      </PieChart>
                   </ResponsiveContainer>
                 </div>
                 <div className="space-y-3 mt-4">
                    {categoryData.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                           <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                           <span className="text-muted-foreground">{item.name}</span>
                        </div>
                        <span className="font-bold">{item.value}</span>
                      </div>
                    ))}
                 </div>
               </>
             ) : (
               <div className="h-[250px] flex items-center justify-center text-muted-foreground">No data</div>
             )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Clock className="text-brand-primary" size={20} />
                Critical Escalations
              </h3>
              {escalated.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground text-sm">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3 opacity-50" />
                  No critical escalations. All clear! ✅
                </div>
              ) : (
                <div className="space-y-4">
                  {escalated.map((e) => (
                    <div key={e._id} className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-bold text-rose-500 uppercase mb-1">
                          {e.department} • {e.priority}
                        </div>
                        <div className="font-bold text-sm">{e.title}</div>
                      </div>
                      <span className="px-3 py-1.5 bg-rose-500 text-white rounded-xl text-xs font-bold shrink-0">
                        {e.status.replace(/_/g, ' ').toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
           </div>

           <div className="p-8 rounded-3xl bg-card border border-border shadow-sm">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <MapPin className="text-brand-primary" size={20} />
                Department Efficiency
              </h3>
              {deptData.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground text-sm">No department data yet.</div>
              ) : (
                <div className="space-y-6">
                  {deptData.map((d) => (
                    <div key={d.name}>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium">{d.name}</span>
                        <span className="font-bold">{d.score}%</span>
                      </div>
                      <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${d.score}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={cn("h-full rounded-full", d.color)} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
           </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
