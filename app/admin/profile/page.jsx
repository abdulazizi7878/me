'use client';

import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Globe, 
  Code2, 
  Send, 
  Image as ImageIcon, 
  Save, 
  RotateCcw, 
  Loader2, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink,
  Info
} from 'lucide-react';

export default function AdminProfilePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null); // { type: 'success' | 'error', message: string }

  // Original profile state for cancel/reset functionality
  const [originalProfile, setOriginalProfile] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    profileImage: '',
    email: '',
    githubUrl: '',
    telegramUrl: '',
    websiteUrl: '',
    telegramCta: 'Contact me on Telegram'
  });

  // Validation errors state
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/profile');
      if (!response.ok) {
        throw new Error('Failed to load profile');
      }
      const json = await response.json();
      if (json.success && json.data) {
        const profile = {
          name: json.data.name || '',
          bio: json.data.bio || '',
          profileImage: json.data.profileImage || '',
          email: json.data.email || '',
          githubUrl: json.data.githubUrl || '',
          telegramUrl: json.data.telegramUrl || '',
          websiteUrl: json.data.websiteUrl || '',
          telegramCta: json.data.telegramCta || 'Contact me on Telegram'
        };
        setFormData(profile);
        setOriginalProfile(profile);
      } else {
        throw new Error('Invalid profile data format');
      }
    } catch (err) {
      setError('Unable to load profile');
    } finally {
      setLoading(false);
    }
  }

  // Validate form fields
  function validateForm() {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required.';
    } else if (formData.name.length > 100) {
      errors.name = 'Name must be 100 characters or less.';
    }

    if (formData.bio.length > 1000) {
      errors.bio = 'Bio must be 1000 characters or less.';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = 'Please enter a valid email address.';
      }
    }

    const urlFields = ['githubUrl', 'telegramUrl', 'websiteUrl', 'profileImage'];
    urlFields.forEach((field) => {
      const val = formData[field];
      if (val && val.trim()) {
        try {
          if (!val.startsWith('/')) {
            new URL(val);
          }
        } catch {
          errors[field] = 'Please enter a valid URL or relative path.';
        }
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: null }));
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    setNotification(null);

    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const json = await response.json().catch(() => ({}));

      if (!response.ok || (json.success === false)) {
        throw new Error(json.message || 'Failed to update profile.');
      }

      setOriginalProfile({ ...formData });
      setNotification({ type: 'success', message: 'Profile updated successfully!' });
    } catch (err) {
      setNotification({ type: 'error', message: err.message || 'Failed to save changes.' });
    } finally {
      setSaving(false);
      setTimeout(() => setNotification(null), 4000);
    }
  }

  function handleCancel() {
    if (originalProfile) {
      setFormData({ ...originalProfile });
      setValidationErrors({});
      setNotification({ type: 'success', message: 'Changes discarded.' });
      setTimeout(() => setNotification(null), 3000);
    }
  }

  if (loading) {
    return (
      <div className="space-y-8 max-w-7xl mx-auto pb-12">
        <div className="space-y-2">
          <div className="h-7 w-48 bg-[var(--border-color)] animate-pulse rounded-lg" />
          <div className="h-4 w-96 bg-[var(--border-color)] animate-pulse rounded-lg" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="h-96 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] animate-pulse p-6" />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div className="h-[500px] rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] animate-pulse p-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Unable to load profile</h2>
          <p className="text-xs text-[var(--text-muted)]">There was an error fetching your profile details.</p>
        </div>
        <button
          onClick={fetchProfile}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-color)] text-[var(--accent-text)] text-xs font-bold shadow-md hover:opacity-90 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Try again</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Profile
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-medium mt-1">
            Manage the information displayed on your public profile.
          </p>
        </div>

        {/* Floating Notification */}
        {notification && (
          <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border text-xs font-bold shadow-lg animate-in fade-in slide-in-from-top-2 duration-200 ${
            notification.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}>
            {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
            <span>{notification.message}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Live Preview Card */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Live Preview</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border-color)] text-[10px] font-bold text-[var(--accent-color)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)] animate-pulse" />
                <span>Real-time</span>
              </span>
            </div>

            {/* Profile Header Details */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative w-24 h-24 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] overflow-hidden shadow-inner flex items-center justify-center shrink-0">
                {formData.profileImage ? (
                  <img 
                    src={formData.profileImage} 
                    alt={formData.name || 'Profile'} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <User className="w-10 h-10 text-[var(--text-muted)]" />
                )}
              </div>

              <div className="space-y-1 w-full">
                <h2 className="text-lg font-bold text-[var(--text-primary)] truncate">
                  {formData.name || 'Your Name'}
                </h2>
                <p className="text-xs text-[var(--text-muted)] font-medium line-clamp-3 leading-relaxed">
                  {formData.bio || 'Your bio will appear here as you type...'}
                </p>
              </div>
            </div>

            {/* Telegram CTA Button Preview */}
            <div className="pt-2">
              <div className="w-full py-3 px-4 rounded-xl bg-[var(--accent-color)] text-[var(--accent-text)] font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-[var(--glow-color)] text-center truncate">
                <Send className="w-4 h-4 shrink-0" />
                <span className="truncate">{formData.telegramCta || 'Contact me on Telegram'}</span>
              </div>
            </div>

            {/* Contact & Social Links Preview Icons */}
            <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-center gap-3">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${formData.email ? 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]' : 'bg-[var(--bg-primary)]/50 border-[var(--border-color)]/50 text-[var(--text-muted)] opacity-40'}`} title={formData.email || 'Email not set'}>
                <Mail className="w-4 h-4" />
              </div>
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${formData.githubUrl ? 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]' : 'bg-[var(--bg-primary)]/50 border-[var(--border-color)]/50 text-[var(--text-muted)] opacity-40'}`} title={formData.githubUrl || 'GitHub not set'}>
                <Code2 className="w-4 h-4" />
              </div>
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${formData.telegramUrl ? 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]' : 'bg-[var(--bg-primary)]/50 border-[var(--border-color)]/50 text-[var(--text-muted)] opacity-40'}`} title={formData.telegramUrl || 'Telegram not set'}>
                <Send className="w-4 h-4" />
              </div>
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${formData.websiteUrl ? 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-primary)]' : 'bg-[var(--bg-primary)]/50 border-[var(--border-color)]/50 text-[var(--text-muted)] opacity-40'}`} title={formData.websiteUrl || 'Website not set'}>
                <Globe className="w-4 h-4" />
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Edit Profile Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Profile Section */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-6">
            <div className="border-b border-[var(--border-color)] pb-4">
              <h3 className="text-base font-bold text-[var(--text-primary)]">Profile Details</h3>
              <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">Core identity information for your profile.</p>
            </div>

            <div className="space-y-5">
              
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                    validationErrors.name ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                  }`}
                />
                {validationErrors.name && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.name}</p>
                )}
              </div>

              {/* Bio Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="bio" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Bio
                  </label>
                  <span className={`text-[10px] font-bold ${formData.bio.length > 1000 ? 'text-rose-500' : 'text-[var(--text-muted)]'}`}>
                    {formData.bio.length} / 1000
                  </span>
                </div>
                <textarea
                  id="bio"
                  name="bio"
                  rows={4}
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell visitors about yourself, your skills, and interests..."
                  className={`w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all resize-y ${
                    validationErrors.bio ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                  }`}
                />
                {validationErrors.bio && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.bio}</p>
                )}
              </div>

              {/* Profile Image Field */}
              <div className="space-y-2">
                <label htmlFor="profileImage" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Profile Image URL
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[var(--text-muted)]">
                    <ImageIcon className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="profileImage"
                    name="profileImage"
                    value={formData.profileImage}
                    onChange={handleChange}
                    placeholder="https://example.com/avatar.jpg or /assets/avatar.png"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                      validationErrors.profileImage ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                    }`}
                  />
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-medium flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>Enter a direct image URL or asset path. Future version will support direct file uploads.</span>
                </p>
                {validationErrors.profileImage && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.profileImage}</p>
                )}
              </div>

            </div>
          </div>

          {/* Contact & Social Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-6">
            <div className="border-b border-[var(--border-color)] pb-4">
              <h3 className="text-base font-bold text-[var(--text-primary)]">Contact & Social</h3>
              <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">Links and email displayed on your public profile.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Email
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[var(--text-muted)]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="contact@example.com"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                      validationErrors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                    }`}
                  />
                </div>
                {validationErrors.email && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.email}</p>
                )}
              </div>

              {/* GitHub URL */}
              <div className="space-y-2">
                <label htmlFor="githubUrl" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  GitHub URL
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[var(--text-muted)]">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="githubUrl"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    placeholder="https://github.com/username"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                      validationErrors.githubUrl ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                    }`}
                  />
                </div>
                {validationErrors.githubUrl && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.githubUrl}</p>
                )}
              </div>

              {/* Telegram URL */}
              <div className="space-y-2">
                <label htmlFor="telegramUrl" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Telegram URL
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[var(--text-muted)]">
                    <Send className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="telegramUrl"
                    name="telegramUrl"
                    value={formData.telegramUrl}
                    onChange={handleChange}
                    placeholder="https://t.me/username"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                      validationErrors.telegramUrl ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                    }`}
                  />
                </div>
                {validationErrors.telegramUrl && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.telegramUrl}</p>
                )}
              </div>

              {/* Website URL */}
              <div className="space-y-2">
                <label htmlFor="websiteUrl" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Website URL
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[var(--text-muted)]">
                    <Globe className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="websiteUrl"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-primary)] border text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none transition-all ${
                      validationErrors.websiteUrl ? 'border-rose-500 ring-1 ring-rose-500' : 'border-[var(--border-color)] focus:border-[var(--accent-color)]'
                    }`}
                  />
                </div>
                {validationErrors.websiteUrl && (
                  <p className="text-xs text-rose-500 font-medium">{validationErrors.websiteUrl}</p>
                )}
              </div>

            </div>
          </div>

          {/* Primary Call To Action Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-6">
            <div className="border-b border-[var(--border-color)] pb-4">
              <h3 className="text-base font-bold text-[var(--text-primary)]">Primary Call To Action</h3>
              <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5">Customize the main Telegram button label on your profile.</p>
            </div>

            <div className="space-y-2">
              <label htmlFor="telegramCta" className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Telegram CTA Text
              </label>
              <input
                type="text"
                id="telegramCta"
                name="telegramCta"
                value={formData.telegramCta}
                onChange={handleChange}
                placeholder="Contact me on Telegram"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-color)] transition-all"
              />
            </div>
          </div>

          {/* Action Buttons Bar */}
          <div className="flex items-center justify-end gap-4 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-[var(--accent-color)] text-[var(--accent-text)] text-xs font-bold shadow-lg shadow-[var(--glow-color)] hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  <span>Saving changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 shrink-0" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>

        </div>

      </form>

    </div>
  );
}