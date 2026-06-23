import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Sparkles, 
  PlusCircle, 
  ArrowRight, 
  CheckCircle, 
  AlertCircle, 
  Flame, 
  HelpCircle, 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  CreditCard, 
  Check, 
  Menu, 
  X, 
  Apple, 
  Lock,
  User,
  HeartPulse,
  BrainCircuit,
  Languages
} from 'lucide-react';

interface StaticPagesProps {
  onNavigate: (view: string) => void;
  onLoginSuccess: (email: string) => void;
  userEmail: string | null;
  onLogout: () => void;
}

export function StaticPages({ onNavigate, onLoginSuccess, userEmail, onLogout }: StaticPagesProps) {
  return null; // Anchor component if direct nesting, but we define separate page exports here.
}

// ----------------------------------------------------
// LANDING PAGE COMPONENT
// ----------------------------------------------------
export function LandingPage({ onNavigate, userEmail }: { onNavigate: (view: string) => void; userEmail: string | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div id="landing-page" className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500 selection:text-zinc-950 overflow-x-hidden text-left">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[35rem] h-[35rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Landing Navbar */}
      <header className="relative z-50 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6 text-zinc-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-white">SafeBite <span className="text-emerald-400">AI</span></span>
              <p className="text-[10px] text-zinc-400 tracking-wider uppercase font-medium">Nutrition Intel</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-350">
            <button onClick={() => onNavigate('landing')} className="hover:text-emerald-400 transition-colors cursor-pointer">Features</button>
            <button onClick={() => onNavigate('pricing')} className="hover:text-emerald-400 transition-colors cursor-pointer">Pricing</button>
            <button onClick={() => onNavigate('faq')} className="hover:text-emerald-400 transition-colors cursor-pointer">FAQ</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors cursor-pointer">Contact</button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {userEmail ? (
              <button 
                onClick={() => onNavigate('dashboard')} 
                className="px-5 h-10 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>Enter Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button onClick={() => onNavigate('login')} className="text-zinc-300 hover:text-white transition-colors text-sm font-medium cursor-pointer">
                  Sign In
                </button>
                <button 
                  onClick={() => onNavigate('register')} 
                  className="px-5 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-white font-medium text-sm hover:bg-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  Join Free
                </button>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden text-zinc-300 hover:text-white p-2 cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile slide menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-zinc-900 bg-zinc-950 px-6 py-6 space-y-4 flex flex-col"
            >
              <button onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }} className="text-left text-zinc-350 hover:text-white font-medium py-1 cursor-pointer">Features</button>
              <button onClick={() => { onNavigate('pricing'); setMobileMenuOpen(false); }} className="text-left text-zinc-355 hover:text-white font-medium py-1 cursor-pointer">Pricing</button>
              <button onClick={() => { onNavigate('faq'); setMobileMenuOpen(false); }} className="text-left text-zinc-355 hover:text-white font-medium py-1 cursor-pointer">FAQ</button>
              <button onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }} className="text-left text-zinc-355 hover:text-white font-medium py-1 cursor-pointer">Contact</button>
              <hr className="border-zinc-900 my-2" />
              {userEmail ? (
                <button 
                  onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full text-center h-11 bg-emerald-500 text-zinc-950 rounded-xl font-bold flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="space-y-3">
                  <button onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }} className="w-full text-center py-2 text-zinc-300 hover:text-white font-semibold cursor-pointer">Sign In</button>
                  <button onClick={() => { onNavigate('register'); setMobileMenuOpen(false); }} className="w-full text-center h-11 bg-zinc-900 text-white border border-zinc-800 rounded-xl font-medium cursor-pointer">Join Free</button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1.5 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-xs text-emerald-400 font-semibold tracking-wide uppercase">AI-Powered Food Intelligence</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-sans font-extrabold text-5xl md:text-7xl text-white tracking-tight leading-tight max-w-4xl"
        >
          Know What's In Your Food.<br />
          <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">Eat With Confidence.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mt-6 leading-relaxed"
        >
          Upload a food label, capture ingredient packages, or scan barcodes to instantly extract harmful additives, analyze personal allergen matches, and receive customized health grades.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md"
        >
          <button 
            onClick={() => onNavigate(userEmail ? 'dashboard' : 'register')} 
            className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-zinc-950 font-bold hover:shadow-xl hover:shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 cursor-pointer"
          >
            <span>Start Free Analysis</span>
            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
          </button>
          <button 
            onClick={() => onNavigate('pricing')} 
            className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 text-white font-semibold hover:bg-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-center cursor-pointer"
          >
            View Pricing
          </button>
        </motion.div>

        {/* Dynamic Launch visual badges */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
          {[
            { icon: ShieldCheck, title: "OCR Label Scanner", desc: "Extract ingredient lists instantly via high-fidelity camera OCR." },
            { icon: BrainCircuit, title: "AI Hazard Detection", desc: "Flag carcinogenic colorants, ultra-processed sugars, & toxic INS additives." },
            { icon: HeartPulse, title: "Personal Health Twin", desc: "Build tailored profiles for diabetes, high blood pressure, and food allergies." },
            { icon: Languages, title: "FSSAI & Multi-Lingual", desc: "Evaluate Indian food packets with full Tamil & Hindi translation support." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-850 text-left hover:border-zinc-800 hover:bg-zinc-900/60 transition-all"
            >
              <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20 mb-4">
                <item.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust & Compliance Section */}
      <section className="bg-zinc-950/60 border-y border-zinc-900 py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:max-w-md text-left">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Protect Your Family's Daily Dietary Standards</h2>
            <p className="text-zinc-400 text-sm mt-4 leading-relaxed">
              SafeBite AI cross-references input food substances against authoritative safety data from WHO, EFSA, FSSAI, and leading allergens research. Avoid artificial colors like Erythrosine or controversial toxic preservatives in three seconds.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-medium text-sm">
                <CheckCircle className="w-4 h-4" /> <span>99.8% Medical Terminology Accuracy</span>
              </div>
              <div className="flex items-center space-x-2 text-emerald-400 font-medium text-sm">
                <CheckCircle className="w-4 h-4" /> <span>Unified Scan histories across Family Profiles</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:max-w-xl bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 py-1.5 px-3 bg-red-500/10 border-b border-l border-red-500/25 text-red-400 text-[10px] font-bold uppercase rounded-bl-xl tracking-widest">
              Live Safe-Grade Alert Mockup
            </div>
            <div className="flex items-center space-x-3 mb-6 bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-white">Warning: High Saturated Fat</h4>
                <p className="text-[10px] text-zinc-500">Scan date: Today 08:30 AM</p>
              </div>
            </div>
            
            <div className="space-y-3 font-mono text-left">
              <div className="text-xs text-zinc-400"><span className="text-emerald-400"># Ingredients Scanned:</span> 12</div>
              <div className="text-xs text-red-400"><span className="text-zinc-300"># E150d (Caramel Color):</span> Potential toxic threat detected</div>
              <div className="text-xs text-orange-400"><span className="text-zinc-300"># Sodium Nitrate:</span> High risk preservative</div>
              <div className="border-t border-zinc-800 pt-4 mt-4 text-xs text-zinc-400">
                <span className="text-white block font-sans font-bold not-italic mb-1">Dietitian AI Recommendation:</span>
                "Choose organic rye flatbreads or baked natural multi-seed biscuits to optimize prebiotic dietary fibers."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <footer className="py-16 text-center border-t border-zinc-900 text-zinc-500 text-xs px-6">
        <p className="max-w-md mx-auto mb-4">
          SafeBite AI is dedicated to public nutrition empowerment. Always consult professional certified physicians for acute medical allergen issues.
        </p>
        <p>&copy; 2026 SafeBite AI Platform. Incorporated under SaaS Food Safe Global. All rights reserved.</p>
      </footer>
    </div>
  );
}

// ----------------------------------------------------
// LOGIN & REGISTRATION COMPONENT
// ----------------------------------------------------
export function LoginPage({ 
  onNavigate, 
  onLoginSuccess, 
  isRegister = false 
}: { 
  onNavigate: (view: string) => void; 
  onLoginSuccess: (email: string) => void;
  isRegister?: boolean;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please provide an email address.');
      return;
    }
    if (password.length < 5) {
      setError('Password must be at least 5 characters.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(email);
      onNavigate('dashboard');
    }, 850);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-center py-12 px-6 lg:px-8 relative font-sans text-zinc-100 text-left">
      <div className="absolute inset-0 bg-zinc-900/20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="flex justify-center items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="w-11 h-11 bg-emerald-500 flex items-center justify-center rounded-xl shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-6 h-6 text-zinc-950 stroke-[2.5]" />
          </div>
          <div className="text-left">
            <span className="font-extrabold text-xl tracking-tight text-white">SafeBite <span className="text-emerald-400">AI</span></span>
            <p className="text-[9px] text-zinc-405 tracking-widest uppercase font-semibold">Nutrition Shield</p>
          </div>
        </div>
        <h2 className="mt-8 text-center text-3xl font-extrabold text-white tracking-tight">
          {isRegister ? 'Create your Health Twin Account' : 'Sign in to SafeBite AI'}
        </h2>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Or{' '}
          <button 
            type="button"
            onClick={() => onNavigate(isRegister ? 'login' : 'register')} 
            className="font-medium text-emerald-400 hover:text-emerald-300 underline underline-offset-4 transition-all cursor-pointer"
          >
            {isRegister ? 'sign in to your existing portal' : 'register for a free SafeBite account'}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-zinc-900/50 backdrop-blur-md py-8 px-6 border border-zinc-800 shadow-xl rounded-3xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Dr. Jane Dev"
                    className="block w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full pl-10 pr-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                  Password
                </label>
                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => alert("Password reset route: Enter registered email to send link")}
                    className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-4 py-3 bg-zinc-955 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center space-x-2.5 text-xs text-red-400">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-emerald-500 text-zinc-950 font-bold rounded-xl text-sm hover:bg-emerald-400 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-400/20 transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>Securing Environment...</span>
              ) : (
                <>
                  <span>{isRegister ? 'Create Free Account' : 'Authenticate Dashboard'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center bg-transparent">
            <span className="text-xs text-zinc-500 uppercase tracking-widest block mb-4">Or Quick Social Login</span>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => { setEmail('srimanjuindira@gmail.com'); onLoginSuccess('srimanjuindira@gmail.com'); onNavigate('dashboard'); }}
                className="h-11 bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 rounded-xl text-xs font-semibold text-zinc-300 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span className="font-extrabold text-emerald-400">G</span>
                <span>Google</span>
              </button>
              <button 
                onClick={() => { setEmail('family-safebite@gmail.com'); onLoginSuccess('family-safebite@gmail.com'); onNavigate('dashboard'); }}
                className="h-11 bg-zinc-955 bg-zinc-950 border border-zinc-800 hover:bg-zinc-900 rounded-xl text-xs font-semibold text-zinc-300 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Apple className="w-3.5 h-3.5" />
                <span>Apple ID</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// PRICING PAGE
// ----------------------------------------------------
export function PricingPage({ onNavigate }: { onNavigate: (view: string) => void }) {
  return (
    <div className="min-h-screen bg-zinc-955 bg-zinc-950 text-zinc-100 py-16 px-6 font-sans text-left">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-4">
            <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">SaaS Plans</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Flexible Plans For Every Healthy Family</h1>
          <p className="text-zinc-400 text-sm mt-4">
            Free forever tier for quick label scanning. Upgrade for complete Health Twin modeling, advanced family profiles, and detailed allergen reports.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
          {/* FREE PLAN */}
          <div className="bg-zinc-950/60 border border-zinc-800 hover:border-zinc-700/85 rounded-3xl p-8 flex flex-col justify-between relative transition-all">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Basic Food Scanner</h3>
              <p className="text-xs text-zinc-405 leading-relaxed min-h-[40px]">Essential additive screening and simple text inputs.</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-white">$0</span>
                <span className="text-xs text-zinc-500 ml-1">/ Free Forever</span>
              </div>
              <hr className="border-zinc-850 border-zinc-800 mb-6" />
              <ul className="space-y-3.5 text-xs text-zinc-300">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>5 Food Label Scans per day</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Basic OCR Additive analysis</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Allergy risk indicator warnings</span>
                </li>
              </ul>
            </div>
            <button onClick={() => onNavigate('register')} className="w-full h-11 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl mt-8 text-xs font-semibold text-white transition-all cursor-pointer">
              Sign Up For Free
            </button>
          </div>

          {/* PRO PLAN - FEATURED */}
          <div className="bg-zinc-950/80 border-2 border-emerald-500 rounded-3xl p-8 flex flex-col justify-between relative transition-all shadow-xl shadow-emerald-500/5">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-emerald-500 text-zinc-950 text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
              Most Popular
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Family Health Twin</h3>
              <p className="text-xs text-zinc-400 leading-relaxed min-h-[40px]">Granular personalized profiles, multi-family accounts, and advanced SafeBite food intelligence.</p>
              <div className="my-6">
                <span className="text-4xl font-black text-white">$9</span>
                <span className="text-xs text-zinc-400 ml-1">/ Month</span>
              </div>
              <hr className="border-emerald-500/20 mb-6" />
              <ul className="space-y-3.5 text-xs text-zinc-300">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited High-Quality Scans</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Personalized compatibility engine scaling</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Family health aggregate monitoring</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>FSSAI compliance + Tamil & Hindi support</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI chat nutritionist history memory</span>
                </li>
              </ul>
            </div>
            <button onClick={() => onNavigate('register')} className="w-full h-11 bg-emerald-500 text-zinc-950 font-bold hover:bg-emerald-400 rounded-xl mt-8 text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer">
              <span>Start Free Pro Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* ADMIN / ENTERPRISE PLAN */}
          <div className="bg-zinc-955 bg-zinc-950/60 border border-zinc-800 hover:border-zinc-700/80 rounded-3xl p-8 flex flex-col justify-between relative transition-all">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Health Auditor</h3>
              <p className="text-xs text-zinc-400 leading-relaxed min-h-[40px]">Integrated dashboard monitoring, compliance auditing, and unlimited exports.</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-white">$29</span>
                <span className="text-xs text-zinc-500 ml-1">/ month</span>
              </div>
              <hr className="border-zinc-800 mb-6" />
              <ul className="space-y-3.5 text-xs text-zinc-300">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Everything in Family Health Twin</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Batch OCR Ingredient scanner uploads</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Printable PDF report exports for clinics</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>API Integration options for stores</span>
                </li>
              </ul>
            </div>
            <button onClick={() => onNavigate('register')} className="w-full h-11 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 rounded-xl mt-8 text-xs font-semibold text-white transition-all cursor-pointer">
              Initialize Enterprise
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// FAQ PAGE
// ----------------------------------------------------
export function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does the AI identify food dangers and chemicals?",
      a: "When you scan an ingredient label, our system performs high-precision optical character recognition (OCR) and food safety analysis. The found ingredients, E-numbers (like E211 or INS chemicals), and thickeners are matched against international safety databases. We highlight harmful coloring agents, sodium excess, refined glucose levels, and synthetic compounds in plain English, Tamil, or Hindi."
    },
    {
      q: "Can I manage multiple family allergens?",
      a: "Yes! With the Family Twin features, you can create customized profiles for children or seniors. Each profile specifies detailed allergies (e.g., Peanuts, Dairy, Lactose, Gluten, Tree nuts) and goals (e.g., Diabetes, Hypertension). Future scans instantly generate clear compatibility markers warning of potential triggers."
    },
    {
      q: "What is FSSAI compliance checker?",
      a: "For Indian users, our platform reviews packaging ingredient profiles against food category thresholds published by the Food Safety and Standards Authority of India (FSSAI). It cross-checks standard labels, license structures, and synthetic additions, allowing local parents to screen daily snacks."
    },
    {
      q: "How accurate is the ingredient identification?",
      a: "SafeBite intelligence ensures highly context-aware text parsing. It successfully recognizes scientific names (e.g. 'arachis hypogaea' as peanut), brand synonyms, and INS preservatives. However, for severe medical dietary requirements, users should still verify trace cross-contamination declarations."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 py-16 px-6 font-sans text-left">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <HelpCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Food Safety Questions</h1>
          <p className="text-zinc-400 text-sm mt-3">All your queries about preservatives, OCR scanners, and allergen profiles cleared.</p>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden transition-all">
                <button 
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-zinc-100 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="text-sm">{faq.q}</span>
                  <div className={`w-6 h-6 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-400 transition-transform ${isOpen && 'rotate-180 text-emerald-400'}`}>
                    &darr;
                  </div>
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[300px] border-t border-zinc-900 py-5 px-6' : 'max-h-0'}`}>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// CONTACT PAGE
// ----------------------------------------------------
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 py-16 px-6 font-sans text-left">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="text-left flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Get in touch with SafeBite AI Team</h1>
            <p className="text-zinc-400 text-sm mt-4 leading-relaxed">
              Have specific partnership requests, food recall tips, or clinical license inquiries? Fill out the secure form and our nutrition scientists will respond within 24 hours.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center text-emerald-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 font-medium">Email Address</h4>
                  <p className="text-sm font-semibold text-white">support@safebiteai.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center text-emerald-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 font-medium">Hotline Support</h4>
                  <p className="text-sm font-semibold text-white">+1 (800) SAFE-BITE</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-zinc-955 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center text-emerald-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-400 font-medium">Global Headquarters</h4>
                  <p className="text-sm font-semibold text-white">Silicon Valley, Bangalore Sub-center</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>Leave a secure message</span>
            </h3>

            <form onSubmit={handleSend} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="John Doe" 
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="john@example.com" 
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-805 text-white rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  placeholder="Write your note or question about additive risks here..." 
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-xl text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                />
              </div>

              {submitted && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Thank you! Your message was submitted successfully.</span>
                </div>
              )}

              <button type="submit" className="w-full h-11 bg-emerald-500 text-zinc-950 font-bold hover:bg-emerald-400 rounded-xl text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer">
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
