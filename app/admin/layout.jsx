'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare, 
  ToggleLeft, 
  User, 
  Link2, 
  Settings, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck, 
  Palette, 
  Smartphone, 
  Sun, 
  Check, 
  LogOut 
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Messages', href: '/admin/messages', icon: <MessageSquare className="w-5 h-5" /> },
  { name: 'Availability', href: '/admin/availability', icon: <ToggleLeft className="w-5 h-5" /> },
  { name: 'Profile', href: '/admin/profile', icon: <User className="w-5 h-5" /> },
  { name: 'Links', href: '/admin/links', icon: <Link2 className="w-5 h-5" /> },
  { name: 'Settings', href: '/admin/settings', icon: <Settings className="w-5 h-5" /> },
];

const themes = [
  { id: 'device', name: 'Device Default', icon: <Smartphone className="w-4 h-4" /> },
  { id: 'cyber', name: 'Cyber Space', icon: null, preview: '#06b6d4' },
  { id: 'light', name: 'Clean Light', icon: <Sun className="w-4 h-4" /> },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile drawer state
  const [isCollapsed, setIsCollapsed] = useState(false); // Desktop collapse state
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('device');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-['Ubuntu',sans-serif] flex transition-colors duration-300 selection:bg-[var(--accent-color)]/30 selection:text-[var(--text-primary)]">
      
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)} 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar (Desktop & Mobile Drawer) - Fixed positioning on desktop to prevent scrolling */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[var(--bg-card)] border-r border-[var(--border-color)] backdrop-blur-xl transition-all duration-300 lg:sticky lg:top-0 lg:h-screen ${
          isCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${
          sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header / Brand */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-[var(--border-color)] shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center shrink-0 shadow-inner">
              <ShieldCheck className="w-5 h-5" style={{ color: 'var(--accent-color)' }} />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="font-bold text-sm tracking-tight text-[var(--text-primary)] truncate">Abdulaziz</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-color)]">Admin Portal</span>
              </div>
            )}
          </div>
          
          {/* Mobile Close Button */}
          <button 
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="p-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-[var(--accent-color)] text-[var(--accent-text)] font-bold shadow-lg shadow-[var(--glow-color)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)] border border-transparent hover:border-[var(--border-color)]'
                }`}
                title={isCollapsed ? item.name : undefined}
              >
                <span className="shrink-0 transition-transform group-hover:scale-110">
                  {item.icon}
                </span>
                {!isCollapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Collapse Button Footer inside Sidebar */}
        <div className="p-4 border-t border-[var(--border-color)] hidden lg:flex items-center justify-between shrink-0">
          {!isCollapsed && (
            <span className="text-xs font-medium text-[var(--text-muted)] truncate">Collapse Menu</span>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer mx-auto lg:mx-0"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 sm:px-8 bg-[var(--bg-card)]/80 border-b border-[var(--border-color)] backdrop-blur-xl">
          <div className="flex items-center gap-4">
            {/* Hamburger button for mobile */}
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] lg:hidden transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Admin Dashboard
              </h1>
              <p className="text-xs text-[var(--text-muted)] font-medium hidden sm:block">
                Manage your profile, links, and system configuration.
              </p>
            </div>
          </div>

          {/* Right Header Controls (Theme switcher & Profile Avatar) */}
          <div className="flex items-center gap-3">
            {/* Theme Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                aria-label="Toggle theme settings"
                className="flex items-center gap-2 py-2 px-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all cursor-pointer shadow-sm"
              >
                <Palette className="w-4 h-4" style={{ color: 'var(--accent-color)' }} />
                <span className="text-xs font-semibold capitalize hidden sm:inline">{currentTheme}</span>
              </button>

              {themeMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Theme Mode
                  </div>
                  <div className="flex flex-col gap-1 mt-1">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setCurrentTheme(t.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                          currentTheme === t.id
                            ? 'bg-[var(--accent-color)] text-[var(--accent-text)] font-bold shadow-sm'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {t.icon ? (
                            <span className="shrink-0">{t.icon}</span>
                          ) : (
                            <span 
                              className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0" 
                              style={{ backgroundColor: t.preview }} 
                            />
                          )}
                          <span>{t.name}</span>
                        </div>
                        {currentTheme === t.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Avatar & Quick Exit */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-[var(--border-color)]">
              <div className="w-9 h-9 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center font-bold text-sm shadow-inner text-[var(--text-primary)]">
                AS
              </div>
              <Link
                href="/"
                aria-label="Exit admin to main site"
                className="p-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-rose-400 hover:border-rose-500/30 transition-all cursor-pointer"
                title="Exit Admin"
              >
                <LogOut className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </header>

        {/* Main Workspace Area */}
        <main className="flex-1 p-6 sm:p-10 max-w-7xl w-full mx-auto overflow-x-hidden">
          {children}
        </main>
      </div>

    </div>
  );
}