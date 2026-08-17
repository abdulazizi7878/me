'use client';

import React from 'react';
import { Globe, Code2, Send, ExternalLink } from 'lucide-react';

export default function SocialLinks({ profileData }) {
  // Build items dynamically based on profileData API response
  const socialItems = [];

  if (profileData?.githubUrl) {
    socialItems.push({
      name: 'GitHub',
      href: profileData.githubUrl,
      icon: <Code2 className="w-5 h-5" />,
      username: profileData.githubUrl.replace(/^https?:\/\/(www\.)?github\.com\//, '').replace(/\/$/, '') || 'GitHub'
    });
  }

  if (profileData?.telegramUrl) {
    socialItems.push({
      name: 'Telegram',
      href: profileData.telegramUrl,
      icon: <Send className="w-5 h-5" />,
      username: profileData.telegramUrl.replace(/^https?:\/\/(www\.)?t\.me\//, '').replace(/\/$/, '') || 'Telegram'
    });
  }

  if (profileData?.websiteUrl) {
    socialItems.push({
      name: 'Website',
      href: profileData.websiteUrl,
      icon: <Globe className="w-5 h-5" />,
      username: profileData.websiteUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') || 'Portfolio'
    });
  }

  // If no links are provided by API, do not render the section
  if (socialItems.length === 0) {
    return null;
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
        Connect & Socials
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {socialItems.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-md shadow-sm transition-all duration-300 hover:border-[var(--accent-color)] hover:-translate-y-0.5 group cursor-pointer"
          >
            <div className="flex items-center gap-3 truncate">
              <div 
                className="p-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] transition-colors group-hover:text-[var(--accent-color)] shrink-0"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.icon}
              </div>
              <div className="text-left truncate">
                <div className="font-bold text-sm text-[var(--text-primary)]">{item.name}</div>
                <div className="text-xs text-[var(--text-muted)] font-medium truncate">{item.username}</div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
          </a>
        ))}
      </div>
    </div>
  );
}