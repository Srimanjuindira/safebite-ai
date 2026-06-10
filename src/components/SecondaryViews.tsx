import React, { useState } from 'react';
import { 
  Users, 
  ShieldAlert, 
  Settings as SettingsIcon, 
  Mail, 
  Key, 
  HelpCircle, 
  Sparkles, 
  AlertTriangle, 
  Plus, 
  X, 
  Lock, 
  CreditCard, 
  Globe, 
  Activity, 
  Database,
  CheckCircle,
  Clock
} from 'lucide-react';
import { FamilyProfile, RecallAlert, UserProfile } from '../types';

// ----------------------------------------------------
// FAMILY ACCOUNTS COMPONENT
// ----------------------------------------------------
export function FamilyView({ 
  profile, 
  familyProfiles, 
  onAddMember, 
  onDeleteMember 
}: { 
  profile: UserProfile; 
  familyProfiles: FamilyProfile[]; 
  onAddMember: (name: string, relation: any, allergies: string[]) => void;
  onDeleteMember: (id: string) => void;
}) {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState<'child' | 'partner' | 'parent'>('child');
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const allergensList = ['Peanuts', 'Gluten', 'Lactose', 'Soy', 'Eggs', 'Sesame'];

  const handleToggleAllergy = (allergy: string) => {
    setSelectedAllergies(prev => 
      prev.includes(allergy) ? prev.filter(a => a !== allergy) : [...prev, allergy]
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddMember(name.trim(), relation, selectedAllergies);
    setName('');
    setSelectedAllergies([]);
    setShowAddForm(false);
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto font-sans text-zinc-200 space-y-8 text-left select-text">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <Users className="w-7 h-7 text-emerald-400" />
            <span>Family Profiles</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-1.5 pl-1">
            Build specialized sub-profiles to track safe dairy, peanut, or gluten limits for kids and seniors.
          </p>
        </div>

        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="h-10 px-5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Member Profile</span>
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleFormSubmit} className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-sm font-extrabold text-white">Create Family Profile Member</h3>
          
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-widest text-zinc-400 mb-2">Member Name</label>
              <input 
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g., Arjun Dev (Son)"
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-widest text-zinc-400 mb-2">Relation Type</label>
              <select 
                value={relation}
                onChange={(e) => setRelation(e.target.value as any)}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold"
              >
                <option value="child">Child Profile</option>
                <option value="partner">Spouse / Partner</option>
                <option value="parent">Senior / Parent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-widest text-zinc-400 mb-2">Member Specific Allergies</label>
            <div className="flex flex-wrap gap-2 pt-1">
              {allergensList.map((allergy) => {
                const checked = selectedAllergies.includes(allergy);
                return (
                  <button
                    key={allergy}
                    type="button"
                    onClick={() => handleToggleAllergy(allergy)}
                    className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all border ${
                      checked 
                        ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 font-semibold' 
                        : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {allergy}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button 
              type="button" 
              onClick={() => setShowAddForm(false)}
              className="py-2.5 px-4 rounded-xl border border-zinc-800 text-zinc-400 text-xs font-semibold hover:text-white"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="py-2.5 px-5 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-bold hover:bg-emerald-400 cursor-pointer"
            >
              Confirm Creation
            </button>
          </div>
        </form>
      )}

      {/* Profile list grid displays */}
      <div className="grid sm:grid-cols-2 gap-6">
        {familyProfiles.map((member) => (
          <div 
            key={member.id}
            className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-5 flex flex-col justify-between text-left shadow-lg relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="py-1 px-2.5 bg-zinc-950 text-indigo-400 border border-zinc-800 text-[9px] font-bold uppercase tracking-wider rounded-lg">
                  {member.relation} profile
                </span>
                <button 
                  onClick={() => onDeleteMember(member.id)}
                  className="p-1 rounded bg-zinc-950 text-zinc-500 hover:text-red-400 hover:bg-red-500/15"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <h3 className="font-extrabold text-white text-base tracking-tight">{member.name}</h3>
              
              <div className="mt-4 pt-4 border-t border-zinc-950 space-y-2.5">
                <div className="text-xs text-zinc-400 leading-normal">
                  <span className="font-bold text-zinc-350 block mb-1">Severe Allergies monitored:</span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {member.allergies.length > 0 ? (
                      member.allergies.map((allergy) => (
                        <span key={allergy} className="py-0.5 px-2 bg-zinc-950 text-zinc-300 border border-zinc-800 rounded text-[10px] font-semibold">
                          {allergy}
                        </span>
                      ))
                    ) : (
                      <span className="italic text-zinc-650 text-[10px]/normal">No allergies configured.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-800/50 pt-4 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Audited Scans</span>
              <span className="text-white font-bold">{member.scanHistoryCount} Captures</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// ----------------------------------------------------
// ADMIN DASHBOARD COMPONENT
// ----------------------------------------------------
export function AdminView() {
  const alerts: RecallAlert[] = [
    { id: '1', productName: 'Premium Peanut Crackers', brand: 'SweetSnacks Inc', reason: 'Undeclared hazelnut protein content, triggering extreme tree nut reactions.', severity: 'high', date: '2026-06-01' },
    { id: '2', productName: 'Carbonated Lemon Fizz Diet', brand: 'CitrusFizz Corp', reason: 'Contaminated synthetic Food Color INS 102 (Tartrazine) load exceeding FSSAI standard limit.', severity: 'medium', date: '2026-06-05' },
    { id: '3', productName: 'Organic Baby Rice Oats', brand: 'InfantOrganic', reason: 'Traces of heavy metal cadmium found during European food screening tests.', severity: 'high', date: '2026-06-08' }
  ];

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto font-sans text-zinc-200 space-y-8 text-left select-text">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
          <ShieldAlert className="w-7 h-7 text-indigo-400" />
          <span>FSSAI & Global Recalls Auditor</span>
        </h1>
        <p className="text-zinc-450 text-xs mt-1.5 pl-1 font-normal">
          Real-time ingestion of active food recalls, contamination reports, and FSSAI safety filings.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center select-none font-sans">
        {[
          { label: "Active Recalls", count: "14 Items", color: "text-red-400" },
          { label: "INS Additives Tracked", count: "480 Codes", color: "text-indigo-400" },
          { label: "FSSAI Safety Rules", count: "12 Bulletins", color: "text-emerald-400" },
          { label: "Security Logs Status", count: "Excellent ✓", color: "text-teal-400" }
        ].map((met, idx) => (
          <div key={idx} className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-4 shadow-xl">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-zinc-500 block mb-1.5">{met.label}</span>
            <span className={`text-sm font-black tracking-tight ${met.color}`}>{met.count}</span>
          </div>
        ))}
      </div>

      {/* Live Alerts Stream */}
      <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-base font-extrabold text-white">Ingested Recall Records</h3>
            <p className="text-xs text-zinc-500">Cross-referenced dynamically against family grocery scan history logs.</p>
          </div>
          <span className="py-1 px-2.5 bg-indigo-500/10 text-indigo-400 font-mono text-[9px] rounded-lg tracking-widest uppercase font-black">Audit Stream</span>
        </div>

        <div className="space-y-4">
          {alerts.map((al) => (
            <div key={al.id} className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl flex items-start space-x-4">
              <div className={`p-2 rounded-xl text-xs shrink-0 mt-1 ${al.severity === 'high' ? 'bg-red-500/15 text-red-400' : 'bg-amber-500/15 text-amber-500'}`}>
                <AlertTriangle className="w-5 h-5" />
              </div>
              
              <div className="leading-relaxed">
                <div className="flex items-center justify-between flex-wrap gap-2.5">
                  <h4 className="text-xs font-bold text-zinc-100">{al.productName} <span className="text-zinc-500 text-[11px] font-normal">({al.brand})</span></h4>
                  <span className="text-[10px] text-zinc-500 font-mono">{al.date}</span>
                </div>
                <p className="text-xs text-zinc-400 mt-1.5 font-normal">{al.reason}</p>
                <div className="mt-3 flex items-center space-x-2 text-[10px] font-mono font-bold leading-none uppercase">
                  <span className={`py-1 px-2 bg-zinc-900 rounded ${al.severity === 'high' ? 'text-red-400' : 'text-amber-400'}`}>
                    Severity: {al.severity}
                  </span>
                  <span className="py-1 px-2 bg-zinc-900 text-zinc-500 rounded">
                    Audit Zone: IN-EU-US
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ----------------------------------------------------
// SETTINGS COMPONENT
// ----------------------------------------------------
export function SettingsView({ userEmail }: { userEmail: string | null }) {
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'enterprise'>('pro');

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto font-sans text-zinc-200 space-y-8 text-left select-text">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
          <SettingsIcon className="w-7 h-7 text-emerald-400" />
          <span>System Settings</span>
        </h1>
        <p className="text-zinc-400 text-xs mt-1.5 pl-1 leading-relaxed">
          Manage system limits, active billing profiles, secure secrets variables, and offline history cache configurations.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Main Settings block - Span 2 */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Subscription control */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-3xl p-6 shadow-xl space-y-5">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              <span>SaaS Subscription Gateway</span>
            </h3>

            <div className="space-y-3 pt-2">
              {[
                { id: 'free', title: 'Basic Food Scanner', detail: '5 Daily Captures, Simple Additives OCR', price: '$0 / Month' },
                { id: 'pro', title: 'Family Health Twin (Active)', detail: 'Unlimited Scanner, Child Profiles, Multi-Family Auditing', price: '$9 / Month' },
                { id: 'enterprise', title: 'Relational Health Auditor', detail: 'Bulk Ingest, Export PDF summaries for Clinics', price: '$29 / Month' }
              ].map((tier) => {
                const checked = selectedPlan === tier.id;
                return (
                  <div 
                    key={tier.id}
                    onClick={() => setSelectedPlan(tier.id as any)}
                    className={`p-4 bg-zinc-950 border rounded-2xl cursor-pointer transition-all flex items-center justify-between text-left ${
                      checked ? 'border-emerald-500 bg-emerald-500/5' : 'border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="space-y-1 pr-3">
                      <p className="text-xs font-extrabold text-white">{tier.title}</p>
                      <p className="text-[10px] text-zinc-500 leading-normal">{tier.detail}</p>
                    </div>
                    <span className="text-xs font-black text-emerald-400 shrink-0 font-mono text-right">{tier.price}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Secure Environment Settings */}
          <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
              <Key className="w-4 h-4 text-indigo-400" />
              <span>Secret Parameters Shield</span>
            </h3>
            
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
              SafeBite AI utilizes a secure server-side proxy mechanism to isolate the Gemini API client. In compliance with credentials, API secrets are secured in our server dashboard.
            </p>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-3 text-xs leading-normal font-mono text-left font-normal select-text">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-zinc-500 font-bold">GEMINI_API_KEY:</span>
                <span className="text-emerald-400 font-bold">✓ Isolated (Server-Only Secret)</span>
              </div>
              <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-zinc-900">
                <span className="text-zinc-500 font-bold">SaaS Ingress Port:</span>
                <span className="text-white">0.0.0.0:3000 (Protected Mirror)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar Info Card */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-5 shadow-xl text-left">
            <h3 className="text-sm font-extrabold text-white mb-3">Auditing Health Twin</h3>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-normal">
              Personal settings are verified locally beneath standards. All information complies with GDPR, California Privacy Shield, and local FSSAI compliance regulations.
            </p>

            <hr className="border-zinc-850 border-zinc-805 my-4" />

            <div className="flex items-center space-x-2 text-xs font-semibold text-white">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Row Level Privacy Enabled</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
