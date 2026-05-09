"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, ShieldCheck, MapPin } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Lightweight background gradients — no animate-pulse */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/15 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-secondary/15 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold mb-6">
            <Bot size={14} />
            POWERED BY NEXT-GEN AI
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Smart City. <br />
            <span className="text-gradient">Smarter Resolve.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
            The futuristic AI-driven complaint routing system. Submit issues via voice, text, or images and watch AI handle the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/submit"
              className="px-8 py-4 rounded-2xl bg-brand-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors shadow-xl shadow-blue-500/20 group">
              Report an Issue
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/login"
              className="px-8 py-4 rounded-2xl bg-secondary text-foreground font-bold flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors">
              Track Status
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {['#3b82f6','#06b6d4','#8b5cf6','#f59e0b'].map((color, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: color }}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Joined by <span className="text-foreground font-bold">2,500+</span> citizens
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900 aspect-square md:aspect-auto md:h-[550px] flex items-center justify-center">
             <div className="text-center p-8">
               <div className="w-20 h-20 bg-brand-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                 <ShieldCheck className="text-brand-primary w-10 h-10" />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">Real-time Verification</h3>
               <p className="text-slate-400 text-sm">AI analyzing evidence for authenticity...</p>
             </div>
             
             {/* Static floating cards — no infinite animations */}
             <div className="absolute top-10 -right-4 glass p-4 rounded-2xl shadow-xl border border-white/20 w-48">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                   <MapPin className="text-emerald-500 w-4 h-4" />
                 </div>
                 <span className="text-[10px] font-bold text-slate-300">GEO-LOCATED</span>
               </div>
               <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                 <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
               </div>
             </div>

             <div className="absolute bottom-20 -left-6 glass p-4 rounded-2xl shadow-xl border border-white/20 w-56">
               <div className="flex items-center gap-2 mb-2 text-xs font-bold text-brand-primary">
                 <Bot size={14} /> AI ROUTING
               </div>
               <p className="text-[10px] text-slate-300 mb-2">Routing to Municipality Dept based on image analysis.</p>
               <div className="flex gap-1">
                 <div className="w-2 h-2 rounded-full bg-brand-primary" />
                 <div className="w-2 h-2 rounded-full bg-brand-primary/60" />
                 <div className="w-2 h-2 rounded-full bg-brand-primary/30" />
               </div>
             </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-brand-primary/10 rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
