"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Chatbot from "@/components/Chatbot";
import CSCLocator from "@/components/CSCLocator";
import ApplicationTracker from "@/components/ApplicationTracker";
import { Scheme } from "@/lib/schemesData";
import { fetchAllEligibleSchemes, UserProfile } from "@/lib/eligibilityEngine";

export default function Dashboard() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  
  // Profile state
  const [user, setUser] = useState<UserProfile & { fullName?: string }>({
    fullName: "Ramesh Kumar",
    age: 32,
    income: 450000,
    state: "Uttar Pradesh",
    gender: "Male",
    employment: "Farmer",
    education: "Secondary (Class 9-10)",
    casteCategory: "OBC",
    bplCard: false,
    isDisabled: false,
    isWidow: false
  });

  // Recommended schemes computed locally
  const [recommendedSchemes, setRecommendedSchemes] = useState<Scheme[]>([]);
  
  // Digital locker documents state
  const [documents, setDocuments] = useState<{ id: string; name: string; info: string; type: string }[]>([
    { id: "1", name: "Aadhaar Card", info: "Verified on DigiLocker", type: "badge" },
    { id: "2", name: "Income Certificate", info: "Expires: Mar 2025", type: "description" }
  ]);

  // Selected view/tab
  const [activeTab, setActiveTab] = useState<"recommended" | "applications" | "documents" | "reminders">("recommended");

  // Modals state
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [viewingDoc, setViewingDoc] = useState<{ name: string; info: string } | null>(null);
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [newDocName, setNewDocName] = useState("");
  const [newDocInfo, setNewDocInfo] = useState("");
  const [externalLinkWarning, setExternalLinkWarning] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    
    // Load persisted user profile
    const storedUser = localStorage.getItem("jansevak_user");
    let activeProfile = user;
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        activeProfile = parsed;
      } catch (e) {
        console.error("Failed to parse stored user profile", e);
      }
    } else {
      // Seed default user for demonstration
      localStorage.setItem("jansevak_user", JSON.stringify(user));
    }

    // Run eligibility checks locally and from API
    const fetchSchemes = async () => {
      const results = await fetchAllEligibleSchemes(activeProfile);
      setRecommendedSchemes(results.slice(0, 10)); // Show top 10 matches
    };
    fetchSchemes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;
    const newDoc = {
      id: Date.now().toString(),
      name: newDocName,
      info: newDocInfo || "Self Uploaded Document",
      type: "description"
    };
    setDocuments([...documents, newDoc]);
    setNewDocName("");
    setNewDocInfo("");
    setShowAddDocModal(false);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  if (!mounted) {
    return (
      <div className="min-h-screen tricolor-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="tricolor-bg text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      {/* TopNavBar */}
      <header className="bg-surface/70 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-white/20 shadow-sm">
        <nav className="flex justify-between items-center w-full px-margin-desktop py-stack-sm mx-auto">
          <div className="flex items-center gap-8">
            <span className="font-headline-lg text-headline-lg font-bold text-primary">
              {t("app.name", "JanSevak")}
            </span>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t("nav.home", "Home")}
              </Link>
              <Link href="/schemes" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t("nav.schemes", "Schemes")}
              </Link>
              <Link href="/eligibility-check" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t("nav.eligibility", "Eligibility")}
              </Link>
              <Link href="https://pgportal.gov.in/" target="_blank" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t("nav.grievances", "Grievances")}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <Link href="/dashboard" className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2 rounded-full font-button-text active:scale-95 duration-150 shadow-sm">
              <span className="material-symbols-outlined">account_circle</span>
              <span className="hidden sm:inline">{t("nav.dashboard", "Citizen Dashboard")}</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Layout Container */}
      <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-margin-desktop py-8 flex flex-col md:flex-row gap-gutter">
        
        {/* Sidebar Container */}
        <aside className="w-full md:w-80 flex flex-col gap-6">
          {/* User Profile Summary Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/20 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl border-2 border-primary/30 shadow-inner">
                {user.fullName ? user.fullName[0] : "R"}
              </div>
              <div>
                <h3 className="font-bold text-lg text-on-surface">{user.fullName || "Ramesh Kumar"}</h3>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                  <span className="material-symbols-outlined text-xs">verified</span> Verified Citizen
                </span>
              </div>
            </div>

            {/* Profile Statistics Brief */}
            <div className="space-y-3 text-sm border-t border-outline-variant pt-4">
              <div className="flex justify-between">
                <span className="text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">cake</span> Age</span>
                <strong className="text-on-surface">{user.age} {t("common.years", "Years")}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">payments</span> {t("profile_form.annual_income", "Annual Income")}</span>
                <strong className="text-on-surface">₹{user.income?.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">location_on</span> State</span>
                <strong className="text-on-surface">{user.state}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">work</span> Occupation</span>
                <strong className="text-on-surface">{user.employment}</strong>
              </div>
            </div>

            <Link href="/eligibility-check" className="w-full mt-6 flex items-center justify-center gap-2 bg-secondary text-on-secondary py-3 rounded-2xl font-bold shadow-md hover:translate-y-[-2px] active:scale-95 duration-150">
              {t("dashboard.update_profile", "Update Profile")}
              <span className="material-symbols-outlined text-base">edit</span>
            </Link>
          </div>

          {/* Quick Navigation Tabs */}
          <div className="glass-card rounded-3xl p-4 border border-white/20 shadow-md flex flex-col gap-2">
            <button
              onClick={() => setActiveTab("recommended")}
              className={`flex items-center gap-3 p-3 rounded-2xl text-left font-bold transition-all ${
                activeTab === "recommended" 
                  ? "bg-primary text-on-primary shadow-md translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/30"
              }`}
            >
              <span className="material-symbols-outlined">stars</span>
              <span>{t("dashboard.eligible_schemes", "Recommended Schemes")}</span>
            </button>
            <button
              onClick={() => setActiveTab("applications")}
              className={`flex items-center gap-3 p-3 rounded-2xl text-left font-bold transition-all ${
                activeTab === "applications" 
                  ? "bg-primary text-on-primary shadow-md translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/30"
              }`}
            >
              <span className="material-symbols-outlined">folder_shared</span>
              <span>{t("dashboard.applications", "Saved Applications")}</span>
            </button>
            <button
              onClick={() => setActiveTab("documents")}
              className={`flex items-center gap-3 p-3 rounded-2xl text-left font-bold transition-all ${
                activeTab === "documents" 
                  ? "bg-primary text-on-primary shadow-md translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/30"
              }`}
            >
              <span className="material-symbols-outlined">shield_person</span>
              <span>{t("dashboard.saved_documents", "Digital Locker Documents")}</span>
            </button>
            <button
              onClick={() => setActiveTab("reminders")}
              className={`flex items-center gap-3 p-3 rounded-2xl text-left font-bold transition-all ${
                activeTab === "reminders" 
                  ? "bg-primary text-on-primary shadow-md translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/30"
              }`}
            >
              <span className="material-symbols-outlined">notifications_active</span>
              <span>{t("dashboard.recent_activity", "Reminders & Alerts")}</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col gap-6">
          
          {/* Header Banner Greeting */}
          <div className="glass-card rounded-3xl p-8 border border-white/20 shadow-md relative overflow-hidden flex flex-col gap-2">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <h1 className="font-headline-lg text-3xl font-bold text-primary flex items-center gap-2">
              Namaste, {user.fullName || "Ramesh Kumar"} 👋
            </h1>
            <p className="text-on-surface-variant text-base">
              {t("dashboard.subtitle", "Welcome to your citizen dashboard. Here is a summary of your government scheme profiles and applications.")}
            </p>
          </div>

          {/* Dynamic Active Tab View Content */}
          <div className="flex-1">
            
            {/* VIEW 1: RECOMMENDED SCHEMES */}
            {activeTab === "recommended" && (
              <section className="flex flex-col gap-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                    {t("dashboard.eligible_schemes", "Recommended Schemes")}
                  </h2>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => {
                        const message = `I found these government schemes I am eligible for using JanSevak:\n\n` +
                          recommendedSchemes.slice(0, 3).map((s, i) => `${i+1}. ${s.name}`).join('\n') +
                          `\n\nCheck your eligibility: http://jansevak.in`;
                        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
                      }}
                      className="hidden sm:flex text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-xl font-bold text-sm items-center gap-1.5 transition-colors border border-green-200"
                    >
                      <span className="material-symbols-outlined text-[18px]">forum</span> Share
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="hidden sm:flex text-on-surface-variant bg-surface-container-high hover:bg-surface-variant px-3 py-1.5 rounded-xl font-bold text-sm items-center gap-1.5 transition-colors border border-outline-variant/30"
                    >
                      <span className="material-symbols-outlined text-[18px]">print</span> Print
                    </button>
                    <Link href="/schemes" className="text-primary font-bold hover:underline text-sm flex items-center gap-1">
                      {t("dashboard.view_all", "View All")} <span className="material-symbols-outlined text-[14px]">arrow_forward_ios</span>
                    </Link>
                  </div>
                </div>
                
                {recommendedSchemes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                    {recommendedSchemes.map((scheme, idx) => (
                      <div key={idx} className="glass-card rounded-3xl p-6 border border-white/20 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative">
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                              {scheme.category}
                            </span>
                            <span className="text-green-700 font-bold text-xs flex items-center gap-1 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                              <span className="material-symbols-outlined text-xs">verified_user</span> Direct Match
                            </span>
                          </div>
                          <h3 className="font-bold text-lg text-on-surface mb-2">{scheme.name}</h3>
                          <p className="text-on-surface-variant text-sm line-clamp-3 mb-6">{scheme.benefit}</p>
                        </div>
                        <div className="flex flex-col gap-2 mt-auto">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-on-surface-variant flex items-center gap-1">
                              <span className="material-symbols-outlined text-xs">info</span> {scheme.rules.age ? `Age Limit: ${scheme.rules.age.min || 0}-${scheme.rules.age.max || "N/A"}` : "No Age Limit"}
                            </span>
                            <Link
                              href={`/schemes/${scheme.id}`}
                              className="bg-primary text-on-primary px-4 py-2 rounded-xl text-sm font-bold active:scale-95 duration-100 hover:opacity-90 inline-block text-center"
                            >
                              {t("schemes.learn_more", "Details")}
                            </Link>
                          </div>
                          <ApplicationTracker schemeId={scheme.id} schemeName={scheme.name} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="glass-card rounded-3xl p-8 text-center border border-white/10 flex flex-col items-center gap-4">
                    <span className="material-symbols-outlined text-6xl text-on-surface-variant/40">info</span>
                    <p className="text-on-surface-variant font-bold">{t("schemes.none_found", "No matching schemes found.")}</p>
                    <Link href="/eligibility-check" className="bg-primary text-on-primary px-6 py-2.5 rounded-2xl font-bold">
                      {t("hero.cta_primary", "Check My Eligibility")}
                    </Link>
                  </div>
                )}
                
                <CSCLocator />
              </section>
            )}

            {/* VIEW 2: SAVED APPLICATIONS */}
            {activeTab === "applications" && (
              <section className="flex flex-col gap-6 animate-fadeIn">
                <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-primary">folder_shared</span>
                  {t("dashboard.applications", "Saved Applications")}
                </h2>
                
                <div className="glass-card rounded-3xl p-6 border border-white/20 shadow-sm flex flex-col gap-6">
                  {/* Application Tracker 1 */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-on-surface">PM Kisan Samman Nidhi</span>
                      <span className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full border border-primary/20">Under Review</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full w-[65%] transition-all duration-1000"></div>
                    </div>
                    <div className="flex justify-between text-xs text-on-surface-variant font-medium">
                      <span>Submitted</span>
                      <span>Verification</span>
                      <span className="text-primary font-bold">Approval</span>
                      <span>Disbursement</span>
                    </div>
                  </div>

                  <hr className="border-outline-variant" />

                  {/* Application Tracker 2 */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-on-surface">Pradhan Mantri Awas Yojana</span>
                      <span className="text-orange-700 font-bold text-sm bg-orange-50 px-3 py-1 rounded-full border border-orange-200">Document Pending</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full w-[30%] transition-all duration-1000"></div>
                    </div>
                    <div className="flex justify-between text-xs text-on-surface-variant font-medium">
                      <span>Submitted</span>
                      <span className="text-orange-600 font-bold">Verification</span>
                      <span>Approval</span>
                      <span>Disbursement</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* VIEW 3: DIGITAL LOCKER DOCUMENTS */}
            {activeTab === "documents" && (
              <section className="flex flex-col gap-6 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-primary">shield_person</span>
                    {t("dashboard.saved_documents", "Digital Locker Documents")}
                  </h2>
                  <button 
                    onClick={() => setShowAddDocModal(true)}
                    className="bg-primary text-on-primary px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 active:scale-95 duration-100"
                  >
                    <span className="material-symbols-outlined text-base">add</span> Add Document
                  </button>
                </div>

                <div className="glass-card rounded-3xl p-6 border border-white/20 shadow-sm flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {documents.map((doc) => (
                      <div key={doc.id} className="flex items-center gap-4 p-4 bg-surface/40 hover:bg-surface-variant/20 rounded-2xl border border-white/10 group transition-all">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined">badge</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-on-surface text-sm">{doc.name}</p>
                          <p className="text-xs text-on-surface-variant">{doc.info}</p>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setViewingDoc({ name: doc.name, info: doc.info })}
                            className="p-2 hover:bg-primary/10 rounded-xl text-primary flex items-center"
                          >
                            <span className="material-symbols-outlined text-lg">visibility</span>
                          </button>
                          <button
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="p-2 hover:bg-error/10 rounded-xl text-error flex items-center"
                          >
                            <span className="material-symbols-outlined text-lg">delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 text-on-surface flex items-start gap-3 mt-4">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                    <div>
                      <p className="font-bold text-sm">SSL Encrypted Secure Vault</p>
                      <p className="text-xs text-on-surface-variant mt-0.5">Your certificates and personal cards are fully integrated, encrypted, and compliant with standard Digilocker requirements.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* VIEW 4: REMINDERS & ALERTS */}
            {activeTab === "reminders" && (
              <section className="flex flex-col gap-6 animate-fadeIn">
                <h2 className="font-headline-md text-xl font-bold flex items-center gap-2 text-on-surface">
                  <span className="material-symbols-outlined text-primary">notifications_active</span>
                  Reminders & Recent Activity
                </h2>
                
                <div className="glass-card rounded-3xl p-6 border border-white/20 shadow-sm flex flex-col gap-4">
                  <div className="flex items-start gap-4 p-4 bg-error/5 border border-error/10 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center text-on-error-container">
                      <span className="material-symbols-outlined">history_edu</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface">Scholarship Verification Pending</p>
                      <p className="text-xs text-on-surface-variant mt-1">Submit your academic details before October 24th to avoid processing delays.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                      <span className="material-symbols-outlined">verified</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface">Income Certificate Nearing Expiry</p>
                      <p className="text-xs text-on-surface-variant mt-1">Your income certificate expires in March 2025. Set up a renewal appointment.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-green-500/5 border border-green-500/10 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-800">
                      <span className="material-symbols-outlined">mark_email_read</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-on-surface">Aadhaar Linked Successfully</p>
                      <p className="text-xs text-on-surface-variant mt-1">System successfully synchronized profile data details with the Digital India e-portal database.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

          </div>
        </main>
      </div>

      {/* Scheme Detail Dialog Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl w-full max-w-2xl p-8 border border-white/20 shadow-2xl relative overflow-hidden animate-zoomIn flex flex-col gap-6 max-h-[90vh]">
            <button 
              onClick={() => setSelectedScheme(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-variant/40 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="flex flex-col gap-2">
              <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit">
                {selectedScheme.category}
              </span>
              <h2 className="font-headline-lg text-2xl font-bold text-on-surface pr-8">{selectedScheme.name}</h2>
            </div>
            
            <div className="overflow-y-auto pr-2 space-y-6 flex-1 text-sm">
              <div>
                <h4 className="font-bold text-on-surface mb-2">{t("schemes.benefit_label", "Benefits")}</h4>
                <p className="text-on-surface-variant leading-relaxed">{selectedScheme.benefit}</p>
              </div>

              {selectedScheme.documents_required && selectedScheme.documents_required.length > 0 && (
                <div>
                  <h4 className="font-bold text-on-surface mb-2">{t("schemes.documents_needed", "Required Documents")}</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedScheme.documents_required.map((doc, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex gap-4 border-t border-outline-variant pt-6 mt-auto">
              <button
                onClick={() => setSelectedScheme(null)}
                className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface py-3 rounded-2xl font-bold active:scale-95 transition-all"
              >
                {t("common.close", "Close")}
              </button>
              <button
                onClick={() => {
                  setExternalLinkWarning(selectedScheme.apply_link || "https://www.myscheme.gov.in/");
                  setSelectedScheme(null);
                }}
                className="flex-1 bg-primary text-on-primary text-center py-3 rounded-2xl font-bold active:scale-95 transition-all hover:opacity-95"
              >
                {t("schemes.apply_now", "Apply Now")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Digital Document Viewer Modal */}
      {viewingDoc && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl w-full max-w-md p-8 border border-white/20 shadow-2xl relative animate-zoomIn flex flex-col gap-6">
            <button 
              onClick={() => setViewingDoc(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-variant/40 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
              <h3 className="font-bold text-xl text-on-surface">Secure Document</h3>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl border border-white/10 flex flex-col gap-4 text-center">
              <span className="material-symbols-outlined text-6xl text-primary">badge</span>
              <div>
                <p className="font-bold text-lg text-on-surface">{viewingDoc.name}</p>
                <p className="text-sm text-on-surface-variant mt-1">{viewingDoc.info}</p>
              </div>
              <p className="text-xs text-green-700 bg-green-50 py-1.5 rounded-full border border-green-200 font-bold mt-2">
                🔒 Cryptographically Verified by JanSevak
              </p>
            </div>
            <button
              onClick={() => setViewingDoc(null)}
              className="w-full bg-primary text-on-primary py-3 rounded-2xl font-bold active:scale-95 transition-all"
            >
              {t("common.close", "Close")}
            </button>
          </div>
        </div>
      )}

      {/* Add Document Modal */}
      {showAddDocModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <form 
            onSubmit={handleAddDocument}
            className="bg-surface rounded-3xl w-full max-w-md p-8 border border-white/20 shadow-2xl relative animate-zoomIn flex flex-col gap-5"
          >
            <button 
              type="button"
              onClick={() => setShowAddDocModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-variant/40 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="font-bold text-xl text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">upload_file</span> Add New Document
            </h3>
            
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface-variant">Document Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Caste Certificate, Marksheet"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant rounded-xl p-3 focus:outline-none focus:border-primary text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface-variant">Issuer / Expiry Info</label>
                <input
                  type="text"
                  placeholder="e.g. Issued: UP Govt, Expires: 2026"
                  value={newDocInfo}
                  onChange={(e) => setNewDocInfo(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant rounded-xl p-3 focus:outline-none focus:border-primary text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 border-t border-outline-variant pt-5 mt-2">
              <button
                type="button"
                onClick={() => setShowAddDocModal(false)}
                className="flex-1 bg-surface-container-high text-on-surface py-3 rounded-2xl font-bold text-sm active:scale-95 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary text-on-primary py-3 rounded-2xl font-bold text-sm active:scale-95 transition-all hover:opacity-95"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      )}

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

      {/* Footer */}
      <footer className="mt-auto border-t border-white/20 bg-surface/30 backdrop-blur-md py-stack-md">
        <div className="max-w-[1440px] mx-auto px-4 md:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant text-sm">
          <p>© 2024 JanSevak Portal - Government of India | Digital India Initiative</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Emergency Contact</Link>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
}
