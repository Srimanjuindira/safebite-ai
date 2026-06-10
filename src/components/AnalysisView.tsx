import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Flame, 
  HeartPulse, 
  Undo2, 
  AlertTriangle, 
  Sparkles, 
  Activity, 
  CheckCircle, 
  Bookmark, 
  Scale, 
  Globe, 
  Check, 
  HelpCircle,
  FileDown
} from 'lucide-react';
import { FoodScanResult, UserProfile, IngredientAnalysis } from '../types';

interface AnalysisViewProps {
  result: FoodScanResult;
  profile: UserProfile;
  onBackToScanner: () => void;
  onAddToHistory?: (result: FoodScanResult) => void;
}

export function AnalysisView({ result, profile, onBackToScanner, onAddToHistory }: AnalysisViewProps) {
  
  // Custom Color classifiers based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  };

  const getIngredientCategoryStyle = (category: 'safe' | 'warning' | 'danger') => {
    switch (category) {
      case 'safe':
        return 'border-emerald-500/10 bg-emerald-500/5 text-emerald-400';
      case 'warning':
        return 'border-amber-500/20 bg-amber-500/5 text-amber-400';
      case 'danger':
        return 'border-rose-500/20 bg-rose-500/5 text-rose-400';
    }
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto font-sans text-zinc-200 space-y-8 select-text">
      
      {/* Return Row */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBackToScanner}
          className="py-2.5 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-semibold hover:text-white hover:bg-zinc-800 transition-all flex items-center space-x-2 cursor-pointer"
        >
          <Undo2 className="w-4 h-4" />
          <span>Capture Brand / Retake Scan</span>
        </button>

        <button 
          onClick={printReport}
          className="py-2.5 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
        >
          <FileDown className="w-4 h-4" />
          <span>Export PDF Report</span>
        </button>
      </div>

      {/* Main Scoring Header */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 lg:p-8 relative overflow-hidden shadow-2xl text-left">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg">
            <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-widest">{result.scanDate}</span>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">{result.productName}</h2>
            <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">{result.brand || "Independent Grocery Product"}</p>
            {result.barcode && (
              <p className="text-[10px] font-mono text-zinc-500">UPC ID: {result.barcode}</p>
            )}
          </div>

          {/* Quick grade circles */}
          <div className="flex flex-wrap items-center gap-4">
            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(result.safetyScore)} min-w-[90px]`}>
              <span className="text-2xl font-black block tracking-tight font-sans">{result.safetyScore}</span>
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-zinc-400">Safety</span>
            </div>
            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(result.nutritionScore)} min-w-[90px]`}>
              <span className="text-2xl font-black block tracking-tight font-sans">{result.nutritionScore}</span>
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-zinc-400">Nutrition</span>
            </div>
            <div className={`p-4 rounded-2xl border text-center ${getScoreColor(result.compatibilityScore)} min-w-[90px]`}>
              <span className="text-2xl font-black block tracking-tight font-sans">{result.compatibilityScore}</span>
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-zinc-500">Twin Match</span>
            </div>
          </div>
        </div>

        {/* Dietary badges summary */}
        {result.dietaryBadges.length > 0 && (
          <div className="mt-6 pt-5 border-t border-zinc-850 flex flex-wrap gap-2">
            {result.dietaryBadges.map((badge, idx) => (
              <span key={idx} className="py-1 px-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-medium text-xs rounded-full">
                ✓ {badge}
              </span>
            ))}
            {result.allergensDetected.length > 0 && (
              <span className="py-1 px-3 bg-red-500/15 border border-red-500/25 text-red-400 font-bold text-xs rounded-full uppercase tracking-wider">
                ⚠️ {result.allergensDetected.join(', ')} Detected
              </span>
            )}
          </div>
        )}
      </div>

      {/* Grid: Ingredients Details and Risks */}
      <div className="grid lg:grid-cols-3 gap-8 text-left">
        
        {/* Ingredients ledger - Span 2 */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl">
            <h3 className="text-base font-extrabold text-white mb-6 flex items-center space-x-2.5">
              <Scale className="w-5 h-5 text-emerald-400" />
              <span>Additive & Substance Breakdown</span>
            </h3>

            <div className="space-y-4">
              {result.ingredients?.map((ing, idx) => (
                <div 
                  key={idx}
                  className={`p-4 rounded-2xl border text-left transition-all ${getIngredientCategoryStyle(ing.category)}`}
                >
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <span className="text-sm font-bold text-white tracking-wide">{ing.name}</span>
                    <div className="flex items-center space-x-1.5 flex-wrap">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-zinc-950/80 rounded-md font-bold">
                        {ing.category}
                      </span>
                      {ing.isAdditive && (
                        <span className="text-[9px] font-bold uppercase py-0.5 px-2 bg-indigo-505/20 text-indigo-400 rounded-md animate-pulse">INS Additive</span>
                      )}
                      {ing.isPreservative && (
                        <span className="text-[9px] font-bold uppercase py-0.5 px-2 bg-rose-500/20 text-rose-400 rounded-md">Preservative</span>
                      )}
                      {ing.isColor && (
                        <span className="text-[9px] font-bold uppercase py-0.5 px-2 bg-yellow-500/20 text-yellow-500 rounded-md">Colorant</span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">{ing.description}</p>
                  <div className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-widest font-extrabold">Purpose: {ing.purpose || "Substance density"}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nutritional Parameters and Health warnings column */}
        <div className="space-y-6">
          
          {/* Macronutrient matrix Card */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-extrabold text-white mb-4 flex items-center space-x-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              <span>Nutrient Density Analysis</span>
            </h3>
            
            <div className="space-y-3.5 pt-2">
              {[
                { label: 'Calories', val: `${result.nutrients.calories} kcal`, percent: Math.round((result.nutrients.calories/300)*100) },
                { label: 'Sugar Limit', val: `${result.nutrients.sugar} g`, percent: Math.round((result.nutrients.sugar/50)*100), warning: result.nutrients.sugar > 15 },
                { label: 'Sodium Salt', val: `${result.nutrients.sodium} mg`, percent: Math.round((result.nutrients.sodium/2000)*100), warning: result.nutrients.sodium > 800 },
                { label: 'Protein Mass', val: `${result.nutrients.protein} g`, percent: Math.round((result.nutrients.protein/50)*100) },
                { label: 'Fat Level', val: `${result.nutrients.fat} g`, percent: Math.round((result.nutrients.fat/70)*100) },
                { label: 'Carbs Load', val: `${result.nutrients.carbs} g`, percent: Math.round((result.nutrients.carbs/300)*100) }
              ].map((macro, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={macro.warning ? "text-rose-400" : "text-zinc-400"}>{macro.label}</span>
                    <span className="text-white font-mono">{macro.val}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      style={{ width: `${Math.min(100, Math.max(5, macro.percent))}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${macro.warning ? 'bg-red-400' : 'bg-emerald-400'}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Explain Warnings and Risks in detail */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-extrabold text-white mb-4 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <span>Critical Health Warnings</span>
            </h3>

            <div className="space-y-3.5 text-xs text-zinc-350">
              {result.risksExplained.length > 0 ? (
                result.risksExplained.map((risk, index) => (
                  <p key={index} className="leading-relaxed border-l-2 border-zinc-800 pl-3 py-0.5 font-normal text-zinc-300">
                    {risk}
                  </p>
                ))
              ) : (
                <div className="py-6 text-center text-zinc-500 text-xs text-zinc-400">
                  <CheckCircle className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
                  <span>No Critical Toxins Found</span>
                </div>
              )}
            </div>
          </div>

          {/* FSSAI Compliance Section */}
          {result.fssaiCompliant && (
            <div className="bg-zinc-900/50 border border-zinc-840/50 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-lime-500/5 rounded-full pointer-events-none" />
              <h3 className="text-sm font-extrabold text-white mb-2 flex items-center space-x-2">
                <Globe className="w-5 h-5 text-lime-400" />
                <span>FSSAI Quality Checker</span>
              </h3>
              
              <div className="space-y-2 mt-4 text-xs font-normal">
                <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                  <Check className="w-4 h-4" /> 
                  <span>{result.fssaiCompliant.compliant ? "Valid FSSAI Food Category" : "Evaluation Caution"}</span>
                </div>
                <p className="text-zinc-400 leading-relaxed text-xs">{result.fssaiCompliant.details}</p>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Green Alternatives Grid section */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 text-left shadow-xl">
        <h3 className="text-base font-extrabold text-white mb-4 flex items-center space-x-2.5">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span>Organic Healthy Alternatives</span>
        </h3>
        <p className="text-zinc-400 text-xs mb-6 leading-relaxed">
          Based on the additives flagged above, these clinical recommendations provide maximum nutrient density without preserving chemicals.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {result.alternatives?.map((item, idx) => (
            <div 
              key={idx} 
              className="p-4 bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 transition-all rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <span className="text-sm font-extrabold text-white">{item.name}</span>
                  <div className="flex items-center space-x-2 text-[10px] font-mono">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 py-0.5 px-2 rounded-md font-bold shadow-sm">
                      Safety: {item.safetyScore}%
                    </span>
                    <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 py-0.5 px-2 rounded-md font-bold shadow-sm">
                      Nutri: {item.nutritionScore}%
                    </span>
                  </div>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-normal">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
