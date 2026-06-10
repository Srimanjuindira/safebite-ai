import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  HeartPulse, 
  Flame, 
  TrendingUp, 
  AlertTriangle, 
  Apple, 
  HelpCircle, 
  Plus, 
  ArrowRight,
  Sparkles,
  Info,
  Activity,
  History,
  Languages,
  ScanLine
} from 'lucide-react';
import { FoodScanResult, UserProfile } from '../types';

interface DashboardViewProps {
  scans: FoodScanResult[];
  profile: UserProfile;
  onNavigate: (view: string) => void;
  onSelectScan: (scan: FoodScanResult) => void;
}

export function DashboardView({ scans, profile, onNavigate, onSelectScan }: DashboardViewProps) {
  // Compute overall scores based on past history (default to excellent initial state if no scans)
  const averageSafety = scans.length > 0 
    ? Math.round(scans.reduce((acc, s) => acc + s.safetyScore, 0) / scans.length) 
    : 85;

  const averageNutrition = scans.length > 0
    ? Math.round(scans.reduce((acc, s) => acc + s.nutritionScore, 0) / scans.length)
    : 78;

  const averageCompatibility = scans.length > 0
    ? Math.round(scans.reduce((acc, s) => acc + s.compatibilityScore, 0) / scans.length)
    : 92;

  const totalWarningsFlaged = scans.reduce((acc, s) => acc + s.warnings.length, 0);

  // Filter alerts from recent scans to show in the alert desk
  const recentWarnings = scans.flatMap(s => s.warnings.map(w => ({ productName: s.productName, warning: w, id: s.id })));

  // SVG Gauge generator for premium visual metrics
  const RenderGauge = ({ score, strokeColor, label, icon: Icon, subtext }: { score: number; strokeColor: string; label: string; icon: any; subtext: string }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-zinc-800 transition-all shadow-xl">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full translate-x-8 -translate-y-8" />
        <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center justify-center space-x-2">
          <Icon className="w-4 h-4 text-zinc-450" />
          <span>{label}</span>
        </h3>
        
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-95">
            {/* Background ring */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              className="stroke-zinc-800 fill-transparent"
              strokeWidth="9"
            />
            {/* Colored Score ring */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              style={{ strokeDashoffset }}
              strokeDasharray={circumference}
              strokeWidth="9"
              strokeLinecap="round"
              className={`fill-transparent transition-all duration-1000 ${strokeColor}`}
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-3xl font-black text-white tracking-tighter leading-none">{score}</span>
            <span className="text-[10px] text-zinc-500 font-extrabold uppercase mt-1">Grade</span>
          </div>
        </div>

        <p className="text-xs text-zinc-455 mt-4 leading-relaxed max-w-[180px] font-medium">{subtext}</p>
      </div>
    );
  };

  return (
    <div className="space-y-8 p-6 lg:p-8 max-w-7xl mx-auto font-sans text-zinc-200">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 lg:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="text-left max-w-xl z-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wide">Family Account Live</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Your Food Safety Overview</h1>
          <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
            Welcome back! Active scan filters are synchronized to your <span className="text-emerald-400 font-semibold">Personal Health Twin</span>. You have configured matches for <span className="text-indigo-400 font-bold">{profile.allergies.length || 'zero'} allergies</span> and diet rules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 z-10">
          <button 
            onClick={() => onNavigate('scanner')}
            className="h-12 px-6 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2.5 cursor-pointer shadow-[0_0_15px_-5px_rgba(16,185,129,0.3)]"
          >
            <ScanLine className="w-5 h-5 stroke-[2.5]" />
            <span>Scan Inside Packet</span>
          </button>
          <button 
            onClick={() => onNavigate('profile')}
            className="h-12 px-5 rounded-xl bg-zinc-800 text-white font-semibold text-sm border border-zinc-700 hover:bg-zinc-750 hover:border-zinc-650 transition-all"
          >
            Tune Health Twin
          </button>
        </div>
      </div>

      {/* Bento Grid Gauge Desk */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        <RenderGauge 
          score={averageSafety}
          strokeColor="stroke-emerald-400"
          label="Food Safety Index"
          icon={ShieldCheck}
          subtext="Measure of artificial chemicals and toxic INS additives present."
        />
        <RenderGauge 
          score={averageNutrition}
          strokeColor="stroke-indigo-400"
          label="Nutrition Density Score"
          icon={Activity}
          subtext="Fibers, protein quality, complex glucose, fat balance."
        />
        <RenderGauge 
          score={averageCompatibility}
          strokeColor={averageCompatibility > 75 ? "stroke-emerald-400" : "stroke-amber-400"}
          label="Diet Twin Compatibility"
          icon={HeartPulse}
          subtext={`Personalized match against reported allergies and {profile.diabetes ? 'Diabetes' : 'standard'} goals.`}
        />
      </div>

      {/* Main Grid: Analytical SVG Trends & Warnings Desk */}
      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Weekly trends SVG chart (designed beautifully from scratch) */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 text-left shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-extrabold text-white">Daily Safety Index Trends</h3>
              <p className="text-xs text-zinc-500">Visualization of your dietary index records this week.</p>
            </div>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>

          <div className="h-64 relative flex items-end justify-between px-2 pt-6">
            {/* SVG area charting path */}
            <svg className="absolute inset-0 w-full h-full px-2 py-4" viewBox="0 0 400 130" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid guides */}
              <line x1="0" y1="20" x2="400" y2="20" className="stroke-zinc-800/40" strokeDasharray="3"/>
              <line x1="0" y1="65" x2="400" y2="65" className="stroke-zinc-800/40" strokeDasharray="3"/>
              <line x1="0" y1="110" x2="400" y2="110" className="stroke-zinc-800/40" strokeDasharray="3"/>

              {/* Area path */}
              <path 
                d="M 10 110 C 60 40, 120 70, 180 30 C 240 50, 300 20, 390 10 L 390 110 Z" 
                fill="url(#chart-grad)"
              />
              {/* Line path */}
              <path 
                d="M 10 110 C 60 40, 120 70, 180 30 C 240 50, 300 20, 390 10" 
                className="stroke-emerald-400" 
                strokeWidth="2.5" 
                fill="none"
              />
              {/* High points dots */}
              <circle cx="180" cy="30" r="4.5" className="fill-emerald-400 stroke-zinc-900" strokeWidth="1.5"/>
              <circle cx="390" cy="10" r="4.5" className="fill-teal-400 stroke-zinc-900" strokeWidth="1.5"/>
            </svg>

            {/* Labels overlay */}
            <div className="absolute top-2 left-6 text-[10px] text-zinc-500 font-mono">100 (Safe-Organic)</div>
            <div className="absolute top-1/2 -translate-y-1/2 left-6 text-[10px] text-zinc-500 font-mono">50 (Industrial)</div>
            <div className="absolute bottom-4 left-6 text-[10px] text-zinc-500 font-mono">0 (Chemical)</div>

            {/* Weekdays bar anchors */}
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
              <div key={i} className="flex flex-col items-center w-12 z-10 select-none pb-1.5">
                <span className="text-[10px] font-mono text-zinc-500">{day}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-5 mt-4 text-center">
            <div>
              <span className="text-xs text-zinc-500 block uppercase tracking-wider font-semibold">Weekly Scans</span>
              <span className="text-lg font-black text-white">{scans.length}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block uppercase tracking-wider font-semibold">Preservatives Blocked</span>
              <span className="text-lg font-black text-rose-400">{totalWarningsFlaged}</span>
            </div>
            <div>
              <span className="text-xs text-zinc-500 block uppercase tracking-wider font-semibold">Streak Days</span>
              <span className="text-lg font-black text-emerald-400">5 Days 🔥</span>
            </div>
          </div>
        </div>

        {/* Live Warning / Hazard desk */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 text-left shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-extrabold text-white">Allergen & Risk Desk</h3>
            <span className="py-1 px-2 bg-red-500/10 text-red-400 font-mono font-bold text-[9px] rounded-lg tracking-widest uppercase">Important</span>
          </div>

          <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
            {recentWarnings.length > 0 ? (
              recentWarnings.slice(0, 5).map((warn, index) => (
                <div key={index} className="p-3 bg-red-500/5 border border-red-500/10 rounded-2xl flex items-start space-x-3 text-xs leading-normal hover:bg-zinc-950 transition-colors">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-zinc-200">{warn.productName}</p>
                    <p className="text-zinc-400 mt-0.5 text-xs font-medium">{warn.warning}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-zinc-500 space-y-2">
                <ShieldCheck className="w-8 h-8 text-zinc-600 mx-auto" strokeWidth="1.5" />
                <p className="text-xs font-semibold">Zero Dietary Risk Warnings</p>
                <p className="text-[10px] text-zinc-500 leading-relaxed max-w-[190px] mx-auto">Scans are monitored in real-time. Flagged allergies will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scan History Brief Panel */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 text-left shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-extrabold text-white">Recent Nutrition Audits</h3>
            <p className="text-xs text-zinc-500">Quick list of products captured via label OCR.</p>
          </div>
          <button 
            onClick={() => onNavigate('history')}
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1.5 transition-all"
          >
            <span>Audit History Ledger</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {scans.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {scans.slice(0, 3).map((scan) => (
              <div 
                key={scan.id} 
                onClick={() => onSelectScan(scan)}
                className="p-4 bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 rounded-2xl cursor-pointer transition-all flex flex-col justify-between text-left relative overflow-hidden group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase">{scan.scanDate}</span>
                    <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-lg ${
                      scan.safetyScore > 80 ? 'bg-emerald-500/15 text-emerald-400' :
                      scan.safetyScore > 60 ? 'bg-amber-500/15 text-amber-400' : 'bg-red-500/15 text-red-500'
                    }`}>
                      Score: {scan.safetyScore}%
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-white truncate leading-snug group-hover:text-emerald-400 transition-colors">{scan.productName}</h4>
                  <p className="text-xs text-zinc-450 mt-1 truncate">{scan.brand || "Unspecified Brand"}</p>
                </div>

                <div className="border-t border-zinc-900 pt-3.5 mt-4 flex items-center justify-between text-xs font-medium">
                  <span className="text-zinc-500">Allergens Flags</span>
                  <span className="text-white text-xs font-bold font-mono">
                    {scan.allergensDetected.length > 0 ? `${scan.allergensDetected.length} Found ⚠️` : "Clear ✓"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 border-2 border-dashed border-zinc-800 bg-zinc-950/30 rounded-2xl text-center text-zinc-500 space-y-4 max-w-lg mx-auto">
            <Activity className="w-10 h-10 text-zinc-700 mx-auto animate-pulse" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-zinc-300">No Food Scan history found</p>
              <p className="text-xs text-zinc-500 max-w-[280px] mx-auto leading-relaxed">Let's scanning organic food substances, groceries packet, or soda label with your phone scanner!</p>
            </div>
            <button 
              onClick={() => onNavigate('scanner')}
              className="py-2.5 px-5 bg-zinc-800 text-white rounded-xl text-xs font-semibold hover:bg-zinc-700 transition-all border border-zinc-700 inline-flex items-center space-x-1.5"
            >
              <span>Activate Camera Mirror</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
