import React from 'react';
import { 
  Mail, 
  Github, 
  Send, 
  Globe, 
  ArrowUpRight 
} from 'lucide-react';

// ==========================================
// CONFIGURATION OBJECT
// ==========================================
const profile = {
  name: "Abdulaziz",
  bio: "Full-stack developer, cyber enthusiast, and lifelong learner, sharing coding resources, projects, and insights.",
  image: "/profile.jpg",
  email: "your-email@example.com",
  github: "https://github.com/YOUR_USERNAME",
  telegram: "https://t.me/YOUR_USERNAME",
  website: "https://www.abuhanifainstallation.com",
};

const socialLinks = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: <Mail className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />,
  },
  {
    label: "GitHub",
    href: profile.github,
    icon: <Github className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />,
    external: true,
  },
  {
    label: "Telegram",
    href: profile.telegram,
    icon: <Send className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />,
    external: true,
  },
  {
    label: "Website",
    href: profile.website,
    icon: <Globe className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors" />,
    external: true,
  },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

function ProfileHeader() {
  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      {/* Profile Image Container with subtle glow and border */}
      <div className="relative mb-6 group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-500" />
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-zinc-800 bg-zinc-900 shadow-xl transition-transform duration-300 group-hover:scale-[1.02]">
          <img
            src={profile.image}
            alt={profile.name}
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Name */}
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-3">
        {profile.name}
      </h1>

      {/* Bio */}
      <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed px-4">
        {profile.bio}
      </p>
    </div>
  );
}

function SocialLinkCard({ link }) {
  return (
    <a
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group relative flex items-center justify-between w-full p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm text-zinc-200 shadow-sm transition-all duration-300 hover:bg-zinc-800/60 hover:border-zinc-700 hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
    >
      <div className="flex items-center gap-3.5">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-800/50 border border-zinc-700/50 group-hover:border-emerald-500/30 transition-colors">
          {link.icon}
        </div>
        <span className="font-medium text-sm sm:text-base tracking-wide text-zinc-200 group-hover:text-zinc-50 transition-colors">
          {link.label}
        </span>
      </div>
      <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
    </a>
  );
}

function TelegramCTAButton() {
  return (
    <a
      href={profile.telegram}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-emerald-500 text-zinc-950 font-semibold text-sm sm:text-base shadow-lg shadow-emerald-500/10 transition-all duration-300 hover:bg-emerald-400 hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
    >
      <Send className="w-5 h-5 fill-zinc-950 text-emerald-500 transition-transform group-hover:scale-110" />
      <span>Contact me on Telegram</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center gap-1.5 text-xs text-zinc-500 pt-6">
      <p>© 2026 {profile.name}. All rights reserved.</p>
      <p className="flex items-center gap-1">
        Built with <span className="text-zinc-400 font-medium">Next.js</span> & <span className="text-zinc-400 font-medium">Tailwind CSS</span>
      </p>
    </footer>
  );
}

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================
export default function Page() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-between p-6 sm:p-12 relative overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* Background subtle elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-emerald-950/20 via-zinc-900/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a10_1px,transparent_1px),linear-gradient(to_bottom,#27272a10_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Content Container */}
      <div className="w-full max-w-[640px] mx-auto flex flex-col gap-8 z-10 my-auto py-8">
        
        {/* Profile Header */}
        <ProfileHeader />

        {/* Contact Links List */}
        <div className="flex flex-col gap-3.5 w-full">
          {socialLinks.map((link) => (
            <SocialLinkCard key={link.label} link={link} />
          ))}
        </div>

        {/* Prominent Telegram CTA */}
        <div className="pt-2">
          <TelegramCTAButton />
        </div>

      </div>

      {/* Footer Area */}
      <div className="w-full max-w-[640px] mx-auto z-10">
        <Footer />
      </div>

    </main>
  );
}