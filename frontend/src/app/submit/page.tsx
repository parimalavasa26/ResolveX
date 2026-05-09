"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Camera, 
  Mic, 
  Upload, 
  MapPin, 
  ChevronRight, 
  ChevronLeft,
  FileText,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Bot
} from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import { cn } from '@/lib/utils';
import { complaintsAPI } from '@/lib/api';

const CATEGORIES = [
  { value: 'pothole', label: 'Pothole / Road Damage' },
  { value: 'water_leakage', label: 'Water Leakage / Pipeline' },
  { value: 'electricity', label: 'Electricity / Power' },
  { value: 'garbage', label: 'Garbage / Waste' },
  { value: 'traffic', label: 'Traffic / Signals' },
  { value: 'public_safety', label: 'Public Safety' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'cybercrime', label: 'Cybercrime' },
  { value: 'other', label: 'Other' },
];

const PRIORITIES = [
  { value: 'low', label: 'Low', color: 'text-emerald-500' },
  { value: 'medium', label: 'Medium', color: 'text-amber-500' },
  { value: 'high', label: 'High', color: 'text-orange-500' },
  { value: 'emergency', label: 'Emergency', color: 'text-rose-500' },
];

const SubmitComplaint = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [mediaType, setMediaType] = useState<'text' | 'voice' | 'image' | null>(null);

  // Form data
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('pothole');
  const [priority, setPriority] = useState('medium');
  const [address, setAddress] = useState('Jubilee Hills, Hyderabad, TS, India');
  const [anonymous, setAnonymous] = useState(false);

  // AI analysis result (simulated)
  const [aiResult, setAiResult] = useState<any>(null);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      setAiResult({
        detectedCategory: CATEGORIES.find(c => c.value === category)?.label || category,
        urgency: priority === 'emergency' ? 'Critical' : priority === 'high' ? 'High (Risk Detected)' : 'Medium',
        department: getDepartment(category),
        verificationScore: (90 + Math.random() * 9.5).toFixed(1),
        summary: `AI analysis: "${title}". ${description.substring(0, 120)}...`
      });
      setIsAnalyzing(false);
      nextStep();
    }, 2500);
  };

  const getDepartment = (cat: string) => {
    const map: Record<string, string> = {
      pothole: 'GHMC - Road Maintenance',
      water_leakage: 'Water Board',
      electricity: 'TSSPDCL - Electricity',
      garbage: 'Sanitation Department',
      traffic: 'Traffic Police',
      public_safety: 'Police Department',
      healthcare: 'Health Department',
      cybercrime: 'Cyber Crime Cell',
      other: 'General Administration'
    };
    return map[cat] || 'General Administration';
  };

  const handleSubmit = async () => {
    setSubmitError('');
    try {
      setIsSubmitting(true);
      await complaintsAPI.create({
        title,
        description,
        category,
        priority,
        location: { address },
        anonymous
      });
      router.push('/dashboard');
    } catch (err: any) {
      setSubmitError(err.response?.data?.message || 'Failed to submit. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar role="citizen" />
      
      <main className="flex-1 ml-64 p-8 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="flex items-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                  step >= s ? "bg-brand-primary text-white" : "bg-secondary text-muted-foreground"
                )}>
                  {s}
                </div>
                <div className={cn(
                  "h-1 flex-1 rounded-full",
                  step > s ? "bg-brand-primary" : "bg-secondary"
                )} />
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Choose Input Method */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="text-center mb-10">
                  <h1 className="text-4xl font-bold mb-4">How would you like to report?</h1>
                  <p className="text-muted-foreground">Select your preferred method. Our AI handles all formats.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { id: 'text' as const, icon: FileText, label: 'Text Description', desc: 'Type details manually' },
                    { id: 'voice' as const, icon: Mic, label: 'Voice Memo', desc: 'Talk to the assistant' },
                    { id: 'image' as const, icon: Camera, label: 'Photo/Video', desc: 'Visual evidence' },
                  ].map((item) => (
                    <button key={item.id} onClick={() => { setMediaType(item.id); nextStep(); }}
                      className="p-8 rounded-3xl bg-card border border-border hover:border-brand-primary hover:shadow-xl hover:shadow-brand-primary/5 transition-all text-center group">
                      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary/10 transition-all">
                        <item.icon className="w-8 h-8 text-muted-foreground group-hover:text-brand-primary transition-all" />
                      </div>
                      <h3 className="font-bold mb-2">{item.label}</h3>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Fill Details */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="p-8 rounded-3xl bg-card border border-border shadow-lg space-y-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    {mediaType === 'text' && <><FileText className="text-brand-primary" /> Describe the Issue</>}
                    {mediaType === 'voice' && <><Mic className="text-brand-primary" /> Voice Input</>}
                    {mediaType === 'image' && <><Camera className="text-brand-primary" /> Upload Evidence</>}
                  </h2>

                  {/* Title */}
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">Complaint Title</label>
                    <input 
                      type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                      placeholder="E.g., Major Pothole on MG Road"
                      className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">Detailed Description</label>
                    {mediaType === 'voice' ? (
                      <div className="p-8 text-center">
                        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-20 h-20 rounded-full bg-brand-primary/10 flex items-center justify-center mx-auto mb-6 border-4 border-brand-primary/20">
                          <Mic className="text-brand-primary w-8 h-8" />
                        </motion.div>
                        <p className="text-muted-foreground text-sm mb-4">AI speech-to-text simulation</p>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                          placeholder="Transcribed text will appear here..."
                          className="w-full h-24 bg-secondary/50 border border-border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-primary/20 resize-none" />
                      </div>
                    ) : mediaType === 'image' ? (
                      <>
                        <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center hover:bg-secondary/30 transition-all cursor-pointer mb-4 group">
                          <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3 group-hover:text-brand-primary" />
                          <p className="font-semibold">Click to upload or drag and drop</p>
                          <p className="text-xs text-muted-foreground mt-1">JPG, PNG, MP4 (Max 50MB)</p>
                        </div>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                          placeholder="Add more details about the image/video..."
                          className="w-full h-24 bg-secondary/50 border border-border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-primary/20 resize-none" />
                      </>
                    ) : (
                      <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide details — location, severity, timing, etc."
                        className="w-full h-36 bg-secondary/50 border border-border rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-primary/20 resize-none" />
                    )}
                  </div>

                  {/* Category + Priority */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">Category</label>
                      <select value={category} onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand-primary/20">
                        {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase mb-2 block">Priority</label>
                      <select value={priority} onChange={(e) => setPriority(e.target.value)}
                        className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand-primary/20">
                        {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                    <MapPin className="text-blue-500 shrink-0" size={20} />
                    <div className="flex-1">
                      <div className="text-xs font-bold text-blue-500 uppercase">Location</div>
                      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-transparent text-sm font-medium outline-none" />
                    </div>
                  </div>

                  {/* Anonymous toggle */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)}
                      className="w-5 h-5 rounded accent-brand-primary" />
                    <span className="text-sm font-medium">Submit anonymously</span>
                  </label>

                  {/* Actions */}
                  <div className="flex gap-4 pt-2">
                    <button onClick={prevStep} className="flex-1 py-4 rounded-2xl bg-secondary font-bold flex items-center justify-center gap-2">
                      <ChevronLeft size={20} /> Back
                    </button>
                    <button onClick={startAnalysis} disabled={isAnalyzing || !title || !description}
                      className="flex-[2] py-4 rounded-2xl bg-brand-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50">
                      {isAnalyzing ? <><Loader2 className="animate-spin" /> Analyzing...</> : <>Analyze with AI <ChevronRight size={20} /></>}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: AI Report + Confirm */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                <div className="p-8 rounded-3xl bg-card border border-border shadow-lg">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center">
                      <Bot className="text-brand-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">AI Intelligence Report</h2>
                      <p className="text-sm text-muted-foreground">Our AI has analyzed your submission.</p>
                    </div>
                  </div>

                  {aiResult && (
                    <>
                      <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Detected Category</div>
                          <div className="font-bold flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-primary" />
                            {aiResult.detectedCategory}
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Urgency Level</div>
                          <div className="font-bold flex items-center gap-2 text-rose-500">
                            <AlertCircle size={16} />
                            {aiResult.urgency}
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Routed To</div>
                          <div className="font-bold">{aiResult.department}</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Authenticity</div>
                          <div className="font-bold text-emerald-500 flex items-center gap-2">
                            <CheckCircle2 size={16} />
                            {aiResult.verificationScore}% Verified
                          </div>
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-brand-primary/5 border border-brand-primary/10 mb-8">
                        <h3 className="text-sm font-bold mb-2">AI Generated Summary</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed italic">
                          &quot;{aiResult.summary}&quot;
                        </p>
                      </div>
                    </>
                  )}

                  {submitError && (
                    <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3">
                      <AlertCircle className="text-rose-500 shrink-0" size={18} />
                      <p className="text-sm text-rose-500 font-medium">{submitError}</p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button onClick={prevStep} className="flex-1 py-4 rounded-2xl bg-secondary font-bold">
                      Edit Details
                    </button>
                    <button onClick={handleSubmit} disabled={isSubmitting}
                      className="flex-[2] py-4 rounded-2xl bg-brand-primary text-white font-bold shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50">
                      {isSubmitting ? <><Loader2 className="animate-spin" /> Submitting...</> : 'Confirm & Submit'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default SubmitComplaint;
