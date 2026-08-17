'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  MessageSquare, 
  ToggleLeft, 
  User, 
  Link2, 
  Settings, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  Send,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    messagesCount: 0,
    linksCount: 0,
    availabilityActive: true,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [msgRes, linkRes, availRes] = await Promise.all([
          fetch('/api/messages').catch(() => ({ ok: false })),
          fetch('/api/links').catch(() => ({ ok: false })),
          fetch('/api/availability?current=true').catch(() => ({ ok: false }))
        ]);

        let msgCount = 0;
        if (msgRes.ok) {
          const json = await msgRes.json();
          if (json.success && Array.isArray(json.data)) {
            msgCount = json.data.length;
          }
        }

        let linkCount = 0;
        if (linkRes.ok) {
          const json = await linkRes.json();
          if (json.success && Array.isArray(json.data)) {
            linkCount = json.data.length;
          }
        }

        let availActive = true;
        if (availRes.ok) {
          const json = await availRes.json();
          if (json.success && json.data) {
            availActive = !!json.data.available;
          }
        }

        setStats({
          messagesCount: msgCount,
          linksCount: linkCount,
          availabilityActive: availActive,
        });
      } catch (err) {
        setError('Failed to load dashboard metrics.');
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-color)] animate-pulse" />
            <span>System Operational</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Welcome back, Abdulaziz! 👋
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-medium max-w-xl">
            Here is what is happening with your profile today. Manage messages, update schedule availability, and tweak your links seamlessly.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] text-xs font-bold transition-all shadow-sm"
          >
            <span>View Live Profile</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Messages Metric Card */}
        <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Messages Received</span>
            <div className="w-10 h-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)]">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-[var(--text-primary)]">
              {loading ? <Loader2 className="w-6 h-6 animate-spin text-[var(--text-muted)]" /> : stats.messagesCount}
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-medium">Total inquiries stored securely.</p>
          </div>
          <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between">
            <Link href="/admin/messages" className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1">
              <span>View messages</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Links Metric Card */}
        <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Active Links</span>
            <div className="w-10 h-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)]">
              <Link2 className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-[var(--text-primary)]">
              {loading ? <Loader2 className="w-6 h-6 animate-spin text-[var(--text-muted)]" /> : stats.linksCount}
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-medium">Custom profile shortcuts published.</p>
          </div>
          <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between">
            <Link href="/admin/links" className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1">
              <span>Manage links</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Availability Metric Card */}
        <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Current Status</span>
            <div className="w-10 h-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)]">
              <ToggleLeft className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${stats.availabilityActive ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {loading ? 'Checking...' : (stats.availabilityActive ? 'Available' : 'Unavailable')}
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)] font-medium">Live schedule rule enforcement.</p>
          </div>
          <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between">
            <Link href="/admin/availability" className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1">
              <span>Configure schedule</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* Quick Navigation Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">Quick Actions</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          
          <Link 
            href="/admin/profile"
            className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] transition-all group flex flex-col gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)] group-hover:scale-110 transition-transform">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[var(--text-primary)]">Edit Profile</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Update bio, avatar, and personal details.</p>
            </div>
          </Link>

          <Link 
            href="/admin/availability"
            className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] transition-all group flex flex-col gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)] group-hover:scale-110 transition-transform">
              <ToggleLeft className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[var(--text-primary)]">Availability Settings</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Adjust weekly schedule and working hours.</p>
            </div>
          </Link>

          <Link 
            href="/admin/settings"
            className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-color)] transition-all group flex flex-col gap-3 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)] group-hover:scale-110 transition-transform">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[var(--text-primary)]">System Settings</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Configure system-wide parameters and options.</p>
            </div>
          </Link>

        </div>
      </div>

    </div>
  );
}