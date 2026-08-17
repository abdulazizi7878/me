'use client';

import React, { useState, useEffect } from 'react';
import { Palette, Smartphone, Sun, Check } from 'lucide-react';

const themes = [
  { id: 'device', name: 'Device Default', preview: '#10b981', icon: <Smartphone className="w-4 h-4" /> },
  { id: 'cyber', name: 'Cyber Space', preview: '#06b6d4', icon: null },
  { id: 'light', name: 'Clean Light', preview: '#0284c7', icon: <Sun className="w-4 h-4" /> },
];

export default function ThemeSwitcherOverlay() {
  const [currentTheme, setCurrentTheme] = useState('device');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle theme switcher"
        className="flex items-center gap-3 py-3 px-5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-xl shadow-2xl text-zinc-100 hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
      >
        <Palette className="w-5 h-5 text-emerald-400" />
        <span className="text-sm font-semibold capitalize tracking-wide hidden sm:inline">{currentTheme}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-zinc-900 border border-zinc-800 backdrop-blur-2xl shadow-2xl p-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
            Select Theme
          </div>
          <div className="flex flex-col gap-1.5">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setCurrentTheme(t.id);
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  currentTheme === t.id
                    ? 'bg-emerald-500 text-zinc-950 shadow-sm font-semibold'
                    : 'text-zinc-200 hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  {t.icon ? (
                    <span className="shrink-0">{t.icon}</span>
                  ) : (
                    <span 
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0" 
                      style={{ backgroundColor: t.preview }} 
                    />
                  )}
                  <span>{t.name}</span>
                </div>
                {currentTheme === t.id && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}