"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { schemesDatabase } from "@/lib/schemesData";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

function SchemesContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const { t } = useTranslation();

  const filteredSchemes = useMemo(() => {
    if (!categoryParam || categoryParam === "All") {
      return schemesDatabase;
    }
    return schemesDatabase.filter(scheme => scheme.category === categoryParam);
  }, [categoryParam]);

  const allCategories = ["All", ...Array.from(new Set(schemesDatabase.map(s => s.category)))];

  return (
    <div className="bg-surface font-body-md text-on-surface min-h-screen">
      {/* Top Navigation Bar */}
      <header className="bg-surface/70 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-white/20 shadow-sm">
        <nav className="flex justify-between items-center w-full px-margin-desktop py-stack-sm mx-auto">
          <div className="flex items-center gap-gutter">
            <Link href="/" className="font-headline-lg text-headline-lg font-bold text-primary">
              {t('app.name', 'JanSevak')}
            </Link>
            <div className="hidden md:flex gap-8">
              <Link href="/" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                {t('nav.home', 'Home')}
              </Link>
              <Link href="/schemes" className="font-headline-md text-headline-md font-semibold text-primary border-b-2 border-primary transition-colors">
                {t('nav.schemes', 'Schemes')}
              </Link>
              <Link href="/eligibility-check" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                {t('nav.eligibility', 'Eligibility')}
              </Link>
              <Link href="https://pgportal.gov.in/" target="_blank" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                {t('nav.grievances', 'Grievances')}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <Link href="/login" className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2 rounded-full font-button-text active:scale-95 duration-150 shadow-sm">
              <span className="material-symbols-outlined">account_circle</span>
              <span className="hidden sm:inline">{t('nav.login', 'User Dashboard')}</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-[1280px] mx-auto px-4 md:px-margin-desktop py-stack-lg">
        {/* Header section */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-display-lg text-primary mb-4">
            {categoryParam && categoryParam !== "All" ? `${categoryParam} Schemes` : t('schemes.page_title', 'All Government Schemes')}
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">
            {t('schemes.page_subtitle', 'Browse through our verified database of central and state government schemes. Apply directly to official portals.')}
          </p>
        </div>

        {/* Categories Filter Strip */}
        <div className="flex flex-wrap gap-3 mb-10 pb-4 border-b border-outline-variant">
          {allCategories.map(cat => (
            <Link 
              key={cat} 
              href={`/schemes${cat === "All" ? "" : `?category=${encodeURIComponent(cat)}`}`}
              className={`px-5 py-2 rounded-full font-label-md transition-all ${
                (categoryParam === cat) || (!categoryParam && cat === "All") 
                ? "bg-primary text-on-primary shadow-md" 
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.length > 0 ? (
            filteredSchemes.map(scheme => (
              <div key={scheme.id} className="glass-card rounded-2xl p-6 border-t-4 border-primary hover:-translate-y-1 transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {scheme.category}
                  </span>
                </div>
                <h3 className="font-bold text-xl mb-3">{scheme.name}</h3>
                <p className="text-primary font-semibold mb-6 flex-1">{scheme.benefit}</p>
                
                <div className="mt-auto border-t border-outline-variant pt-4">
                  <p className="text-sm font-bold mb-2">{t('schemes.documents_needed', 'Required Documents:')}</p>
                  <ul className="text-xs text-on-surface-variant mb-6 list-disc pl-4 space-y-1 h-16 overflow-hidden text-ellipsis">
                    {scheme.documents_required.map((doc, i) => (
                      <li key={i}>{doc}</li>
                    ))}
                  </ul>
                  <Link 
                    href={`/schemes/${scheme.id}`}
                    className="w-full bg-surface-container-highest text-primary border border-primary/20 px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-on-primary transition-all text-sm"
                  >
                    {t('schemes.apply_now', 'View Details & Apply')} <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center bg-surface-container-low rounded-2xl">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 opacity-50">inventory_2</span>
              <h2 className="font-headline-md mb-2">{t('schemes.none_found', 'No Schemes Found')}</h2>
              <p className="text-on-surface-variant">{t('schemes.none_message', 'We couldn\'t find any schemes in this category at the moment.')}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function SchemesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-pulse flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-5xl mb-4">hourglass_empty</span>
          <p className="font-headline-md text-primary">Loading...</p>
        </div>
      </div>
    }>
      <SchemesContent />
    </Suspense>
  );
}
