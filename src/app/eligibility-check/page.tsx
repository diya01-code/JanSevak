/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useState } from "react";
import { UserProfile } from "@/lib/eligibilityEngine";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const steps = [
  { id: "personal", title: "Personal Details", progress: 25 },
  { id: "financial", title: "Income & Profession", progress: 50 },
  { id: "education", title: "Education & Skills", progress: 75 },
  { id: "review", title: "Final Review", progress: 100 },
];

export default function EligibilityCheck() {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<UserProfile>({});
  const [error, setError] = useState<string | null>(null);
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleNext = () => {
    setError(null);
    if (currentStep < steps.length - 1) {
      setCurrentStep((c) => c + 1);
    } else {
      submitProfile();
    }
  };

  const submitProfile = async () => {
    setIsCalculating(true);
    try {
      const response = await fetch('/api/eligibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) throw new Error("Failed to fetch results");
      const data = await response.json();
      setResults(data);
      setIsSubmitted(true);
      // Persist profile and calculations for dashboard
      localStorage.setItem('jansevak_user', JSON.stringify({
        fullName: 'Ramesh Kumar',
        age: formData.age || 32,
        income: formData.income || 450000,
        state: formData.state || 'Uttar Pradesh',
        gender: formData.gender || 'Male',
        employment: formData.employment || 'Farmer',
        education: formData.education || 'Secondary (Class 9-10)',
        casteCategory: formData.casteCategory || 'OBC',
        bplCard: !!formData.bplCard,
        isDisabled: !!formData.isDisabled,
        isWidow: !!formData.isWidow
      }));
    } catch (err) {
      console.error(err);
      setError("An error occurred while calculating eligibility. Please try again.");
    } finally {
      setIsCalculating(false);
    }
  };

  const handlePrev = () => {
    setError(null);
    if (currentStep > 0) setCurrentStep((c) => c - 1);
  };

  const handleChange = (field: keyof UserProfile, value: any) => {
    setError(null);
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted && results) {
    return (
      <div className="bg-surface font-body-md text-on-surface min-h-screen">
        <header className="bg-surface/70 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-white/20 shadow-sm">
          <nav className="flex justify-between items-center w-full px-margin-desktop py-stack-sm mx-auto">
            <div className="flex items-center gap-gutter">
              <Link href="/" className="font-headline-lg text-headline-lg font-bold text-primary">{t('app.name', 'JanSevak')}</Link>
              <div className="hidden md:flex gap-8 ml-8">
                <Link href="/" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                  {t('nav.home', 'Home')}
                </Link>
                <Link href="/schemes" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                  {t('nav.schemes', 'Schemes')}
                </Link>
                <Link href="/eligibility-check" className="font-headline-md text-headline-md font-semibold text-primary border-b-2 border-primary transition-colors">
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
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display-lg text-primary mb-2">{t('schemes.page_title', 'Your Eligible Schemes')}</h1>
              <p className="text-on-surface-variant text-lg">{t('schemes.page_subtitle', 'Based on your profile, here are all schemes and scholarships available for you')}</p>
            </div>
            <button onClick={() => setIsSubmitted(false)} className="text-primary font-bold hover:underline flex items-center gap-1">
              <span className="material-symbols-outlined">edit</span> Edit Profile
            </button>
          </div>

          {results.message && (
            <div className="glass-card p-6 rounded-2xl mb-8 border-l-4 border-secondary bg-surface-container-low">
              <p className="font-semibold text-lg text-on-surface whitespace-pre-line">{results.message}</p>
            </div>
          )}

          <div className="mb-12">
            <h2 className="font-headline-lg mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-600">check_circle</span> 
              Eligible Schemes ({results.eligible?.length || 0})
            </h2>
            {(!results.eligible || results.eligible.length === 0) ? (
              <div className="glass-card p-8 rounded-2xl text-center">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-4">search_off</span>
                <p className="text-on-surface-variant">Based on your current profile, no schemes or scholarships are available right now. You may be eligible if your situation changes.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.eligible.map((scheme: any, idx: number) => (
                  <div key={idx} className="glass-card rounded-2xl p-6 border-t-4 border-primary hover:shadow-lg transition-all flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{scheme.category}</span>
                      <span className="text-green-600 font-bold flex items-center gap-1 text-sm bg-green-50 px-2 py-1 rounded-md">
                        <span className="material-symbols-outlined text-sm">auto_awesome</span> Verified Match
                      </span>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{scheme.scheme_name}</h3>
                    <p className="text-primary font-semibold mb-2">{scheme.benefit}</p>
                    {scheme.eligibility_reason && (
                      <p className="text-sm text-on-surface-variant italic mb-4">&quot;{scheme.eligibility_reason}&quot;</p>
                    )}
                    
                    <div className="mt-auto">
                      <p className="text-sm font-bold mb-2">{t('schemes.documents_needed', 'Documents Required:')}</p>
                      <ul className="text-xs text-on-surface-variant mb-6 list-disc pl-4 space-y-1">
                        {scheme.documents_required?.map((doc: string, i: number) => (
                          <li key={i}>{doc}</li>
                        ))}
                      </ul>
                      <a href={scheme.apply_link} target="_blank" rel="noopener noreferrer" className="w-full bg-primary text-on-primary px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container hover:text-on-primary-container transition-all text-sm">
                        {t('schemes.apply_now', 'Apply Now')} <span className="material-symbols-outlined text-sm">open_in_new</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-headline-lg mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-red-500">cancel</span> 
              Not Eligible ({results.not_eligible?.length || 0})
            </h2>
            <div className="space-y-4">
              {results.not_eligible?.map((item: any, idx: number) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-on-surface">{item.scheme_name}</h4>
                  </div>
                  <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">info</span> {item.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-surface font-body-md text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen">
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
              <Link href="/schemes" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                {t('nav.schemes', 'Schemes')}
              </Link>
              <Link href="/eligibility-check" className="font-headline-md text-headline-md font-semibold text-primary border-b-2 border-primary transition-colors">
                {t('nav.eligibility', 'Eligibility')}
              </Link>
              <Link href="https://pgportal.gov.in/" target="_blank" className="font-headline-md text-headline-md font-semibold text-on-surface-variant hover:text-primary transition-colors">
                {t('nav.grievances', 'Grievances')}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">language</span>
            </button>
            <Link href="/dashboard" className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">account_circle</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-[1280px] mx-auto px-4 md:px-margin-desktop py-stack-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Main AI Checker Canvas */}
          <div className="lg:col-span-8">
            <div className="glass-card rounded-xl p-8 md:p-12 mb-stack-lg overflow-hidden relative">
              {/* Progress Header */}
              <div className="mb-10">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <h1 className="font-headline-lg text-headline-lg text-primary mb-1">
                      AI Eligibility Checker
                    </h1>
                    <p className="text-on-surface-variant">
                      Step <span id="current-step-num">{currentStep + 1}</span> of {steps.length}: {steps[currentStep].title}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-secondary font-bold text-label-md">AI Model: v2.4 Active</span>
                  </div>
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full transition-all duration-500"
                    id="progress-bar"
                    style={{ width: `${steps[currentStep].progress}%` }}
                  ></div>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
                  {error}
                </div>
              )}

              {/* Loader */}
              {isCalculating ? (
                <div className="py-20 flex flex-col items-center justify-center space-y-6">
                  <div className="w-20 h-20 rounded-full gradient-ai-glow flex items-center justify-center text-white ai-active-pulse">
                    <span className="material-symbols-outlined text-5xl">smart_toy</span>
                  </div>
                  <h3 className="font-headline-md text-primary animate-pulse">AI is calculating your eligibility...</h3>
                </div>
              ) : (
                <>
                  {/* Step 1: Personal Basics */}
                  {currentStep === 0 && (
                    <div className="step-transition">
                      <h2 className="font-headline-md text-headline-md mb-gutter flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">person</span> Tell us about yourself
                      </h2>
                      <div className="space-y-stack-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Age (In Years)</label>
                            <input
                              type="number"
                              value={formData.age || ""}
                              onChange={(e) => handleChange("age", Number(e.target.value))}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all"
                              placeholder="e.g. 45"
                            />
                          </div>
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">State of Residence</label>
                            <select
                              value={formData.state || ""}
                              onChange={(e) => handleChange("state", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select State</option>
                              <option value="Andhra Pradesh">Andhra Pradesh</option>
                              <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                              <option value="Assam">Assam</option>
                              <option value="Bihar">Bihar</option>
                              <option value="Chhattisgarh">Chhattisgarh</option>
                              <option value="Goa">Goa</option>
                              <option value="Gujarat">Gujarat</option>
                              <option value="Haryana">Haryana</option>
                              <option value="Himachal Pradesh">Himachal Pradesh</option>
                              <option value="Jharkhand">Jharkhand</option>
                              <option value="Karnataka">Karnataka</option>
                              <option value="Kerala">Kerala</option>
                              <option value="Madhya Pradesh">Madhya Pradesh</option>
                              <option value="Maharashtra">Maharashtra</option>
                              <option value="Manipur">Manipur</option>
                              <option value="Meghalaya">Meghalaya</option>
                              <option value="Mizoram">Mizoram</option>
                              <option value="Nagaland">Nagaland</option>
                              <option value="Odisha">Odisha</option>
                              <option value="Punjab">Punjab</option>
                              <option value="Rajasthan">Rajasthan</option>
                              <option value="Sikkim">Sikkim</option>
                              <option value="Tamil Nadu">Tamil Nadu</option>
                              <option value="Telangana">Telangana</option>
                              <option value="Tripura">Tripura</option>
                              <option value="Uttar Pradesh">Uttar Pradesh</option>
                              <option value="Uttarakhand">Uttarakhand</option>
                              <option value="West Bengal">West Bengal</option>
                              <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                              <option value="Chandigarh">Chandigarh</option>
                              <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                              <option value="Delhi">Delhi</option>
                              <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                              <option value="Ladakh">Ladakh</option>
                              <option value="Lakshadweep">Lakshadweep</option>
                              <option value="Puducherry">Puducherry</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block font-label-md text-on-surface-variant mb-3">Gender</label>
                          <div className="grid grid-cols-3 gap-4">
                            {["Male", "Female", "Others"].map((gender) => {
                              const isSelected = formData.gender === gender;
                              const iconMap: any = {
                                Male: "male",
                                Female: "female",
                                Others: "transgender",
                              };
                              return (
                                <button
                                  key={gender}
                                  onClick={() => handleChange("gender", gender)}
                                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all group active:scale-95 ${
                                    isSelected
                                      ? "border-primary bg-primary-fixed text-primary"
                                      : "border-outline-variant hover:border-primary hover:bg-primary-fixed"
                                  }`}
                                >
                                  <span
                                    className={`material-symbols-outlined text-3xl mb-2 ${
                                      isSelected ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                                    }`}
                                    style={isSelected ? { fontVariationSettings: "'FILL' 1" } : {}}
                                  >
                                    {iconMap[gender]}
                                  </span>
                                  <span className="font-label-md">{gender}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-4">
                           <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Caste Category</label>
                            <select
                              value={formData.casteCategory || ""}
                              onChange={(e) => handleChange("casteCategory", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select Category</option>
                              <option value="General">General</option>
                              <option value="OBC">OBC</option>
                              <option value="SC">SC</option>
                              <option value="ST">ST</option>
                              <option value="EWS">EWS</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Religion</label>
                            <select
                              value={formData.religion || ""}
                              onChange={(e) => handleChange("religion", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select Religion</option>
                              <option value="Hindu">Hindu</option>
                              <option value="Muslim">Muslim</option>
                              <option value="Christian">Christian</option>
                              <option value="Sikh">Sikh</option>
                              <option value="Buddhist">Buddhist</option>
                              <option value="Jain">Jain</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Income & Profession */}
                  {currentStep === 1 && (
                    <div className="step-transition">
                      <h2 className="font-headline-md text-headline-md mb-gutter flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">work</span> Income & Profession
                      </h2>
                      <div className="space-y-stack-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Annual Family Income (₹)</label>
                            <input
                              type="number"
                              value={formData.income || ""}
                              onChange={(e) => handleChange("income", Number(e.target.value))}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all"
                              placeholder="e.g. 250000"
                            />
                          </div>
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Employment Status</label>
                            <select
                              value={formData.employment || ""}
                              onChange={(e) => handleChange("employment", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select Profession</option>
                              <option value="None">None</option>
                              <option value="Housewife">Housewife</option>
                              <option value="Pensioner">Pensioner</option>
                              <option value="Business">Business</option>
                              <option value="Student">Student</option>
                              <option value="Farmer">Farmer</option>
                              <option value="Salaried">Salaried</option>
                              <option value="Self-Employed">Self-Employed</option>
                              <option value="Unemployed">Unemployed</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-4">
                          <label className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors">
                            <input 
                              type="checkbox" 
                              checked={formData.bplCard || false} 
                              onChange={(e) => handleChange("bplCard", e.target.checked)} 
                              className="w-5 h-5 rounded text-primary focus:ring-primary"
                            />
                            <span className="font-label-md text-on-surface">I hold a BPL Ration Card</span>
                          </label>

                          {formData.employment === "Farmer" && (
                            <div>
                              <label className="block font-label-md text-on-surface-variant mb-2">Land Ownership (Acres)</label>
                              <input
                                type="number"
                                value={formData.landAcres || ""}
                                onChange={(e) => handleChange("landAcres", Number(e.target.value))}
                                className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all"
                                placeholder="e.g. 2.5"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Education & Skills */}
                  {currentStep === 2 && (
                    <div className="step-transition">
                      <h2 className="font-headline-md text-headline-md mb-gutter flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">school</span> Education & Skills
                      </h2>
                      <div className="space-y-stack-md">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Highest Qualification</label>
                            <select
                              value={formData.education || ""}
                              onChange={(e) => handleChange("education", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select Level</option>
                              <option value="Class 10">Class 10</option>
                              <option value="Class 12">Class 12</option>
                              <option value="Undergraduate">Undergraduate</option>
                              <option value="Postgraduate">Postgraduate</option>
                              <option value="Diploma/ITI">Diploma/ITI</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-label-md text-on-surface-variant mb-2">Stream / Specialization</label>
                            <select
                              value={formData.stream || ""}
                              onChange={(e) => handleChange("stream", e.target.value)}
                              className="w-full bg-surface-container-low border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-lg p-4 text-body-md outline-none transition-all appearance-none"
                            >
                              <option value="" disabled>Select Stream</option>
                              <option value="Science">Science</option>
                              <option value="Commerce">Commerce</option>
                              <option value="Arts">Arts</option>
                              <option value="Engineering">Engineering</option>
                              <option value="Medical">Medical</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-4">
                          <label className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors">
                            <input 
                              type="checkbox" 
                              checked={formData.isDisabled || false} 
                              onChange={(e) => handleChange("isDisabled", e.target.checked)} 
                              className="w-5 h-5 rounded text-primary focus:ring-primary"
                            />
                            <span className="font-label-md text-on-surface">I am differently-abled (PwD)</span>
                          </label>
                          <label className="flex items-center gap-3 p-4 border border-outline-variant rounded-xl cursor-pointer hover:bg-surface-container-low transition-colors">
                            <input 
                              type="checkbox" 
                              checked={formData.isWidow || false} 
                              onChange={(e) => handleChange("isWidow", e.target.checked)} 
                              className="w-5 h-5 rounded text-primary focus:ring-primary"
                            />
                            <span className="font-label-md text-on-surface">I am a widow / widower</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Final Review */}
                  {currentStep === 3 && (
                    <div className="step-transition">
                      <h2 className="font-headline-md text-headline-md mb-gutter flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">fact_check</span> Final Review
                      </h2>
                      <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant">
                        <p className="text-on-surface-variant mb-4">Please review your details before submitting for AI analysis.</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 text-sm">
                          <li><strong>Age:</strong> {formData.age || "-"}</li>
                          <li><strong>Gender:</strong> {formData.gender || "-"}</li>
                          <li><strong>State:</strong> {formData.state || "-"}</li>
                          <li><strong>Caste/Category:</strong> {formData.casteCategory || "-"}</li>
                          <li><strong>Religion:</strong> {formData.religion || "-"}</li>
                          <li><strong>Annual Income:</strong> {formData.income ? `₹${formData.income}` : "-"}</li>
                          <li><strong>Employment:</strong> {formData.employment || "-"}</li>
                          <li><strong>BPL Holder:</strong> {formData.bplCard ? "Yes" : "No"}</li>
                          <li><strong>Education:</strong> {formData.education || "-"}</li>
                          <li><strong>Stream:</strong> {formData.stream || "-"}</li>
                          <li><strong>Differently-Abled:</strong> {formData.isDisabled ? "Yes" : "No"}</li>
                          <li><strong>Widow:</strong> {formData.isWidow ? "Yes" : "No"}</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Navigation Footer */}
                  <div className="mt-12 pt-8 border-t border-outline-variant flex justify-between items-center">
                    <button
                      onClick={handlePrev}
                      disabled={currentStep === 0}
                      className="flex items-center gap-2 text-on-surface-variant font-button-text hover:text-primary transition-colors disabled:opacity-30"
                    >
                      <span className="material-symbols-outlined">arrow_back</span> Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="bg-primary text-on-primary px-8 py-4 rounded-full font-button-text flex items-center gap-2 shadow-lg hover:shadow-primary/30 active:scale-95 transition-all"
                    >
                      {currentStep === steps.length - 1 ? "Submit Profile" : "Next Step"} <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Scheme Highlights */}
            {!isCalculating && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                <div className="glass-card p-6 rounded-xl flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-on-secondary-container/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-secondary-container">agriculture</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-label-md text-on-surface mb-1">PM-Kisan Eligibility</h3>
                    <p className="text-label-md text-on-surface-variant">AI has identified high match potential for agricultural grants based on regional trends.</p>
                  </div>
                </div>
                <div className="glass-card p-6 rounded-xl flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-tertiary-container/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-tertiary">school</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-label-md text-on-surface mb-1">Education Scholarships</h3>
                    <p className="text-label-md text-on-surface-variant">Over 240+ state-level scholarships waiting for student verification.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Side Panel: Info Box */}
          <div className="lg:col-span-4 space-y-gutter">
            {/* Why we ask panel */}
            <aside className="glass-card rounded-xl p-8 border-l-4 border-primary">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">info</span>
                </div>
                <h2 className="font-headline-md text-headline-md">Why we ask this?</h2>
              </div>
              <p className="text-body-md text-on-surface-variant mb-6">
                JanSevak AI uses your data to filter through over <span className="text-primary font-bold">5,000+</span> Government schemes. Precision here ensures you don&apos;t miss out on vital benefits.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                  <span className="text-label-md text-on-surface">Data is encrypted and never shared with third parties.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm mt-1">check_circle</span>
                  <span className="text-label-md text-on-surface">Age and State are the primary filters for 80% of schemes.</span>
                </li>
              </ul>
            </aside>

            {/* Illustration Card */}
            <div className="rounded-xl overflow-hidden shadow-sm aspect-square relative group">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAouAf50-dlbMKXTwujgXisuBjuA9irpqWT0UT4zJ7WwBSeIVsOIUjUzCzOWGFx5Z6EehwDtlVSRdG-Ps38x-75p5pN5Qn-xz7n0xEtB9Wj6ozBCB8Hg8RiOT-qlAixzpr5nUABf2mGnEeYLT8NB-oCZJgs5BbRMLFDGlVrOJeRMd1eweOPwHKjq5lZDGbvgpVZP6cYhTr5OYhB0AV4BDSwnkuRl4C5byzR3jeEPlp6v1PVnFMZo7xWBmMzMijpRxzIKF3EJe96xdA"
                alt="Digital Indian citizens"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-8 text-white">
                <p className="font-headline-md text-headline-md mb-2">Serving 1.4 Billion</p>
                <p className="text-label-md opacity-90">Bridging the gap between people and progress through AI-driven guidance.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}
