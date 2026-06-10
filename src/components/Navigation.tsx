import React from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  ScanLine, 
  FileText, 
  MessageSquare, 
  History, 
  TrendingUp, 
  UserCog, 
  Users, 
  Settings, 
  ShieldAlert, 
  LogOut,
  HelpCircle,
  Menu,
  ChevronRight
} from 'lucide-react';

interface NavigationProps {
  currentView: string;
  onNavigate: (view: string) => void;
  userEmail: string | null;
  onLogout: () => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  isAdmin?: boolean;
}

export function Navigation({
  currentView,
  onNavigate,
  userEmail,
  onLogout,
  collapsed,
  setCollapsed,
  isAdmin = true
}: NavigationProps) {

  const mainNavItems = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'AI Food Scanner', icon: ScanLine },
    { id: 'chat', label: 'AI Chat Assistant', icon: MessageSquare },
    { id: 'history', label: 'Scan History', icon: History },
    { id: 'reports', label: 'Reports Dashboard', icon: TrendingUp },
    { id: 'family', label: 'Family Accounts', icon: Users },
  ];

  const adminNavItems = [
    { id: 'admin', label: 'Admin Terminal', icon: ShieldAlert },
  ];

  const personalNavItems = [
    { id: 'profile', label: 'Personal Health Twin', icon: UserCog },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const infoNavItems = [
    { id: 'faq', label: 'FAQ Page', icon: HelpCircle },
  ];

  return (
    <aside className={`bg-zinc-950/50 border-r border-zinc-800 flex flex-col justify-between transition-all duration-300 relative z-30 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Top Brand Banner */}
      <div>
        <div className="h-18 flex items-center px-4 border-b border-zinc-800 justify-between">
          {!collapsed ? (
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-zinc-950 stroke-[2.5]" />
              </div>
              <div className="text-left">
                <span className="font-extrabold text-sm tracking-tight text-white block">SafeBite <span className="text-emerald-400">AI</span></span>
                <span className="text-[9px] text-zinc-500 uppercase tracking-widest block font-bold leading-none">Security Portal</span>
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center cursor-pointer" onClick={() => onNavigate('landing')}>
                <ShieldCheck className="w-5 h-5 text-zinc-950 stroke-[2.5]" />
              </div>
            </div>
          )}

          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="hidden md:flex p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        {/* User Account brief Card */}
        {userEmail && !collapsed && (
          <div className="p-4 mx-3 my-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center space-x-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs uppercase shadow-sm">
              {userEmail.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate leading-snug">{userEmail.split('@')[0]}</p>
              <span className="text-[10px] text-emerald-400 font-semibold block uppercase tracking-widest leading-none">Pro Plan</span>
            </div>
          </div>
        )}

        {/* Navigation Group 1: CORE SECTIONS */}
        <div className="px-3 py-4 space-y-1">
          <span className={`text-[10px] font-extrabold uppercase text-zinc-650 tracking-wider px-3 block mb-2 ${collapsed && 'text-center text-[8px]'}`}>
            {collapsed ? 'Core' : 'Food Concierge'}
          </span>
          {mainNavItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center h-11 rounded-xl px-3 transition-all text-left relative group ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60 border border-transparent'
                }`}
              >
                <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-emerald-400' : 'text-zinc-500 group-hover:text-zinc-200'}`} />
                {!collapsed && (
                  <span className="ml-3 text-xs leading-none">{item.label}</span>
                )}
                {collapsed && (
                  <div className="absolute left-16 bg-zinc-950 text-white text-[10px] py-1.5 px-3 rounded-lg border border-zinc-800 opacity-0 group-hover:opacity-100 pointer-events-none transition-all shadow-xl font-medium whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}

          {/* Admin Row */}
          {isAdmin && (
            <div className="pt-2">
              <span className={`text-[10px] font-extrabold uppercase text-zinc-650 tracking-wider px-3 block mb-2 ${collapsed && 'text-center text-[8px]'}`}>
                {collapsed ? 'Adm' : 'System Terminal'}
              </span>
              {adminNavItems.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center h-11 rounded-xl px-3 transition-all text-left relative group ${
                      isActive 
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60 border border-transparent'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-indigo-400' : 'text-zinc-500'}`} />
                    {!collapsed && (
                      <span className="ml-3 text-xs leading-none">{item.label}</span>
                    )}
                    {collapsed && (
                      <div className="absolute left-16 bg-zinc-950 text-white text-[10px] py-1.5 px-3 rounded-lg border border-zinc-800 opacity-0 group-hover:opacity-100 pointer-events-none transition-all shadow-xl font-medium whitespace-nowrap z-50">
                        {item.label}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Settings / Personal Twin */}
          <div className="pt-2">
            <span className={`text-[10px] font-extrabold uppercase text-zinc-650 tracking-wider px-3 block mb-2 ${collapsed && 'text-center text-[8px]'}`}>
              {collapsed ? 'User' : 'Personal & Config'}
            </span>
            {personalNavItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center h-11 rounded-xl px-3 transition-all text-left relative group ${
                    isActive 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold' 
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60 border border-transparent'
                  }`}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <span className="ml-3 text-xs leading-none">{item.label}</span>
                  )}
                  {collapsed && (
                    <div className="absolute left-16 bg-zinc-950 text-white text-[10px] py-1.5 px-3 rounded-lg border border-zinc-800 opacity-0 group-hover:opacity-100 pointer-events-none transition-all shadow-xl font-medium whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Help Center */}
          <div className="pt-2">
            {infoNavItems.map((item) => {
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="w-full flex items-center h-11 rounded-xl px-3 text-zinc-450 hover:text-white hover:bg-zinc-900/60 transition-all text-left relative group border border-transparent"
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <span className="ml-3 text-xs leading-none">{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Logout Row at Bottom */}
      <div className="p-3 border-t border-zinc-800">
        <button
          onClick={onLogout}
          className="w-full flex items-center h-11 rounded-xl px-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all text-left group relative border border-transparent"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && (
            <span className="ml-3 text-xs font-semibold">Sign Out Gateway</span>
          )}
        </button>
      </div>
    </aside>
  );
}
