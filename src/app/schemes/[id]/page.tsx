"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { schemesDatabase } from "@/lib/schemesData";
import { useState, useEffect } from "react";
import ApplicationTracker from "@/components/ApplicationTracker";

export default function SchemeDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [mounted, setMounted] = useState(false);
  const [externalLinkWarning, setExternalLinkWarning] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scheme = schemesDatabase.find(s => s.id === id);

  if (!mounted) return null;

  if (!scheme) {
    return (
      <div className="min-h-screen tricolor-bg pt-top-navbar flex items-center justify-center">
        <div className="glass-card rounded-3xl p-8 max-w-md text-center">
          <span className="material-symbols-outlined text-6xl text-error mb-4">error</span>
          <h1 className="text-2xl font-bold text-on-surface mb-2">Scheme Not Found</h1>
          <p className="text-on-surface-variant mb-6">We could not find the details for this scheme.</p>
          <Link href="/dashboard" className="bg-primary text-on-primary px-6 py-2 rounded-xl font-bold inline-block hover:opacity-90 transition-opacity">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen tricolor-bg pt-top-navbar pb-12">
      <main className="max-w-[1000px] mx-auto px-4 md:px-8 mt-8 flex flex-col gap-6">
        
        {/* Back Button */}
        <div>
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-primary font-bold hover:underline mb-2">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span> Back to Results
          </Link>
        </div>

        {/* Header Section */}
        <div className="glass-card rounded-3xl p-8 border border-white/20 shadow-md">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-primary/20">
                {scheme.category}
              </span>
              <h1 className="text-3xl font-headline-lg font-bold text-on-surface mb-2">{scheme.name}</h1>
              <p className="text-on-surface-variant font-medium flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">account_balance</span> Government of India
              </p>
            </div>
            
            <div className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/30 min-w-[250px]">
              <p className="text-sm font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Benefit Details</p>
              <p className="text-lg font-bold text-primary">{scheme.benefit}</p>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Eligibility Rules */}
          <div className="glass-card rounded-3xl p-8 border border-white/20 shadow-sm">
            <h2 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">rule</span> Who Can Apply
            </h2>
            <ul className="flex flex-col gap-4">
              {scheme.rules.age && (
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">person</span>
                  <div>
                    <p className="font-bold text-on-surface text-sm">Age Requirement</p>
                    <p className="text-on-surface-variant text-sm">{scheme.rules.age.min || 0} to {scheme.rules.age.max || "No upper limit"} years</p>
                  </div>
                </li>
              )}
              {scheme.rules.income_max && (
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">payments</span>
                  <div>
                    <p className="font-bold text-on-surface text-sm">Income Limit</p>
                    <p className="text-on-surface-variant text-sm">Below ₹{scheme.rules.income_max.toLocaleString('en-IN')} per year</p>
                  </div>
                </li>
              )}
              {scheme.rules.casteCategory && (
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">group</span>
                  <div>
                    <p className="font-bold text-on-surface text-sm">Eligible Categories</p>
                    <p className="text-on-surface-variant text-sm">{scheme.rules.casteCategory.join(', ')}</p>
                  </div>
                </li>
              )}
              {scheme.rules.educationLevel && (
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">school</span>
                  <div>
                    <p className="font-bold text-on-surface text-sm">Education Level</p>
                    <p className="text-on-surface-variant text-sm">{scheme.rules.educationLevel.join(', ')}</p>
                  </div>
                </li>
              )}
              {scheme.rules.bplCard && (
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
                  <div>
                    <p className="font-bold text-on-surface text-sm">BPL Status</p>
                    <p className="text-on-surface-variant text-sm">Requires Below Poverty Line Card</p>
                  </div>
                </li>
              )}
            </ul>
          </div>

          {/* Documents & Application */}
          <div className="flex flex-col gap-6">
            <div className="glass-card rounded-3xl p-8 border border-white/20 shadow-sm flex-1">
              <h2 className="text-xl font-bold text-on-surface mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">description</span> Required Documents
              </h2>
              <ul className="flex flex-col gap-3">
                {scheme.documents_required.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <span className="w-5 h-5 bg-primary/10 text-primary rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">{idx + 1}</span>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-3xl p-8 border border-white/20 shadow-sm bg-surface">
              <h2 className="text-xl font-bold text-on-surface mb-2">Ready to Apply?</h2>
              <p className="text-on-surface-variant text-sm mb-6">Click below to visit the official portal and start your application.</p>
              <button
                onClick={() => setExternalLinkWarning(scheme.apply_link || "https://www.myscheme.gov.in/")}
                className="w-full bg-primary text-on-primary py-3.5 rounded-2xl font-bold active:scale-95 transition-all hover:opacity-95 shadow-md flex items-center justify-center gap-2"
              >
                Apply Now on Official Portal <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </button>
              <div className="mt-6">
                <ApplicationTracker schemeId={scheme.id} schemeName={scheme.name} />
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* External Link Warning Modal */}
      {externalLinkWarning && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl w-full max-w-md p-8 border border-white/20 shadow-2xl relative animate-zoomIn flex flex-col gap-4">
            <div className="mx-auto w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-4xl">warning</span>
            </div>
            <h3 className="text-2xl font-bold text-center text-on-surface">Leaving JanSevak</h3>
            <p className="text-center text-on-surface-variant text-sm leading-relaxed mb-4">
              You are now leaving JanSevak and going to the official government portal. JanSevak does not process your application or collect sensitive documents.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setExternalLinkWarning(null)}
                className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface py-3 rounded-2xl font-bold active:scale-95 transition-all text-sm"
              >
                Cancel
              </button>
              <a
                href={externalLinkWarning}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setExternalLinkWarning(null)}
                className="flex-1 bg-primary text-on-primary text-center flex items-center justify-center gap-2 py-3 rounded-2xl font-bold active:scale-95 transition-all hover:opacity-95 text-sm"
              >
                Continue <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
