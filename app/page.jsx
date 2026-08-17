'use client';

import { useState, useEffect } from 'react';
import ProfileHeader from '@/components/ProfileHeader';
import SocialLinks from '@/components/SocialLinks';
import ContactButton from '@/components/ContactButton';
import MessageModal from '@/components/MessageModal';
import Footer from '@/components/Footer';
import ThemeSwitcherOverlay from '@/components/ThemeSwitcherOverlay';

export default function Page() {
  const [isAvailable, setIsAvailable] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Profile data state loaded dynamically from API
  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    async function fetchProfileData() {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            setProfile(json.data);
          }
        }
      } catch {
        // Fallback silently if fetch fails
      } finally {
        setLoadingProfile(false);
      }
    }
    fetchProfileData();
  }, []);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-between p-6 sm:p-12 relative overflow-hidden transition-colors duration-300 selection:bg-[var(--accent-color)]/30 selection:text-[var(--text-primary)]">
      
      {/* Floating Theme Switcher Overlay */}
      <ThemeSwitcherOverlay />

      {/* Floating Space Star Dots with explicit classes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-90">
        <div className="star-particle star-1 w-2 h-2 top-[10%] left-[8%] bg-white shadow-[0_0_8px_white]" />
        <div className="star-particle star-2 w-1.5 h-1.5 top-[20%] left-[90%] bg-white shadow-[0_0_6px_white]" />
        <div className="star-particle star-3 w-2.5 h-2.5 top-[55%] left-[15%] bg-white shadow-[0_0_10px_white]" />
        <div className="star-particle star-4 w-2 h-2 top-[80%] left-[82%] bg-white shadow-[0_0_8px_white]" />
        <div className="star-particle star-5 w-1.5 h-1.5 top-[35%] left-[45%] bg-white shadow-[0_0_6px_white]" />
        <div className="star-particle star-6 w-2.5 h-2.5 top-[12%] left-[60%] bg-white shadow-[0_0_10px_white]" />
      </div>

      {/* Background Ambience & Grids */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[120px] pointer-events-none opacity-60"
        style={{ background: 'var(--glow-color)' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,var(--glow-color),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-xl mx-auto flex flex-col gap-8 z-10 my-auto py-12">
        
        {/* Profile Section */}
        <ProfileHeader 
          onStatusChange={setIsAvailable} 
          profileData={profile} 
          loading={loadingProfile} 
        />

        {/* Contact CTA */}
        <ContactButton 
          isAvailable={isAvailable} 
          onOpenModal={() => setIsModalOpen(true)} 
          emailUrl={profile?.email ? `mailto:${profile.email}` : undefined}
          emailCta="Contact me via Email"
        />

        {/* Social & Linktree Style Links */}
        <SocialLinks profileData={profile} />

      </div>

      {/* Footer Area */}
      <div className="w-full max-w-xl mx-auto z-10">
        <Footer />
      </div>

      {/* Visitor Message Modal */}
      <MessageModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </main>
  );
}
