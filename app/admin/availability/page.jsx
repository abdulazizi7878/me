'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Clock, 
  Calendar, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  ToggleLeft, 
  ToggleRight, 
  Loader2 
} from 'lucide-react';

const dayKeys = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function AdminAvailabilityPage() {
  const [formData, setFormData] = useState({
    timezone: 'Africa/Addis_Ababa',
    mondayEnabled: true, mondayStart: '09:00', mondayEnd: '18:00',
    tuesdayEnabled: true, tuesdayStart: '09:00', tuesdayEnd: '18:00',
    wednesdayEnabled: true, wednesdayStart: '09:00', wednesdayEnd: '18:00',
    thursdayEnabled: true, thursdayStart: '09:00', thursdayEnd: '18:00',
    fridayEnabled: true, fridayStart: '09:00', fridayEnd: '18:00',
    saturdayEnabled: false, saturdayStart: null, saturdayEnd: null,
    sundayEnabled: false, sundayStart: null, sundayEnd: null,
  });

  const [savedData, setSavedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  const loadAvailability = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/availability');
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to load availability.');
      }
      setFormData(json.data);
      setSavedData(JSON.parse(JSON.stringify(json.data)));
    } catch (err) {
      setError('Something went wrong while loading your schedule.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  const validateSchedule = () => {
    const errors = {};
    dayKeys.forEach((key) => {
      const isEnabled = formData[`${key}Enabled`];
      const start = formData[`${key}Start`];
      const end = formData[`${key}End`];

      if (isEnabled) {
        if (!start || !end) {
          errors[key] = 'Both start and end times are required.';
        } else if (start >= end) {
          errors[key] = 'End time must be later than start time.';
        }
      }
    });
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const saveAvailability = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setError(null);

    if (!validateSchedule()) {
      return;
    }

    setSaving(true);
    try {
      const payload = { ...formData };
      dayKeys.forEach((key) => {
        if (!payload[`${key}Enabled`]) {
          payload[`${key}Start`] = null;
          payload[`${key}End`] = null;
        }
      });

      const res = await fetch('/api/availability', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to update availability.');
      }

      setFormData(json.data);
      setSavedData(JSON.parse(JSON.stringify(json.data)));
      setSuccessMessage('Availability updated successfully.');

      setTimeout(() => {
        setSuccessMessage('');
      }, 4000);
    } catch (err) {
      setError(err.message || 'Failed to update availability.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (savedData) {
      setFormData(JSON.parse(JSON.stringify(savedData)));
    }
    setValidationErrors({});
    setSuccessMessage('');
    setError(null);
  };

  const handleDayToggle = (key) => {
    const enabledKey = `${key}Enabled`;
    const startKey = `${key}Start`;
    const endKey = `${key}End`;

    const nextEnabled = !formData[enabledKey];
    setFormData((prev) => ({
      ...prev,
      [enabledKey]: nextEnabled,
      [startKey]: nextEnabled ? (prev[startKey] || '09:00') : null,
      [endKey]: nextEnabled ? (prev[endKey] || '18:00') : null,
    }));

    if (validationErrors[key]) {
      const newErrors = { ...validationErrors };
      delete newErrors[key];
      setValidationErrors(newErrors);
    }
  };

  const handleTimeChange = (key, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [`${key}${field}`]: value,
    }));

    if (validationErrors[key]) {
      const newErrors = { ...validationErrors };
      delete newErrors[key];
      setValidationErrors(newErrors);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Availability</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Control when visitors can reach you through your profile.
          </p>
        </div>
      </div>

      {/* Success Banner */}
      {successMessage && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span className="font-medium">{successMessage}</span>
        </div>
      )}

      {/* Global Error Alert */}
      {error && !loading && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      {/* Error State for Loading */}
      {error && loading ? (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-3xl bg-[var(--bg-card)] border border-rose-500/20 gap-3 shadow-lg">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[var(--text-primary)]">Unable to load availability</h3>
          <p className="text-xs text-[var(--text-muted)] max-w-sm">{error}</p>
          <button
            onClick={loadAvailability}
            className="mt-2 px-4 py-2 rounded-xl bg-[var(--accent-color)] text-[var(--accent-text)] text-xs font-bold cursor-pointer transition-transform hover:scale-105"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {/* Live Status Card & Preview Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Live Status Card */}
            <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl flex flex-col justify-between gap-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Configuration Status</span>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-color)] animate-pulse" />
                  <span>Active Schedule</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Weekly Timetable Configured
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                  Active rules are applied according to your selected timezone below.
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Timezone: {formData.timezone}</span>
                <span>Status: Ready</span>
              </div>
            </div>

            {/* Public Profile Preview Card */}
            <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl flex flex-col justify-between gap-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Public Profile Preview</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-muted)]">
                  Widget View
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-color)] animate-pulse" />
                  <span className="font-bold text-xs text-[var(--text-primary)]">
                    Schedule Active
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] font-medium pl-4">
                  Visitors check official profile availability via backend rules.
                </p>
              </div>

              <p className="text-[11px] text-[var(--text-muted)] italic">
                * Real-time status for visitors is handled automatically on your profile page.
              </p>
            </div>

          </div>

          {/* Loading Skeleton */}
          {loading ? (
            <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] space-y-4 animate-pulse">
              <div className="w-40 h-5 bg-[var(--border-color)] rounded-md opacity-50" />
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div key={n} className="h-14 bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)] opacity-40" />
              ))}
            </div>
          ) : (
            <form onSubmit={saveAvailability} className="space-y-6">
              
              {/* Timezone Configuration Section */}
              <div className="p-6 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">Timezone Settings</h3>
                    <p className="text-xs text-[var(--text-muted)]">Ensure your times align correctly with your local region.</p>
                  </div>
                </div>

                <div className="max-w-md">
                  <select
                    value={formData.timezone}
                    disabled={saving}
                    onChange={(e) => setFormData((prev) => ({ ...prev, timezone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm font-medium focus:outline-none focus:border-[var(--accent-color)] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <option value="Africa/Addis_Ababa">Africa/Addis_Ababa (EAT)</option>
                    <option value="UTC">UTC (Coordinated Universal Time)</option>
                    <option value="America/New_York">America/New_York (EST/EDT)</option>
                    <option value="Europe/London">Europe/London (GMT/BST)</option>
                    <option value="Asia/Dubai">Asia/Dubai (GST)</option>
                    <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                  </select>
                </div>
              </div>

              {/* Weekly Schedule Editor Section */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-xl shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)]">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[var(--text-primary)]">Weekly Schedule</h3>
                      <p className="text-xs text-[var(--text-muted)]">Set active hours for each day of the week.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {dayKeys.map((key) => {
                    const isEnabled = formData[`${key}Enabled`];
                    const startTime = formData[`${key}Start`] || '';
                    const endTime = formData[`${key}End`] || '';
                    const hasError = validationErrors[key];
                    const dayLabel = key.charAt(0).toUpperCase() + key.slice(1);

                    return (
                      <div 
                        key={key}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          isEnabled 
                            ? 'bg-[var(--bg-primary)] border-[var(--border-color)]' 
                            : 'bg-[var(--bg-primary)]/40 border-[var(--border-color)]/50 opacity-60'
                        }`}
                      >
                        {/* Day Name & Toggle */}
                        <div className="flex items-center justify-between sm:w-48">
                          <span className="font-bold text-sm text-[var(--text-primary)]">{dayLabel}</span>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => handleDayToggle(key)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer border ${
                              isEnabled
                                ? 'bg-[var(--accent-color)] text-[var(--accent-text)] border-[var(--accent-color)] shadow-sm'
                                : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-color)]'
                            } disabled:opacity-50`}
                          >
                            {isEnabled ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                            <span>{isEnabled ? 'ON' : 'OFF'}</span>
                          </button>
                        </div>

                        {/* Time Inputs */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 justify-end">
                          {isEnabled ? (
                            <div className="flex items-center gap-2.5">
                              <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Start</span>
                                <input
                                  type="time"
                                  disabled={saving}
                                  value={startTime}
                                  onChange={(e) => handleTimeChange(key, 'Start', e.target.value)}
                                  className="px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs font-medium focus:outline-none focus:border-[var(--accent-color)] transition-colors cursor-pointer disabled:opacity-50"
                                />
                              </div>

                              <span className="text-[var(--text-muted)] mt-5">→</span>

                              <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">End</span>
                                <input
                                  type="time"
                                  disabled={saving}
                                  value={endTime}
                                  onChange={(e) => handleTimeChange(key, 'End', e.target.value)}
                                  className="px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs font-medium focus:outline-none focus:border-[var(--accent-color)] transition-colors cursor-pointer disabled:opacity-50"
                                />
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-[var(--text-muted)] font-medium italic sm:mr-10">
                              Unavailable all day
                            </span>
                          )}

                          {hasError && (
                            <div className="flex items-center gap-1.5 text-rose-400 text-xs font-medium sm:ml-4">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{hasError}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Actions Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-[var(--border-color)]">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={saving}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Cancel / Reset</span>
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    style={{
                      backgroundColor: 'var(--accent-color)',
                      color: 'var(--accent-text)',
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs shadow-lg transition-all hover:opacity-90 cursor-pointer disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>Saving changes...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 shrink-0" />
                        <span>Save changes</span>
                      </>
                    )}
                  </button>
                </div>

              </div>

            </form>
          )}
        </>
      )}

    </div>
  );
}