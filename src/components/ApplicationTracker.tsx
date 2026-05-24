"use client";

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const STATUS_OPTIONS = [
  { value: 'Saved',            label: '🔖 Saved',             color: 'gray' },
  { value: 'Applied',          label: '📤 Applied',           color: 'blue' },
  { value: 'Documents Pending',label: '📋 Documents Pending', color: 'yellow' },
  { value: 'Under Review',     label: '⏳ Under Review',      color: 'orange' },
  { value: 'Approved',         label: '✅ Approved',          color: 'green' },
  { value: 'Rejected',         label: '❌ Rejected',          color: 'red' },
];

export default function ApplicationTracker({ schemeId, schemeName }: { schemeId: string; schemeName: string }) {
  const { t } = useTranslation();
  const [status, setStatus] = useState('Saved');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load existing status from localStorage
    try {
      const tracker = JSON.parse(localStorage.getItem('jansevak_tracker') || '{}');
      if (tracker[schemeId]) {
        setStatus(tracker[schemeId].status);
      }
    } catch {
      // Ignored
    }
  }, [schemeId]);

  const handleStatusChange = async (newStatus: string) => {
    setStatus(newStatus);
    
    try {
      const tracker = JSON.parse(localStorage.getItem('jansevak_tracker') || '{}');
      tracker[schemeId] = {
        schemeName,
        status: newStatus,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('jansevak_tracker', JSON.stringify(tracker));
      
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      console.error("Failed to save tracker state", e);
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-outline-variant/30">
      <p className="text-xs font-bold text-on-surface-variant mb-3 flex items-center gap-1.5 uppercase tracking-wider">
        <span className="material-symbols-outlined text-[14px]">track_changes</span>
        {t('tracker.title', 'Track Application Status')}
      </p>
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map(option => (
          <button
            key={option.value}
            onClick={() => handleStatusChange(option.value)}
            className={`text-xs px-3 py-1.5 rounded-xl border transition-all font-medium active:scale-95
              ${status === option.value
                ? 'bg-primary text-on-primary border-primary shadow-sm'
                : 'bg-surface text-on-surface-variant border-outline-variant/50 hover:border-primary/50 hover:bg-surface-variant'
              }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      {saved && (
        <p className="text-xs text-green-600 mt-2 font-bold flex items-center gap-1 animate-fadeIn">
          <span className="material-symbols-outlined text-[14px]">check_circle</span> Status saved successfully
        </p>
      )}
    </div>
  );
}
