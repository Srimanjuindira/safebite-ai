import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  HelpCircle, 
  Flame, 
  Trash2,
  Bookmark,
  ShieldCheck
} from 'lucide-react';
import { ChatMessage, FoodScanResult, UserProfile } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onClearHistory: () => void;
  userProfile: UserProfile;
  activeProductContext: FoodScanResult | null;
  loading: boolean;
}

export function ChatView({
  messages,
  onSendMessage,
  onClearHistory,
  userProfile,
  activeProductContext,
  loading
}: ChatViewProps) {
  const [inputText, setInputText] = useState('');
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const sampleChips = [
    { text: "Explain the risks of Aspartame E951" },
    { text: "What additives should diabetic people avoid?" },
    { text: "Explain E211 and organic alternatives" },
    { text: "Is FSSAI compliant organic oats healthy?" }
  ];

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto font-sans text-zinc-200 h-auto flex flex-col justify-between space-y-6">
      
      {/* Title bar */}
      <div className="flex items-center justify-between">
        <div className="text-left">
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <Bot className="w-7 h-7 text-emerald-400" />
            <span>AI Dietitian Nutritionist</span>
          </h1>
          <p className="text-zinc-400 text-xs mt-1">
            Ask about complex chemical codes, FSSAI regulations, hidden sugars, or safe family eating.
          </p>
        </div>

        {messages.length > 0 && (
          <button 
            onClick={onClearHistory}
            className="p-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-red-400 rounded-xl transition-all text-xs font-semibold text-zinc-400 flex items-center space-x-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Flush Logs</span>
          </button>
        )}
      </div>

      {/* Active Scan context helper alert banner */}
      {activeProductContext && (
        <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 text-left flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center space-x-3 text-xs leading-normal font-normal">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold">Investigating context: {activeProductContext.productName}</p>
              <p className="text-zinc-400 mt-0.5">Safety index: {activeProductContext.safetyScore}% • {activeProductContext.ingredients?.length} substances detected.</p>
            </div>
          </div>
          <span className="py-1 px-2.5 bg-zinc-950 text-emerald-400 border border-zinc-800 rounded-lg text-[10px] font-mono uppercase tracking-wider font-extrabold leading-none">Context Memory Active</span>
        </div>
      )}

      {/* Chat Messages container */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-4 lg:p-6 h-[400px] overflow-y-auto space-y-4 shadow-inner">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-6">
            <MessageSquare className="w-12 h-12 text-zinc-700 animate-pulse" />
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-zinc-300">How Can SafeBite AI Assist Today?</h3>
              <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
                Our database translates E-codes, highlights allergens, and evaluates FSSAI compliant ingredients to guide daily family grocery checks.
              </p>
            </div>

            {/* Quick Helper Choice Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-xl">
              {sampleChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(chip.text)}
                  className="py-2 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 hover:text-white border border-zinc-800 text-xs text-zinc-400 transition-all font-medium text-left cursor-pointer"
                >
                  {chip.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m) => {
              const isUser = m.role === 'user';
              return (
                <div 
                  key={m.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'} text-left`}
                >
                  <div className={`flex space-x-3.5 max-w-[85%] ${isUser && 'flex-row-reverse space-x-reverse'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isUser ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-900 border border-zinc-800 text-emerald-400'
                    }`}>
                      {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`p-4 rounded-2xl text-xs leading-relaxed font-normal whitespace-pre-wrap select-text ${
                      isUser 
                        ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/20' 
                        : 'bg-zinc-900 text-zinc-300 border border-zinc-800/80 shadow-md'
                    }`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start text-left">
                <div className="flex space-x-3.5 items-center">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="flex space-x-1.5 p-3 rounded-2xl bg-zinc-900 border border-zinc-800">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-75" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-150" />
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-300" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>
        )}
      </div>

      {/* Input Message Form */}
      <form onSubmit={handleSend} className="relative z-10">
        <div className="flex items-center space-x-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 focus-within:border-emerald-500 transition-all">
          <input 
            type="text"
            value={inputText}
            disabled={loading}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type ingredient inquiry (e.g., 'Is Caramel Color IV safe?')..."
            className="flex-1 bg-transparent px-3 py-2 border-none font-medium text-white placeholder-zinc-650 focus:outline-none text-xs focus:ring-0 leading-normal"
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || loading}
            className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 disabled:opacity-45 transition-all flex items-center justify-center font-bold cursor-pointer"
          >
            <Send className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </form>

    </div>
  );
}
