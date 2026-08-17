'use client';

import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';

export default function ContactButton({ isAvailable, onOpenModal, emailUrl, emailCta }) {
  const finalEmailUrl = emailUrl && emailUrl.trim() !== '' ? emailUrl : 'mailto:contact@example.com';
  const finalCta = emailCta && emailCta.trim() !== '' ? emailCta : 'Contact me via Email';

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Primary Email CTA */}
      <a
        href={finalEmailUrl}
        className="group relative flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl font-bold text-base shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none"
        style={{
          backgroundColor: 'var(--accent-color)',
          color: 'var(--accent-text)',
        }}
      >
        <Mail className="w-5 h-5 transition-transform group-hover:scale-110 shrink-0" />
        <span>{finalCta}</span>
      </a>

      {/* Leave a message card box */}
      <div className="w-full flex items-center justify-between p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-md shadow-sm transition-all hover:border-[var(--border-hover)]">
        <div className="text-left">
          <h4 className="font-bold text-[var(--text-primary)] text-sm">Want to leave a note?</h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5 font-medium">
            {isAvailable === false ? "Currently unavailable, drop a message." : "Send a direct message anytime."}
          </p>
        </div>
        <button
          onClick={onOpenModal}
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
          }}
          className="flex items-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs border border-[var(--border-color)] hover:border-[var(--accent-color)] transition-all cursor-pointer shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-color)' }} />
          <span>Leave a message</span>
        </button>
      </div>
    </div>
  );
}
