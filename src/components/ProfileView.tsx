import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UserCog, 
  Check, 
  PlusCircle, 
  X, 
  Flame, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck,
  HeartPulse,
  Languages
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export function ProfileView({ profile, onUpdateProfile }: ProfileViewProps) {
  const [age, setAge] = useState(profile.age);
  const [gender, setGender] = useState(profile.gender);
  const [weight, setWeight] = useState(profile.weight);
  const [height, setHeight] = useState(profile.height);
  const [fitnessGoal, setFitnessGoal] = useState(profile.fitnessGoal);
  const [diabetes, setDiabetes] = useState(profile.diabetes);
  const [hypertension, setHypertension] = useState(profile.hypertension);
  const [language, setLanguage] = useState(profile.language);
  
  const [allergyInput, setAllergyInput] = useState('');
  const [allergies, setAllergies] = useState<string[]>(profile.allergies);
  
  const [prefs, setPrefs] = useState<string[]>(profile.dietaryPreferences);

  const availableAllergens = ['Peanuts', 'Gluten', 'Lactose', 'Soy', 'Eggs', 'Fish', 'Shellfish', 'Tree Nuts', 'Sesame', 'Sulfites'];
  const dietaryBadgeOptions = ['Vegan', 'Vegetarian', 'Keto', 'Halal', 'Kosher'];

  const handleAddAllergy = (allergy: string) => {
    if (!allergy || allergies.includes(allergy)) return;
    const next = [...allergies, allergy];
    setAllergies(next);
  };

  const handleRemoveAllergy = (allergy: string) => {
    const next = allergies.filter(a => a !== allergy);
    setAllergies(next);
  };

  const togglePref = (pref: string) => {
    const next = prefs.includes(pref) 
      ? prefs.filter(p => p !== pref) 
      : [...prefs, pref];
    setPrefs(next);
  };

  const handleSave = () => {
    onUpdateProfile({
      age,
      gender,
      weight,
      height,
      fitnessGoal,
      diabetes,
      hypertension,
      allergies,
      dietaryPreferences: prefs,
      language
    });
    alert("Personal Health Twin updated successfully! Future food label scans and AI chats will be tailored to these rules.");
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto font-sans text-zinc-200 space-y-8 text-left select-text">
      
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <UserCog className="w-7 h-7 text-emerald-400" />
            <span>Tune Your Health Twin</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-1.5 pl-1">
            Build your personalized diet baseline to evaluate E-numbers and sugars with FSSAI rules.
          </p>
        </div>

        <button 
          onClick={handleSave}
          className="h-11 px-6 rounded-xl bg-emerald-400 text-zinc-950 font-extrabold text-xs hover:bg-emerald-350 shadow-md shadow-emerald-450/10 hover:shadow-emerald-350/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
        >
          Save Twin Rules
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Core Profile Parameters - Span 2 */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-extrabold text-white mb-4 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Biometric Parameters</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-5 text-left">
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-450 mb-2">Age (Years)</label>
                <input 
                  type="number"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value) || 28)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800/80 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-450 mb-2">Gender Identity</label>
                <select 
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800/80 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-450 mb-2">Weight (kg)</label>
                <input 
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value) || 70)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800/80 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-450 mb-2">Height (cm)</label>
                <input 
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(parseFloat(e.target.value) || 170)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800/80 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-extrabold uppercase tracking-widest text-zinc-450 mb-2">Primary Fitness Objective</label>
                <select 
                  value={fitnessGoal}
                  onChange={(e) => setFitnessGoal(e.target.value as any)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800/80 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-medium"
                >
                  <option value="maintain">Maintain Steady Weight & Health</option>
                  <option value="clean_eating">Detox / Additive-Free Dieting</option>
                  <option value="weight_loss">Calorie Deficit / Fat Loss</option>
                  <option value="muscle_gain">Protein Intensive / Muscle Gain</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Allergy trigger tags */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl space-y-6">
            <h3 className="text-sm font-extrabold text-white mb-2 flex items-center space-x-2">
              <HeartPulse className="w-5 h-5 text-red-400" />
              <span>Severe Allergens Panel</span>
            </h3>
            <p className="text-zinc-500 text-xs mb-4">
              Flagged proteins will immediately trigger 0% COMPATIBILITY alerts if present during scanning.
            </p>

            {/* Quick choices block */}
            <div className="flex flex-wrap gap-2.5 mt-4">
              {availableAllergens.map((allergy) => {
                const active = allergies.includes(allergy);
                return (
                  <button
                    key={allergy}
                    onClick={() => active ? handleRemoveAllergy(allergy) : handleAddAllergy(allergy)}
                    className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all border flex items-center space-x-2 ${
                      active 
                        ? 'bg-rose-500/10 border-rose-550/30 text-rose-400 font-semibold' 
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span>{allergy}</span>
                    {active && <X className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Constraints and Settings */}
        <div className="space-y-6">
          
          {/* Medical metabolic triggers checklist */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-extrabold text-white mb-4">Metabolic Profiling</h3>
            
            <div className="space-y-4">
              <label className="flex items-start space-x-3.5 cursor-pointer leading-normal select-none">
                <input 
                  type="checkbox"
                  checked={diabetes}
                  onChange={(e) => setDiabetes(e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-zinc-800 bg-zinc-950 text-emerald-500 focus:ring-1 focus:ring-emerald-500 mt-0.5"
                />
                <div className="text-left font-normal">
                  <span className="text-xs font-bold text-zinc-200">Diabetic Safety Filter</span>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Highly penalizes sugars, syrup compounds, and short-chain starches.</p>
                </div>
              </label>

              <label className="flex items-start space-x-3.5 cursor-pointer leading-normal select-none">
                <input 
                  type="checkbox"
                  checked={hypertension}
                  onChange={(e) => setHypertension(e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-zinc-800 bg-zinc-950 text-emerald-500 focus:ring-1 focus:ring-emerald-500 mt-0.5"
                />
                <div className="text-left font-normal">
                  <span className="text-xs font-bold text-zinc-200">Hypertension Guard</span>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Flags high sodium ratios (ramen toppings, packet MSG, heavy table salt).</p>
                </div>
              </label>
            </div>
          </div>

          {/* Religious and specific Dietary Badge Rules */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl text-left">
            <h3 className="text-sm font-extrabold text-white mb-3">Dietary Lifestyles</h3>
            
            <div className="flex flex-wrap gap-2 pt-2">
              {dietaryBadgeOptions.map((badge) => {
                const isActive = prefs.includes(badge);
                return (
                  <button 
                    key={badge}
                    onClick={() => togglePref(badge)}
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                      isActive 
                        ? 'bg-indigo-500/15 border-indigo-500/35 text-indigo-400 font-semibold' 
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {badge}
                  </button>
                );
              })}
            </div>
          </div>

          {/* System Language Translator support */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl text-left">
            <h3 className="text-sm font-extrabold text-white mb-3 flex items-center space-x-2">
              <Languages className="w-5 h-5 text-emerald-400" />
              <span>AI Target Language</span>
            </h3>
            
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800/85 rounded-xl text-xs text-white focus:outline-none"
            >
              <option value="en">English (US/UK)</option>
              <option value="hi">Hindi (हिन्दी / Local OCR)</option>
              <option value="ta">Tamil (தமிழ் / Local OCR)</option>
            </select>
          </div>

        </div>

      </div>

    </div>
  );
}
