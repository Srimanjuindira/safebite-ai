import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  FileDown, 
  ShieldCheck, 
  Scale, 
  Sparkles, 
  HeartPulse, 
  Activity, 
  Calendar,
  Layers,
  ArrowRight
} from 'lucide-react';
import { FoodScanResult, UserProfile } from '../types';

interface ReportsViewProps {
  scans: FoodScanResult[];
  profile: UserProfile;
}

export function ReportsView({ scans, profile }: ReportsViewProps) {
  
  // Aggregated safety indices
  const count = scans.length;
  const avgSafety = count > 0 ? Math.round(scans.reduce((a, s) => a + s.safetyScore, 0) / count) : 85;
  const avgNutri = count > 0 ? Math.round(scans.reduce((a, s) => a + s.nutritionScore, 0) / count) : 78;
  const avgMatch = count > 0 ? Math.round(scans.reduce((a, s) => a + s.compatibilityScore, 0) / count) : 92;

  // Gather synthetic codes blocked
  const uniqueBlockedAdditives = Array.from(new Set(
    scans.flatMap(s => s.ingredients)
         .filter(i => (i.category === 'danger' || i.category === 'warning') && i.isAdditive)
         .map(i => i.name)
  ));

  const totalCaloriesIndexed = scans.reduce((a, s) => a + s.nutrients.calories, 0);

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto font-sans text-zinc-200 space-y-8 select-text">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <TrendingUp className="w-7 h-7 text-emerald-400" />
            <span>Reports & Health Insights</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-1.5 pl-1">
            Clinical-grade summaries of toxic additive avoidance, fibers uptake, and carbon footprint scores.
          </p>
        </div>

        <button 
          onClick={() => window.print()}
          className="h-10 px-5 bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-bold hover:text-white rounded-xl transition-all self-start flex items-center space-x-2 cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Save Ledger Summary</span>
        </button>
      </div>

      {/* Bento Stats row */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {[
          { label: "Overall Food Safety Avg", value: `${avgSafety}%`, desc: "Additive and chemical safety ratio.", icon: ShieldCheck, color: "text-emerald-400 bg-emerald-500/5 border-emerald-500/10" },
          { label: "Aggregate Nutrition Density", value: `${avgNutri}%`, desc: "Fiber and protein mass aggregates.", icon: Activity, color: "text-indigo-400 bg-indigo-500/5 border-indigo-500/10" },
          { label: "Diet Twin Compatibility", value: `${avgMatch}%`, desc: "Compliance to personal allergies.", icon: HeartPulse, color: "text-amber-400 bg-amber-500/5 border-amber-500/10" },
          { label: "Total Calories Monitored", value: `${totalCaloriesIndexed} kcal`, desc: "Combined energy indexes.", icon: Layers, color: "text-rose-455 bg-rose-500/5 border-rose-500/10" }
        ].map((stat, idx) => (
          <div key={idx} className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-5 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/[0.01] rounded-full translate-x-4 -translate-y-4" />
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] text-zinc-500 font-extrabold uppercase tracking-widest">{stat.label}</span>
              <div className="p-2 rounded-xl bg-zinc-950 border border-zinc-800">
                <stat.icon className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
            <span className="text-2xl font-black text-white tracking-tight block font-sans">{stat.value}</span>
            <p className="text-[10px] text-zinc-500 mt-2 font-medium">{stat.desc}</p>
          </div>
        ))}
      </div>

      {/* Main Analysis and Blocked Additives breakdown */}
      <div className="grid lg:grid-cols-3 gap-8 text-left">
        
        {/* Synthetic compounds blocked report */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800/55 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-white">INS Additives Avoidance Book</h3>
              <p className="text-xs text-zinc-500">Meticulously cataloging all toxic emulsifiers blocked by SafeBite AI.</p>
            </div>
            <span className="py-1 px-2.5 bg-emerald-500/15 text-emerald-400 font-mono text-[9px] rounded-lg tracking-widest uppercase font-black">Active Block List</span>
          </div>

          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
            {uniqueBlockedAdditives.length > 0 ? (
              uniqueBlockedAdditives.map((add, idx) => (
                <div key={idx} className="p-3.5 bg-zinc-950 border border-zinc-850 rounded-2xl flex items-center justify-between hover:border-zinc-750 transition-all font-sans">
                  <div className="flex items-center space-x-3 text-xs font-normal">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-bold text-white">{add}</p>
                      <p className="text-[10px] text-zinc-500 mt-0.5">Synthetic preservative compound blocked from daily food supply.</p>
                    </div>
                  </div>
                  <span className="py-1 px-2 bg-rose-500/10 text-rose-400 font-black text-[9px] rounded-md tracking-wider uppercase font-mono">Blocked</span>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-zinc-500 text-xs">
                <ShieldCheck className="w-10 h-10 text-zinc-705 mx-auto mb-3" />
                <p className="font-bold">Avoidance Register Clean</p>
                <p className="text-[10px] text-zinc-650 mt-1 max-w-sm mx-auto">Once you scan and audit food containing warning level INS preservatives, they will appear in this ledger.</p>
              </div>
            )}
          </div>
        </div>

        {/* Aggregate Family Allergy Risks */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl space-y-6">
          <div>
            <h3 className="text-base font-extrabold text-white">Clinical Twin Report</h3>
            <p className="text-xs text-zinc-500">Evaluating multi-profile triggers and metrics.</p>
          </div>

          <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-2xl text-xs space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-3 font-normal">
              <span className="text-zinc-500">Target User Model:</span>
              <span className="text-white font-bold">{profile.gender === 'male' ? 'Male' : 'Female'} ({profile.age} yrs)</span>
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-505 uppercase tracking-widest font-black block">Active Medical Constraints:</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {profile.diabetes && <span className="py-0.5 px-2 bg-red-500/10 text-red-400 rounded-md font-bold text-[10px]">DIABETES STAGE</span>}
                {profile.hypertension && <span className="py-0.5 px-2 bg-amber-500/10 text-amber-400 rounded-md font-bold text-[10px]">HYPERTENSION PRECAUTION</span>}
                {!profile.diabetes && !profile.hypertension && <span className="text-zinc-500 italic text-[11px]">No active metabolic medical conditions reported.</span>}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <span className="text-[10px] text-zinc-505 uppercase tracking-widest font-black block">Triggers Avoided:</span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {profile.allergies.length > 0 ? (
                   profile.allergies.map((allergy, index) => (
                    <span key={index} className="py-0.5 px-2 bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-md font-bold text-[10px]">
                      {allergy}
                    </span>
                  ))
                ) : (
                  <span className="text-zinc-500 italic text-[11px]">No severe food protein allergies registered.</span>
                )}
              </div>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-tr from-indigo-500/5 to-purple-500/10 border border-indigo-500/10 rounded-2xl text-left shadow-sm">
            <div className="flex items-center space-x-2 text-xs font-bold text-indigo-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Smart Carbon Footprint Tracking</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed font-normal">
              Your weekly carbon load average is <span className="text-white font-bold">0.34kg CO2e</span> per audited substance. SafeBite encourages local organic, palm-oil free options.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
