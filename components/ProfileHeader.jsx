'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, User } from 'lucide-react';
import AvailabilityStatus from './AvailabilityStatus';

export default function ProfileHeader({ onStatusChange, profileData, loading }) {
  const [imgError, setImgError] = useState(false);

  if (loading) {
    return (
      <div className="flex flex-col items-center text-center animate-pulse">
        <div className="h-7 w-36 rounded-full bg-[var(--border-color)] mb-4" />
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[var(--border-color)] mb-6" />
        <div className="h-8 w-48 rounded-lg bg-[var(--border-color)] mb-2" />
        <div className="h-4 w-32 rounded-lg bg-[var(--border-color)] mb-3" />
        <div className="h-16 w-full max-w-lg rounded-xl bg-[var(--border-color)]" />
      </div>
    );
  }

  const name = profileData?.name || 'Abdulaziz';
  const bio = profileData?.bio || 'Full-stack developer, cyber enthusiast, and lifelong learner, sharing coding resources, projects, and insights.';
  const profileImage = profileData?.profileImage;

  // Check if it's an external URL or absolute path vs relative path
  const isValidImage = profileImage && profileImage.trim() !== '' && !imgError;

  return (
    <div className="flex flex-col items-center text-center">
      <AvailabilityStatus onStatusChange={onStatusChange} />

      {/* Profile Image Container */}
      <div className="relative mb-6 group mt-4">
        <div 
          className="absolute -inset-1.5 rounded-full blur-md opacity-40 group-hover:opacity-75 transition duration-500"
          style={{ background: 'var(--accent-color)' }}
        />
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl transition-transform duration-300 group-hover:scale-[1.03] flex items-center justify-center">
          {isValidImage ? (
            profileImage.startsWith('http') || profileImage.startsWith('blob:') || profileImage.startsWith('data:') ? (
              // Use standard HTML <img> for external or dynamic data URLs to avoid Next.js domain restrictions
              <img
                src={profileImage}
                alt={name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              // Use Next.js Image for local/static assets
              <Image
                src={profileImage}
                alt={name}
                fill
                sizes="(max-width: 768px) 112px, 128px"
                priority
                className="object-cover"
                onError={() => setImgError(true)}
              />
            )
          ) : (
            <User className="w-12 h-12 text-[var(--text-muted)]" />
          )}
        </div>
      </div>

      {/* Name & Badge */}
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-2 flex items-center justify-center gap-2.5">
        {name}
        <ShieldCheck className="w-6 h-6 shrink-0" style={{ color: 'var(--accent-color)' }} />
      </h1>

      {/* Tagline */}
      <p className="text-xs sm:text-sm font-semibold mb-3 tracking-wider uppercase" style={{ color: 'var(--accent-color)' }}>
        Full-Stack Developer & Cyber Enthusiast
      </p>

      {/* Bio */}
      <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-lg leading-relaxed px-4 font-normal">
        {bio}
      </p>
    </div>
  );
}