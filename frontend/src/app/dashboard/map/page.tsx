"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { Map as MapIcon } from 'lucide-react';

const Sidebar = dynamic(() => import('@/components/dashboard/Sidebar'), { ssr: false });

export default function MapPage() {
  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar role="citizen" />
      <main className="flex-1 ml-64 p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight">City Map</h1>
          <p className="text-muted-foreground">Interactive heatmap of city-wide issues.</p>
        </header>
        <div className="p-16 rounded-3xl bg-card border border-border shadow-sm flex flex-col items-center justify-center text-center h-[60vh]">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <MapIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-2">Map View Coming Soon</h2>
          <p className="text-muted-foreground max-w-md">
            We are integrating the interactive map features. Check back later.
          </p>
        </div>
      </main>
    </div>
  );
}
