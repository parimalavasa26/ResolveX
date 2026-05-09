"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { FileText } from 'lucide-react';

const Sidebar = dynamic(() => import('@/components/dashboard/Sidebar'), { ssr: false });

export default function ComplaintsPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar role="citizen" />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">My Complaints</h1>
          <p className="text-muted-foreground">View and track all your submitted complaints.</p>
        </header>
        <div className="p-16 rounded-3xl bg-card border border-border shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-2">Coming Soon</h2>
          <p className="text-muted-foreground max-w-md">
            The detailed complaints list is currently under development. Please check the overview page for your recent complaints.
          </p>
        </div>
      </main>
    </div>
  );
}
