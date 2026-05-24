"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Home() {
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, observerOptions);

    cardsRef.current.forEach((card) => {
      if (card) {
        card.classList.add(
          "opacity-0",
          "translate-y-10",
          "transition-all",
          "duration-700"
        );
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="tricolor-bg text-on-surface font-body-md antialiased min-h-screen">
      {/* TopNavBar */}
      <header className="bg-surface/70 backdrop-blur-xl docked full-width top-0 sticky z-50 border-b border-white/20 shadow-sm">
        <nav className="flex justify-between items-center w-full px-margin-desktop py-stack-sm mx-auto">
          <div className="flex items-center gap-8">
            <span className="font-headline-lg text-headline-lg font-bold text-primary">
              {t('app.name', 'JanSevak')}
            </span>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-primary border-b-2 border-primary font-semibold py-1">
                {t('nav.home', 'Home')}
              </Link>
              <Link href="/schemes" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t('nav.schemes', 'Schemes')}
              </Link>
              <Link href="/eligibility-check" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t('nav.eligibility', 'Eligibility')}
              </Link>
              <Link href="https://pgportal.gov.in/" target="_blank" className="text-on-surface-variant hover:text-primary transition-colors py-1">
                {t('nav.grievances', 'Grievances')}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <form action="/schemes" className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                name="category"
                className="bg-transparent border-none focus:ring-0 text-label-md w-48"
                placeholder="Search category..."
                type="text"
              />
            </form>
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

      <main>
        {/* Hero Section */}
        <section className="relative px-margin-mobile md:px-margin-desktop pt-16 pb-24 overflow-hidden">
          <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="z-10 text-center lg:text-left">
              <h1 className="font-display-lg text-display-lg text-on-background mb-6 leading-tight">
                {t('app.name', 'JanSevak')} — <span className="text-primary">{t('app.tagline', 'Your Government, Your Rights')}</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl mx-auto lg:mx-0">
                {t('app.tagline_sub', 'Bridging the information gap between the government and citizens. Access scholarships, healthcare, and welfare schemes with ease using our AI-guided portal.')}
              </p>
              {/* AI Search Bar */}
              <form action="/eligibility-check" className="relative max-w-2xl mx-auto lg:mx-0 mb-8 p-1 bg-white rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 border border-primary/10">
                <div className="flex-1 flex items-center px-4 gap-3 py-3 md:py-0">
                  <span className="material-symbols-outlined text-primary">auto_awesome</span>
                  <input
                    className="w-full border-none focus:ring-0 font-body-md text-on-surface"
                    placeholder="Search scholarships, pensions, farmer schemes..."
                    type="text"
                  />
                </div>
                <Link href="/eligibility-check" className="bg-primary text-on-primary font-button-text px-8 py-4 rounded-xl hover:bg-primary-container transition-all flex items-center justify-center gap-2">
                  <span>Ask JanSevak AI</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </form>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link href="/eligibility-check" className="bg-primary text-on-primary font-button-text px-8 py-4 rounded-xl shadow-lg hover:shadow-primary/20 transition-all text-center inline-block">
                  Check Eligibility
                </Link>
                <Link href="/schemes" className="bg-white border-2 border-primary text-primary font-button-text px-8 py-4 rounded-xl hover:bg-primary/5 transition-all inline-flex items-center justify-center">
                  Explore Schemes
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 glass-card rounded-3xl p-4 md:p-8 transform rotate-2">
                <img
                  alt="Smiling Indian citizens using digital services"
                  className="rounded-2xl w-full h-[400px] object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB44GsHtPBsothdqFOWTNvfqmir-XYSQ1fLhJpyBEd2zb8xfWsYk5noRzcnFT2F3dV0zKRd3cwx08FCd_QumqhD0vZB2RJM8ldh0oFmLOObHUkBbNmgLlyccfX42tLeHiZiQ_t8jTZU9xW1Hfgqb2DlzDhIwO18lC5J7WU9tkh2ht4tNFEPBag9pT8EwPY0LvAlJ1cBTIhvSx74gWD-0ZGWFO3Ft3HPEBKQt2v3YtPgCC0j1iAL8SsDfgxuVFatqySWTgN3g77hDp4"
                />
                <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl flex items-center gap-4 animate-bounce duration-1000">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined">check_circle</span>
                  </div>
                  <div>
                    <p className="text-label-md text-on-surface-variant">{t('home.status', 'Status')}</p>
                    <p className="font-bold text-on-surface">{t('home.app_verified', 'Application Verified')}</p>
                  </div>
                </div>
              </div>
              {/* Decorative Background Gradients */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/10 via-secondary/10 to-tertiary/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-surface-container py-12 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16">
              <div>
                <p className="font-display-lg text-primary">1 Lakh+</p>
                <p className="text-on-surface-variant">{t('hero.stats_users', 'Citizens Helped')}</p>
              </div>
              <div>
                <p className="font-display-lg text-secondary">500+</p>
                <p className="text-on-surface-variant">{t('hero.stats_schemes', 'Government Schemes')}</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="font-display-lg text-tertiary">29</p>
                <p className="text-on-surface-variant">{t('hero.stats_states', 'States Covered')}</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <img
                alt="GOI Emblem"
                className="h-16 w-auto"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB-cbhmci1FfY2Fzz_Nhg6BZHXwakf-NDRJPV7RTYMfNO4Tc_y96KSgfRsWlVjNTydIy3LswvMkuUBOVSanv-Wt4kvubJD9FVtHuTyQFlhdzxd3UfYsYZ5dpzZ6P-15IpEvZur49nACDl__SX-2ElA5sl094LFyr3ZepAWkM1-ojnq0ovaXOOilXWGmyFGLU7axZj-h0w0o1JbGkbDzCnhkpng9rTnZJgxK4VBvrGAQGjMganjY1gA0E_61bCbEUau_Gw6VBP_qFc"
              />
              <img
                alt="Digital India"
                className="h-16 w-auto"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoQHDEsbH54TOj4m1elC5PgTzWsew3RcahS32yw7uTTHEvOU-SgKo5xNTyyaWvZADIxjS0U1eAw9p0fL1YcJQUHMtQigN1vbHzMaeSQJmY1rvg3ER1sF9jtoaxNKNGAui97Q0mk3nThoEyNmJX0HxxBaCmALpF4ARAey31W1NkTlq-ZurKph3sEkbZ9Mh6oL6VpMPNOvTVAu7MY5teDp76CVUCQUmEGGIzTCfpdy_9aO9ssGL4YrdD4FRymlP4u76NWbA4BGI-UNQ"
              />
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="px-margin-mobile md:px-margin-desktop py-stack-lg">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-headline-lg text-headline-lg mb-2">{t('home.explore_title', 'Explore by Category')}</h2>
                <p className="text-on-surface-variant">{t('home.explore_subtitle', 'Find government schemes tailored to your specific needs.')}</p>
              </div>
              <button 
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="text-primary font-button-text flex items-center gap-1 hover:underline"
              >
                {showAllCategories ? t('common.show_less', 'View Less') : t('dashboard.view_all', 'View All')} <span className="material-symbols-outlined">{showAllCategories ? "keyboard_arrow_up" : "keyboard_arrow_right"}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {/* Category 1 */}
              <Link
                href="/schemes?category=Scholarship"
                ref={(el) => { cardsRef.current[0] = el; }}
                className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
              >
                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">school</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_scholarship_title', 'Student Scholarships')}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_scholarship_desc', 'Financial aid for higher education, school fees, and research across all states.')}</p>
                <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  {t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span>
                </span>
              </Link>
              {/* Category 2 */}
              <Link
                href="/schemes?category=Women/Child Welfare"
                ref={(el) => { cardsRef.current[1] = el; }}
                className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
              >
                <div className="w-14 h-14 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">diversity_3</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_women_title', 'Women Empowerment')}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_women_desc', 'Exclusive grants, training programs, and safety initiatives for women entrepreneurs.')}</p>
                <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  {t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span>
                </span>
              </Link>
              {/* Category 3 */}
              <Link
                href="/schemes?category=Agriculture"
                ref={(el) => { cardsRef.current[2] = el; }}
                className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-l-4 border-secondary/20 block"
              >
                <div className="w-14 h-14 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">agriculture</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_farmer_title', 'Farmer Welfare')}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_farmer_desc', 'Crop insurance, fertilizer subsidies, and modern equipment grants for cultivators.')}</p>
                <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  {t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span>
                </span>
              </Link>
              {/* Category 4 */}
              <Link
                href="/schemes?category=Health"
                ref={(el) => { cardsRef.current[3] = el; }}
                className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
              >
                <div className="w-14 h-14 bg-cyan-100 text-cyan-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">medical_services</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_health_title', 'Healthcare')}</h3>
                <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_health_desc', 'Universal health coverage, medical reimbursements, and wellness centers for all.')}</p>
                <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                  {t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span>
                </span>
              </Link>
            </div>
            {showAllCategories && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mt-gutter">
                {/* Housing */}
                <Link
                  href="/schemes?category=Housing"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-orange-100 text-orange-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">home</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_housing_title', 'Housing')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_housing_desc', 'Financial assistance and subsidies for housing projects and home loans.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
                {/* Pension */}
                <Link
                  href="/schemes?category=Pension"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">account_balance</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_pension_title', 'Pensions')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_pension_desc', 'Social security for senior citizens, widows, and persons with disabilities.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
                {/* Finance */}
                <Link
                  href="/schemes?category=Finance"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">currency_rupee</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_finance_title', 'Finance & Business')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_finance_desc', 'Loans, credit facilities, and financial support for small businesses.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
                {/* Employment */}
                <Link
                  href="/schemes?category=Employment"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">work</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_employment_title', 'Employment')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_employment_desc', 'Skill development, training, and job placement assistance programs.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
                {/* Disability */}
                <Link
                  href="/schemes?category=Disability"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">accessible</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_disability_title', 'Disability')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_disability_desc', 'Special aids, accessibility equipment, and grants for disabled citizens.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
                {/* Other */}
                <Link
                  href="/schemes?category=Other"
                  className="glass-card group p-6 rounded-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer block"
                >
                  <div className="w-14 h-14 bg-gray-100 text-gray-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">category</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">{t('home.cat_other_title', 'Other Schemes')}</h3>
                  <p className="text-on-surface-variant mb-6 text-sm">{t('home.cat_other_desc', 'Miscellaneous programs covering tribal welfare, culture, and sports.')}</p>
                  <span className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all">{t('home.browse', 'Browse')} <span className="material-symbols-outlined">arrow_right_alt</span></span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Featured AI Card */}
        <section className="px-margin-mobile md:px-margin-desktop py-stack-lg">
          <div className="max-w-[1280px] mx-auto bg-primary rounded-[2.5rem] p-8 md:p-16 text-on-primary flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="relative z-10 md:w-1/2">
              <span className="bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-label-md mb-6 inline-block uppercase tracking-wider font-bold">
                {t('ai_feature.badge', 'New Feature')}
              </span>
              <h2 className="font-display-lg text-display-lg mb-6">{t('ai_feature.title', 'Unsure where to start? Let AI guide you.')}</h2>
              <p className="text-on-primary-container text-lg mb-10 opacity-90">
                {t('ai_feature.desc', 'Our AI assistant analyzes your profile—age, occupation, income—to match you with exactly what you\'re eligible for in seconds.')}
              </p>
              <Link href="/eligibility-check" className="bg-white text-primary font-button-text px-10 py-5 rounded-2xl flex items-center justify-center max-w-xs gap-3 hover:bg-surface-variant transition-all ai-glow">
                <span className="material-symbols-outlined">smart_toy</span>
                {t('ai_feature.btn', 'Start AI Eligibility Check')}
              </Link>
            </div>
            <div className="md:w-1/2 relative">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-xl flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary-fixed">face</span>
                    <div className="space-y-2 w-full">
                      <div className="h-4 bg-white/20 rounded-full w-3/4"></div>
                      <div className="h-4 bg-white/10 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div className="bg-secondary-container/20 p-4 rounded-xl flex items-start gap-4 translate-x-4">
                    <span className="material-symbols-outlined text-secondary-fixed">auto_awesome</span>
                    <div className="space-y-2 w-full">
                      <div className="h-4 bg-secondary-fixed/30 rounded-full w-full"></div>
                      <div className="h-4 bg-secondary-fixed/20 rounded-full w-5/6"></div>
                      <div className="h-10 bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center rounded-lg font-bold text-sm">
                        {t('ai_feature.view_matches', 'View Top 3 Matches')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Ambient Light */}
              <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-white/20 blur-[120px] rounded-full"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-highest mt-stack-lg border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-stack-lg w-full max-w-[1280px] mx-auto">
          <div className="col-span-1 md:col-span-1">
            <span className="font-headline-md text-headline-md font-bold text-primary mb-4 block">{t('app.name', 'JanSevak')}</span>
            <p className="text-on-surface-variant text-sm mb-6">
              {t('footer.desc', 'The definitive portal for citizen empowerment through digital access to government benefits and information.')}
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-lg">social_leaderboard</span>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-lg">crossword</span>
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">{t('footer.quick_links', 'Quick Links')}</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/schemes?category=Agriculture" className="text-on-surface-variant hover:text-primary hover:underline transition-all">{t('home.cat_farmer_title', 'Farmer Welfare')}</Link>
              </li>
              <li>
                <Link href="/schemes?category=Scholarship" className="text-on-surface-variant hover:text-primary hover:underline transition-all">{t('home.cat_scholarship_title', 'Student Scholarships')}</Link>
              </li>
              <li>
                <Link href="/schemes?category=Pension" className="text-on-surface-variant hover:text-primary hover:underline transition-all">Senior Citizen Benefits</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">{t('footer.support', 'Support')}</h4>
            <ul className="space-y-4">
              <li>
                <Link href="https://112.gov.in/" target="_blank" className="text-on-surface-variant hover:text-primary hover:underline transition-all">Emergency Contact</Link>
              </li>
              <li>
                <Link href="#" className="text-on-surface-variant hover:text-primary hover:underline transition-all">Privacy Policy</Link>
              </li>
              <li>
                <Link href="https://pgportal.gov.in/" target="_blank" className="text-on-surface-variant hover:text-primary hover:underline transition-all">Help Center</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-6">{t('footer.stay_updated', 'Stay Updated')}</h4>
            <p className="text-sm text-on-surface-variant mb-4">{t('footer.subscribe_desc', 'Subscribe to get notifications about new schemes.')}</p>
            <div className="flex gap-2">
              <input
                className="bg-white border-outline-variant rounded-lg flex-1 text-sm focus:ring-primary focus:border-primary"
                placeholder={t('footer.email_placeholder', 'Email Address')}
                type="email"
              />
              <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm">{t('footer.join', 'Join')}</button>
            </div>
          </div>
        </div>
        <div className="border-t border-outline-variant py-6 text-center">
          <p className="text-label-md text-on-surface-variant px-4">
            {t('footer.copyright', '© 2024 JanSevak Portal - Government of India | Digital India Initiative')}
          </p>
        </div>
      </footer>

    </div>
  );
}
