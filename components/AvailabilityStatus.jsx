'use client';

import React, { useState, useEffect } from 'react';

export default function AvailabilityStatus({ onStatusChange }) {
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchAvailability() {
      try {
        const response = await fetch("/api/availability?current=true");
        if (!response.ok) {
          throw new Error("Failed to load availability");
        }
        const result = await response.json();
        
        if (result.success) {
          setStatusData(result.data);
          if (onStatusChange) {
            onStatusChange(result.data.available);
          }
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
        if (onStatusChange) {
          onStatusChange(null);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchAvailability();
  }, [onStatusChange]);

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] text-xs mb-6 shadow-sm backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-[var(--text-muted)] animate-pulse" />
        <span>Checking availability...</span>
      </div>
    );
  }

  if (error || !statusData) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] text-xs mb-6 shadow-sm backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-amber-500" />
        <span>Availability unavailable</span>
      </div>
    );
  }

  const isAvailable = statusData.available;

  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-xs mb-6 shadow-sm backdrop-blur-md">
      <span className="relative flex h-2.5 w-2.5">
        {isAvailable && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isAvailable ? 'bg-emerald-500' : 'bg-rose-500'}`} />
      </span>
      <span className="font-medium text-[var(--text-secondary)]">
        {isAvailable ? "Available" : "Currently unavailable"}
      </span>
    </div>
  );
}