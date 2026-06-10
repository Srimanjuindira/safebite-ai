import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  History, 
  Search, 
  Trash2, 
  ArrowRight, 
  SlidersHorizontal, 
  Activity, 
  ShieldCheck, 
  AlertTriangle 
} from 'lucide-react';
import { FoodScanResult } from '../types';

interface HistoryViewProps {
  scans: FoodScanResult[];
  onSelectScan: (scan: FoodScanResult) => void;
  onDeleteScan: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryView({ scans, onSelectScan, onDeleteScan, onClearAll }: HistoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterScore, setFilterScore] = useState<'all' | 'high' | 'warning' | 'danger'>('all');

  const filteredScans = scans.filter(scan => {
    const matchesSearch = scan.productName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (scan.brand && scan.brand.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (filterScore === 'all') return matchesSearch;
    if (filterScore === 'high') return matchesSearch && scan.safetyScore >= 80;
    if (filterScore === 'warning') return matchesSearch && scan.safetyScore < 80 && scan.safetyScore >= 50;
    if (filterScore === 'danger') return matchesSearch && scan.safetyScore < 50;
    return matchesSearch;
  });

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto font-sans text-zinc-200 space-y-8 select-text">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <History className="w-7 h-7 text-emerald-400" />
            <span>Scan Audit History Ledger</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-1.5 pl-1">
            Browse through your complete family grocery audits list and additive screening histories.
          </p>
        </div>

        {scans.length > 0 && (
          <button 
            onClick={onClearAll}
            className="h-10 px-4 bg-red-500/10 hover:bg-red-500/15 border border-red-500/20 text-red-400 text-xs font-semibold rounded-xl transition-all self-start cursor-pointer"
          >
            Clear Entire Ledger
          </button>
        )}
      </div>

      {/* Filter and Search Panel block */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-5 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search audited brand, product title, or additives..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-650 focus:outline-none focus:border-emerald-500 transition-all font-medium"
            />
          </div>

          {/* Filtering buttons */}
          <div className="flex items-center space-x-2 flex-wrap gap-y-2 w-full md:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-zinc-500 mr-2 hidden sm:block" />
            
            <button 
              onClick={() => setFilterScore('all')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${filterScore === 'all' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              All Audits
            </button>
            <button 
              onClick={() => setFilterScore('high')}
              className={`py-2 px-3 rounded-xl text-xs font-bold text-emerald-400 transition-all ${filterScore === 'high' ? 'bg-emerald-500/10 border border-emerald-500/20 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              Safe (80+)
            </button>
            <button 
              onClick={() => setFilterScore('warning')}
              className={`py-2 px-3 rounded-xl text-xs font-bold text-amber-400 transition-all ${filterScore === 'warning' ? 'bg-amber-500/10 border border-amber-500/20 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              Warning (50-79)
            </button>
            <button 
              onClick={() => setFilterScore('danger')}
              className={`py-2 px-3 rounded-xl text-xs font-bold text-red-400 transition-all ${filterScore === 'danger' ? 'bg-red-500/10 border border-red-500/20 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              Danger (0-49)
            </button>
          </div>

        </div>
      </div>

      {/* Logs grid displays */}
      {filteredScans.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScans.map((scan) => (
            <div 
              key={scan.id}
              className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-5 flex flex-col justify-between text-left group relative shadow-md hover:border-zinc-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] text-zinc-500 font-mono tracking-wider font-semibold">{scan.scanDate}</span>
                  <button 
                    onClick={() => onDeleteScan(scan.id)}
                    className="p-1.5 rounded-lg bg-zinc-950 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent transition-all"
                    title="Remove from history"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 
                  onClick={() => onSelectScan(scan)}
                  className="font-extrabold text-white text-base tracking-tight truncate hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  {scan.productName}
                </h3>
                <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mt-1">{scan.brand || "Independent Grocery Vendor"}</p>

                {/* Score panel */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-950 text-center select-none">
                  <div className="bg-zinc-950 p-2 rounded-xl">
                    <span className="text-sm font-black text-emerald-400 block font-sans">{scan.safetyScore}</span>
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold block mt-0.5">Safety</span>
                  </div>
                  <div className="bg-zinc-950 p-2 rounded-xl">
                    <span className="text-sm font-black text-indigo-400 block font-sans">{scan.nutritionScore}</span>
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold block mt-0.5">Nutrition</span>
                  </div>
                  <div className="bg-zinc-950 p-2 rounded-xl">
                    <span className="text-sm font-black text-amber-400 block font-sans">{scan.compatibilityScore}</span>
                    <span className="text-[8px] text-zinc-550 uppercase tracking-widest font-bold block mt-0.5">Match</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-950 pt-4 flex items-center justify-between">
                <span className="text-xs text-zinc-550 font-medium">
                  {scan.allergensDetected.length > 0 ? `${scan.allergensDetected.length} Allergens ⚠️` : 'Clear of Triggers'}
                </span>
                <button 
                  onClick={() => onSelectScan(scan)}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <span>Metrics</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border bg-zinc-950/20 border-zinc-800 rounded-3xl max-w-lg mx-auto text-zinc-500 space-y-4">
          <Activity className="w-10 h-10 text-zinc-700 mx-auto" />
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-zinc-400">No Audits Found matching filters</h3>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm mx-auto">Try customizing search keys, switching filters, or heading back to launch a fresh label camera target.</p>
          </div>
        </div>
      )}

    </div>
  );
}
