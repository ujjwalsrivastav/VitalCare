'use client';

import React, { useState } from 'react';
import { X, Sparkles, Send, CheckCircle, RefreshCw, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

interface AuraCopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
  city: string;
}

export const AuraCopilotModal: React.FC<AuraCopilotModalProps> = ({ isOpen, onClose, city }) => {
  const [messages, setMessages] = useState<{ sender: 'user' | 'aura'; text: string; actions?: string[]; riskLevel?: string }[]>([
    {
      sender: 'aura',
      text: `Hello! I am Aura, your Urban Air Quality Copilot for ${city}. Ask me how to protect vulnerable family members, verify safe school commute routes, or reduce your winter heating and cooking emissions today.`,
      actions: [
        'Check current ground-level inversion advisory',
        'Verify your home window sealing and DIY air scrubber setup',
        'Select clean transit modes for morning travel'
      ],
      riskLevel: 'HIGH'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const query = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: query }]);
    setLoading(true);

    try {
      const res = await fetch('/api/air/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, city })
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [
          ...prev,
          {
            sender: 'aura',
            text: data.replyText,
            actions: data.immediateActions,
            riskLevel: data.riskLevel
          }
        ]);
      }
    } catch {
      setMessages(prev => [
        ...prev,
        {
          sender: 'aura',
          text: 'During severe winter smog inversions, keep family members in an air-scrubbed central room and seal drafts with microfiber door blankets.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-teal-50 via-slate-50 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">Aura Smog Copilot</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Contextual Winter Smog & Family Health Advisor ({city})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-xl p-4 rounded-3xl text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-tr from-teal-600 to-emerald-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200/50 dark:border-slate-700/50'
                }`}
              >
                <p>{m.text}</p>
                {m.actions && m.actions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700/70 space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-600 dark:text-teal-400 block">
                      Immediate Protection Steps:
                    </span>
                    {m.actions.map((act, i) => (
                      <div key={i} className="text-xs flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 pl-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-teal-500" />
              <span>Aura is calculating atmospheric dispersion parameters...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2 bg-slate-50 dark:bg-slate-900/60">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about school commutes, DIY filter maintenance, cooking tips..."
            className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-bold text-sm shadow-md disabled:opacity-50 flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
