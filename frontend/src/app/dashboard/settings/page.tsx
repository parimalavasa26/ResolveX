"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { Settings } from 'lucide-react';

const Sidebar = dynamic(() => import('@/components/dashboard/Sidebar'), { ssr: false });

export default function SettingsPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar role="citizen" />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences.</p>
        </header>
        <div className="p-16 rounded-3xl bg-card border border-border shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Settings className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-2">Settings Coming Soon</h2>
          <p className="text-muted-foreground max-w-md">
            Profile management and notification settings are under development.
          </p>
        </div>
      </main>
    </div>
  );
}
