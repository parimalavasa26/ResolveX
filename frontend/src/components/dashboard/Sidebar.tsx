"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Map, 
  BarChart3, 
  Settings, 
  LogOut, 
  Shield,
  Bell,
  Search,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = ({ role = 'citizen' }) => {
  const pathname = usePathname();

  const citizenLinks = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Complaints', href: '/dashboard/complaints', icon: FileText },
    { name: 'City Map', href: '/dashboard/map', icon: Map },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  const officerLinks = [
    { name: 'Dashboard', href: '/officer', icon: LayoutDashboard },
    { name: 'Assigned', href: '/officer/assigned', icon: FileText },
    { name: 'Map View', href: '/officer/map', icon: Map },
    { name: 'Analytics', href: '/officer/analytics', icon: BarChart3 },
  ];

  const adminLinks = [
    { name: 'Supervision', href: '/admin', icon: LayoutDashboard },
    { name: 'All Complaints', href: '/admin/all', icon: FileText },
    { name: 'Dept Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'Heatmaps', href: '/admin/heatmaps', icon: Map },
    { name: 'User Mgmt', href: '/admin/users', icon: Shield },
  ];

  const links = role === 'super_admin' || role === 'admin' 
    ? adminLinks 
    : role === 'officer' 
      ? officerLinks 
      : citizenLinks;

  return (
    <div className="w-64 h-screen bg-card border-r border-border flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
          <Shield className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl">ResolveX</span>
      </div>

      <div className="px-4 py-6">
        <Link 
          href="/submit" 
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-brand-primary text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all mb-8"
        >
          <Plus size={18} />
          New Complaint
        </Link>

        <div className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                  isActive 
                    ? "bg-brand-primary/10 text-brand-primary" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon size={20} className={cn(
                  "transition-colors",
                  isActive ? "text-brand-primary" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-border">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
