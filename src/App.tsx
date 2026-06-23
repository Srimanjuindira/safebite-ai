import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Menu, 
  LogOut, 
  Settings as SettingsIcon,
  ChevronRight,
  Sparkles,
  Bot,
  Moon,
  Sun,
  RefreshCcw
} from 'lucide-react';
import { 
  LandingPage, 
  LoginPage, 
  PricingPage, 
  FAQPage, 
  ContactPage 
} from './components/StaticPages';
import { Navigation } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { ScannerView } from './components/ScannerView';
import { AnalysisView } from './components/AnalysisView';
import { ChatView } from './components/ChatView';
import { HistoryView } from './components/HistoryView';
import { ReportsView } from './components/ReportsView';
import { ProfileView } from './components/ProfileView';
import { FamilyView, AdminView, SettingsView } from './components/SecondaryViews';
import { FoodScanResult, UserProfile, FamilyProfile, ChatMessage } from './types';

// Mock Initial seed for scans to make dashboard immediately rich and informative
const INITIAL_SCANS_SEED: FoodScanResult[] = [
  {
    id: 'scan_oats_823',
    productName: "FSSAI Organic Honey Oats",
    brand: "SaaS Organics Ltd",
    barcode: "890123456789",
    scanDate: new Date(Date.now() - 48*3600*1000).toLocaleDateString(),
    safetyScore: 94,
    nutritionScore: 88,
    compatibilityScore: 96,
    allergensDetected: [],
    dietaryBadges: ["Vegan Approved", "Highly Compatible", "Organic ingredients"],
    nutrients: { calories: 210, protein: 5, carbs: 32, fat: 4, sugar: 4, sodium: 110 },
    ingredients: [
      { name: "Organic Rolled Oats", category: "safe", description: "Wholegrain dietary fiber source, promotes glucose stability.", isAdditive: false, isPreservative: false, isColor: false, purpose: "Base Grain" },
      { name: "Wildflower Honey", category: "safe", description: "Natural fructose and carbohydrate alternative.", isAdditive: false, isPreservative: false, isColor: false, purpose: "Natural Sweetener" },
      { name: "Ground Cinnamon", category: "safe", description: "Aromatic spice loaded with plant antioxidants.", isAdditive: false, isPreservative: false, isColor: false, purpose: "Flavoring" }
    ],
    risksExplained: [],
    warnings: [],
    sustainabilityScore: 92,
    carbonFootprint: "0.22kg CO2e",
    alternatives: [
      { name: "Gluten-Free Chia Granola", description: "Unfired ancient seeds sweetened with organic botanical stevia.", safetyScore: 98, nutritionScore: 92 }
    ],
    fssaiCompliant: { compliant: true, licenseFound: true, details: "FSSAI License registered under Category 14 - Nutrients & dietary supplements." }
  },
  {
    id: 'scan_cola_922',
    productName: "Classic Cola Soda Pack",
    brand: "Sparkling Corp",
    barcode: "501234567890",
    scanDate: new Date(Date.now() - 2*3600*1000).toLocaleDateString(),
    safetyScore: 42,
    nutritionScore: 15,
    compatibilityScore: 10,
    allergensDetected: [],
    dietaryBadges: ["Artificially Sweetened", "Caution advised"],
    nutrients: { calories: 150, protein: 0, carbs: 39, fat: 0, sugar: 39, sodium: 30 },
    ingredients: [
      { name: "Carbonated Purified Water", category: "safe", description: "Dissolved carbon dioxide fluid.", isAdditive: false, isPreservative: false, isColor: false, purpose: "Solvent base" },
      { name: "High Fructose Corn Syrup", category: "warning", description: "Refined sugar linked to diabetes risks, insulin spikes, and hepatic fat.", isAdditive: true, isPreservative: false, isColor: false, purpose: "Sweetener" },
      { name: "Caramel Color IV (E150d)", category: "danger", description: "Manufactured with ammonium chemicals. Linked to metabolic toxins at high levels.", isAdditive: true, isPreservative: false, isColor: true, purpose: "Coloration" },
      { name: "Sodium Benzoate (E211)", category: "warning", description: "Popular preservation compound. Limit doses under FSSAI thresholds.", isAdditive: false, isPreservative: true, isColor: false, purpose: "Antimicrobial" }
    ],
    risksExplained: [
      "Provides 39g of pure added carbohydrates that cause immediate metabolic insulin load.",
      "Contains chemical preservative E211 and ammonium Caramel Color IV linked to high systemic toxicity."
    ],
    warnings: ["Excessive added sugars", "Synthesized INS additives found"],
    sustainabilityScore: 45,
    carbonFootprint: "0.45kg CO2e",
    alternatives: [
      { name: "Organic Stevia Botanical Elixir", description: "Sparkling spring fluids infused with biological tea leaves and herbal oils.", safetyScore: 96, nutritionScore: 90 }
    ],
    fssaiCompliant: { compliant: true, licenseFound: true, details: "FSSAI compliant for carbonated waters under threshold margins." }
  }
];

export default function App() {
  // Session Authentication state (default sandbox is guest-signed in for previews)
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('safebite_email') || 'srimanjuindira@gmail.com';
  });

  // Current view page router
  const [currentView, setCurrentView] = useState<string>(() => {
    return userEmail ? 'dashboard' : 'landing';
  });

  const [navigationCollapsed, setNavigationCollapsed] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('safebite_theme') === 'light') ? 'light' : 'dark';
  });
  const [aiHealth, setAiHealth] = useState({
    status: 'unknown',
    aiEngineActive: false,
    geminiConfigured: false,
  });

  // Health twin profile defaults
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('safebite_profile');
    if (saved) return JSON.parse(saved);
    return {
      age: 28,
      gender: 'female',
      weight: 62,
      height: 165,
      fitnessGoal: 'clean_eating',
      diabetes: true, // seeded default to showcase warning logic
      hypertension: false,
      allergies: ['Peanuts', 'Lactose'],
      dietaryPreferences: ['Vegan'],
      language: 'en'
    };
  });

  // Scan history list
  const [scans, setScans] = useState<FoodScanResult[]>(() => {
    const saved = localStorage.getItem('safebite_scans');
    if (saved) return JSON.parse(saved);
    return INITIAL_SCANS_SEED;
  });

  // Active review scan product analysis page
  const [activeAnalysisResult, setActiveAnalysisResult] = useState<FoodScanResult | null>(scans[0] || null);

  // Family profile lists
  const [familyProfiles, setFamilyProfiles] = useState<FamilyProfile[]>(() => {
    const saved = localStorage.getItem('safebite_family');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'fam_1', name: 'Arjun Dev (Son)', relation: 'child', allergies: ['Peanuts', 'Lactose'], dietaryPreferences: ['Vegetarian'], scanHistoryCount: 4 },
      { id: 'fam_2', name: 'Sarita Rawat (Partner)', relation: 'partner', allergies: ['Gluten'], dietaryPreferences: ['Vegan'], scanHistoryCount: 3 }
    ];
  });

  // Chat message streams
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('safebite_chat');
    return saved ? JSON.parse(saved) : [];
  });
  const [chatLoading, setChatLoading] = useState(false);

  // Sync and fetch from backend when userEmail changes
  useEffect(() => {
    if (!userEmail) return;

    let active = true;

    async function loadUserData() {
      try {
        // 1. Fetch Profile
        const profileRes = await fetch(`/api/profile?email=${encodeURIComponent(userEmail)}`);
        if (profileRes.ok && active) {
          const profileData = await profileRes.json();
          if (profileData && profileData.age) {
            setProfile(profileData);
          }
        }

        // 2. Fetch Family Members
        const familyRes = await fetch(`/api/family?email=${encodeURIComponent(userEmail)}`);
        if (familyRes.ok && active) {
          const familyData = await familyRes.json();
          if (Array.isArray(familyData)) {
            setFamilyProfiles(familyData);
          }
        }

        // 3. Fetch Scan History chronological ledger
        const scansRes = await fetch(`/api/scans?email=${encodeURIComponent(userEmail)}`);
        if (scansRes.ok && active) {
          const scansData = await scansRes.json();
          if (Array.isArray(scansData) && scansData.length > 0) {
            setScans(scansData);
            setActiveAnalysisResult(scansData[0]);
          }
        }
      } catch (err) {
        console.warn('Backend unavailable, running in local-first secure default sandbox mode.');
      }
    }

    loadUserData();

    return () => {
      active = false;
    };
  }, [userEmail]);

  // Sync back to local storage as secondary client cache
  useEffect(() => {
    if (userEmail) {
      localStorage.setItem('safebite_email', userEmail);
    } else {
      localStorage.removeItem('safebite_email');
    }
  }, [userEmail]);

  useEffect(() => {
    localStorage.setItem('safebite_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('safebite_scans', JSON.stringify(scans));
  }, [scans]);

  useEffect(() => {
    localStorage.setItem('safebite_family', JSON.stringify(familyProfiles));
  }, [familyProfiles]);

  useEffect(() => {
    localStorage.setItem('safebite_chat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('safebite_theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    async function refreshHealth() {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        if (!active) return;
        setAiHealth({
          status: data.status || 'ok',
          aiEngineActive: !!data.aiEngineActive,
          geminiConfigured: !!data.geminiConfigured,
        });
      } catch (err) {
        if (!active) return;
        setAiHealth({ status: 'offline', aiEngineActive: false, geminiConfigured: false });
      }
    }
    refreshHealth();
    const interval = window.setInterval(refreshHealth, 10000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUserEmail(null);
    setCurrentView('landing');
    localStorage.removeItem('safebite_email');
  };

  const handleUpdateProfile = async (updated: UserProfile) => {
    setProfile(updated);
    if (!userEmail) return;
    try {
      await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, profile: updated })
      });
    } catch (err) {
      console.warn('Backend profile update deferred:', err);
    }
  };

  const handleAddScan = async (newScan: FoodScanResult) => {
    const nextScans = [newScan, ...scans];
    setScans(nextScans);
    setActiveAnalysisResult(newScan);
    setCurrentView('product_analysis');

    if (!userEmail) return;
    try {
      await fetch('/api/scans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, scan: newScan })
      });
    } catch (err) {
      console.warn('Background scan history sync deferred:', err);
    }
  };

  const handleDeleteScan = async (id: string) => {
    const next = scans.filter(s => s.id !== id);
    setScans(next);
    if (activeAnalysisResult?.id === id) {
      setActiveAnalysisResult(next[0] || null);
    }

    if (!userEmail) return;
    try {
      await fetch(`/api/scans/${id}?email=${encodeURIComponent(userEmail)}`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.warn('Background delete sync deferred:', err);
    }
  };

  const handleClearAllScans = () => {
    if (window.confirm("Are you sure you want to clear your complete audited food list?")) {
      setScans([]);
      setActiveAnalysisResult(null);
      // Delete multi-records via bulk deletion helpers if needed
    }
  };

  const handleAddFamilyMember = async (name: string, relation: any, memberAllergies: string[]) => {
    const tempId = 'member_' + Math.random().toString(36).substr(2, 9);
    const tempMember: FamilyProfile = {
      id: tempId,
      name,
      relation,
      allergies: memberAllergies,
      dietaryPreferences: [],
      scanHistoryCount: 0
    };
    setFamilyProfiles(prev => [...prev, tempMember]);

    if (!userEmail) return;
    try {
      const res = await fetch('/api/family', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: userEmail,
          member: { name, relation, allergies: memberAllergies, dietaryPreferences: [] }
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.member) {
          // Replace temp with persistent postgres UUID
          setFamilyProfiles(prev => prev.map(m => m.id === tempId ? data.member : m));
        }
      }
    } catch (err) {
      console.warn('Background family add deferred:', err);
    }
  };

  const handleDeleteFamilyMember = async (id: string) => {
    setFamilyProfiles(prev => prev.filter(m => m.id !== id));

    if (!userEmail) return;
    try {
      await fetch(`/api/family/${id}?email=${encodeURIComponent(userEmail)}`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.warn('Background family deletion deferred:', err);
    }
  };

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: 'user_msg_' + Math.random().toString(36).substr(2, 9),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString()
    };

    const nextMessages = [...chatMessages, userMsg];
    setChatMessages(nextMessages);
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          userProfile: profile,
          currentProductContext: activeAnalysisResult
        })
      });

      const data = await response.json();
      if (data && data.message) {
        setChatMessages(prev => [...prev, data.message]);
      }
    } catch (err) {
      console.error("AI chat assistant failure", err);
    } finally {
      setChatLoading(false);
    }
  };

  // Helper check for static versus console page routing
  const isStaticView = ['landing', 'login', 'register', 'pricing', 'faq', 'contact'].includes(currentView);

  return (
    <div className={`min-h-screen flex flex-col justify-between select-none relative font-sans overflow-x-hidden ${theme === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-100 text-slate-900'}`}>
      
      {/* Decorative background grid mesh lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Static Landing Layout Router */}
      {isStaticView ? (
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {currentView === 'landing' && <div key="landing"><LandingPage onNavigate={setCurrentView} userEmail={userEmail} /></div>}
            {(currentView === 'login' || currentView === 'register') && (
              <div key="auth">
                <LoginPage 
                  onNavigate={setCurrentView} 
                  onLoginSuccess={handleLogin} 
                  isRegister={currentView === 'register'} 
                />
              </div>
            )}
            {currentView === 'pricing' && <div key="pricing"><PricingPage onNavigate={setCurrentView} /></div>}
            {currentView === 'faq' && <FAQPage key="faq" />}
            {currentView === 'contact' && <ContactPage key="contact" />}
          </AnimatePresence>

          {/* Quick Landing Sticky navigation links footer on landing subsets */}
          {currentView !== 'landing' && (
            <div className="py-6 border-t border-zinc-800 bg-zinc-950/80 text-center relative z-20">
              <button 
                onClick={() => setCurrentView('landing')} 
                className="text-xs text-zinc-500 hover:text-emerald-400 font-semibold underline underline-offset-4 transition-colors"
              >
                Back To Main Presentation Page
              </button>
            </div>
          )}
        </main>
      ) : (
        /* Full Console Dashboard Panel layout for Authenticated Users */
        <div id="saas-console-shell" className="flex-1 flex min-h-screen relative z-10 font-sans">
          
          <Navigation 
            currentView={currentView}
            onNavigate={setCurrentView}
            userEmail={userEmail}
            onLogout={handleLogout}
            collapsed={navigationCollapsed}
            setCollapsed={setNavigationCollapsed}
          />

          {/* Console pages viewport container */}
          <main className="flex-1 bg-zinc-950/20 flex flex-col min-h-screen">
            
            {/* Top Minimal Toolbar */}
            <header className="h-18 px-6 lg:px-8 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/20 backdrop-blur-xl">
              <div className="flex items-center flex-wrap gap-3 text-xs font-mono">
                <span className={`font-extrabold ${aiHealth.aiEngineActive ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {aiHealth.aiEngineActive ? 'Gemini AI Online' : 'Fallback Mode Active'}
                </span>
                <span className="hidden sm:inline text-zinc-500">•</span>
                <span className="hidden sm:inline text-zinc-400">
                  {aiHealth.geminiConfigured ? 'Gemini key configured' : 'Gemini key missing'}
                </span>
                <span className="hidden sm:inline text-zinc-500">•</span>
                <span className="text-zinc-500">{aiHealth.status === 'offline' ? 'API offline' : 'Health OK'}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="py-1.5 px-3 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-100 hover:bg-zinc-800 transition-all text-xs font-semibold flex items-center gap-2"
                >
                  {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="py-1.5 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>Refresh</span>
                </button>
                <button 
                  onClick={() => setCurrentView('chat')}
                  className="py-1.5 px-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15 text-xs font-extrabold flex items-center space-x-2 transition-all cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Dietitian Chat</span>
                </button>
              </div>
            </header>

            {/* Injected Active Router view with animated entries */}
            <div className="flex-1 overflow-y-auto pb-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="h-full"
                >
                  {currentView === 'dashboard' && (
                    <DashboardView 
                      scans={scans}
                      profile={profile}
                      onNavigate={setCurrentView}
                      onSelectScan={(s) => {
                        setActiveAnalysisResult(s);
                        setCurrentView('product_analysis');
                      }}
                    />
                  )}

                  {currentView === 'scanner' && (
                    <ScannerView 
                      onScanCompleted={handleAddScan}
                      profile={profile}
                    />
                  )}

                  {currentView === 'product_analysis' && activeAnalysisResult && (
                    <AnalysisView 
                      result={activeAnalysisResult}
                      profile={profile}
                      onBackToScanner={() => setCurrentView('scanner')}
                    />
                  )}

                  {currentView === 'chat' && (
                    <ChatView 
                      messages={chatMessages}
                      onSendMessage={handleSendMessage}
                      onClearHistory={() => setChatMessages([])}
                      userProfile={profile}
                      activeProductContext={activeAnalysisResult}
                      loading={chatLoading}
                    />
                  )}

                  {currentView === 'history' && (
                    <HistoryView 
                      scans={scans}
                      onSelectScan={(s) => {
                        setActiveAnalysisResult(s);
                        setCurrentView('product_analysis');
                      }}
                      onDeleteScan={handleDeleteScan}
                      onClearAll={handleClearAllScans}
                    />
                  )}

                  {currentView === 'reports' && (
                    <ReportsView 
                      scans={scans}
                      profile={profile}
                    />
                  )}

                  {currentView === 'profile' && (
                    <ProfileView 
                      profile={profile}
                      onUpdateProfile={handleUpdateProfile}
                    />
                  )}

                  {currentView === 'family' && (
                    <FamilyView 
                      profile={profile}
                      familyProfiles={familyProfiles}
                      onAddMember={handleAddFamilyMember}
                      onDeleteMember={handleDeleteFamilyMember}
                    />
                  )}

                  {currentView === 'settings' && (
                    <SettingsView 
                      userEmail={userEmail}
                    />
                  )}

                  {currentView === 'admin' && (
                    <AdminView />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>

        </div>
      )}

    </div>
  );
}
