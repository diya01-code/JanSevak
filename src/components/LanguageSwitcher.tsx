"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: 'en',  label: 'English',    states: 'Arunachal Pradesh, Meghalaya, Nagaland, Manipur' },
  { code: 'hi',  label: 'हिंदी',       states: 'Bihar, UP, MP, Rajasthan, Uttarakhand, HP, Haryana, Jharkhand, Chhattisgarh, Delhi' },
  { code: 'te',  label: 'తెలుగు',      states: 'Andhra Pradesh, Telangana' },
  { code: 'as',  label: 'অসমীয়া',    states: 'Assam' },
  { code: 'gu',  label: 'ગુજરાતી',    states: 'Gujarat' },
  { code: 'kn',  label: 'ಕನ್ನಡ',      states: 'Karnataka' },
  { code: 'ml',  label: 'മലയാളം',    states: 'Kerala' },
  { code: 'mr',  label: 'मराठी',      states: 'Maharashtra, Goa' },
  { code: 'or',  label: 'ଓଡ଼ିଆ',      states: 'Odisha' },
  { code: 'pa',  label: 'ਪੰਜਾਬੀ',     states: 'Punjab' },
  { code: 'ta',  label: 'தமிழ்',      states: 'Tamil Nadu' },
  { code: 'bn',  label: 'বাংলা',      states: 'West Bengal, Tripura' },
  { code: 'ne',  label: 'नेपाली',     states: 'Sikkim' },
  { code: 'kok', label: 'कोंकणी',     states: 'Goa' },
  { code: 'mni', label: 'মৈতৈলোন্',  states: 'Manipur' },
  { code: 'ks',  label: 'کٲشُر',      states: 'Jammu & Kashmir' },
  { code: 'sd',  label: 'سنڌي',       states: 'Sindhi speakers' },
  { code: 'sa',  label: 'संस्कृतम्',  states: 'Classical/Sanskrit belt' },
  { code: 'mai', label: 'मैथिली',    states: 'Bihar (Mithila region)' },
  { code: 'doi', label: 'डोगरी',     states: 'Jammu' },
  { code: 'sat', label: 'ᱥᱟᱱᱛᱟᱲᱤ', states: 'Jharkhand, Odisha, WB' },
  { code: 'lus', label: 'Mizo',       states: 'Mizoram' },
  { code: 'brx', label: 'बर\'',       states: 'Assam (Bodoland)' },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    if (typeof window !== 'undefined') {
      localStorage.setItem('jansevak_language', code);
      document.documentElement.lang = code;
    }
    setIsOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative z-50" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest transition-colors text-on-surface"
      >
        <span className="material-symbols-outlined text-primary">language</span>
        <span className="font-medium text-sm hidden sm:inline-block">{currentLang.label}</span>
        <span className="material-symbols-outlined text-sm text-on-surface-variant">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-surface rounded-2xl shadow-xl border border-outline-variant overflow-hidden py-2 max-h-[60vh] overflow-y-auto">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`w-full text-left px-4 py-3 flex items-center justify-between hover:bg-primary/10 transition-colors ${
                currentLang.code === lang.code ? 'text-primary bg-primary/5' : 'text-on-surface'
              }`}
            >
              <div>
                <p className={`font-medium ${currentLang.code === lang.code ? 'font-bold' : ''}`}>{lang.label}</p>
                <p className="text-xs text-on-surface-variant opacity-80 mt-1">{lang.states}</p>
              </div>
              {currentLang.code === lang.code && (
                <span className="material-symbols-outlined text-primary text-sm">check</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
