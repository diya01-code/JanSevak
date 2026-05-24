"use client";

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function CSCLocator() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const findNearestCSC = () => {
    setLoading(true);
    setError('');

    if (!navigator.geolocation) {
      setError(t('csc.location_unsupported', 'Location not supported on your device'));
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Google Maps search for CSC near user
        const googleMapsUrl = `https://www.google.com/maps/search/Common+Service+Centre/@${latitude},${longitude},14z`;
        
        window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
        setLoading(false);
      },
      () => {
        // Location denied — open general CSC locator
        window.open('https://locator.csccloud.in/', '_blank', 'noopener,noreferrer');
        setLoading(false);
      }
    );
  };

  return (
    <div className="bg-blue-50/50 backdrop-blur-md border border-blue-200/50 rounded-2xl p-6 mt-6">
      <div className="flex items-start gap-4">
        <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-2xl">support_agent</span>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-blue-900 text-lg">
            {t('csc.title', 'Need help applying?')}
          </h3>
          <p className="text-blue-800/80 text-sm mt-1 mb-4 leading-relaxed">
            {t('csc.description', 'Find a Common Service Centre (CSC) near you. Trained operators will help you apply for these schemes for free or a nominal fee.')}
          </p>
          <button
            onClick={findNearestCSC}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2 active:scale-95"
          >
            {loading ? (
              <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined text-lg">my_location</span>
            )}
            {loading ? t('csc.finding', 'Finding...') : t('csc.find_btn', 'Find CSC Near Me')}
          </button>
          {error && (
            <p className="text-red-500 text-xs mt-3 font-medium bg-red-50 p-2 rounded-lg border border-red-100 inline-block">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
