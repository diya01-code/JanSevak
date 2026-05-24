"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Link from "next/link";

type LoginFormData = {
  fullName?: string;
  mobile?: string;
  email?: string;
  password?: string;
  otp?: string;
};

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<"otp" | "password">("otp");
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch, setError } = useForm<LoginFormData>();
  const mobileValue = watch("mobile");

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);

    if (loginMethod === "otp") {
      if (data.otp !== "123456") {
        setIsLoading(false);
        setError("otp", { type: "manual", message: "Invalid OTP. Use 123456 for demo." });
        return;
      }
    } else {
      if (!data.email || !data.password || data.password.length < 6) {
        setIsLoading(false);
        alert("Invalid email or password. Password must be at least 6 characters.");
        return;
      }
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('jansevak_user', JSON.stringify({
        fullName: data.fullName || 'Ramesh Kumar',
        age: 32,
        income: 450000,
        state: 'Uttar Pradesh',
        gender: 'Male',
        employment: 'Farmer',
        education: 'Secondary (Class 9-10)',
        casteCategory: 'OBC',
        bplCard: false,
        isDisabled: false,
        isWidow: false
      }));
      router.push("/dashboard");
    }, 1500);
  };

  const handleSendOtp = () => {
    if (mobileValue && mobileValue.length === 10) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setOtpSent(true);
        alert("Mock OTP sent for demo: 123456");
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ornaments matching JanSevak theme */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[40%] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

      {/* Language Selector Top Right */}
      <div className="absolute top-6 right-6 z-50">
        <LanguageSwitcher />
      </div>

      {/* Main Login Card */}
      <div className="glass-card w-full max-w-md rounded-3xl p-8 shadow-2xl relative z-10 border border-outline-variant/50">
        {/* Logo & Tagline */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
            <span className="material-symbols-outlined text-4xl">account_balance</span>
          </div>
          <h1 className="font-headline-lg text-3xl font-bold text-on-surface mb-1">
            {t('app.name', 'JanSevak')}
          </h1>
          <p className="text-on-surface-variant text-sm font-medium">
            {t('app.tagline', 'Your Government, Your Rights')}
          </p>
        </div>

        {/* Welcome Text */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-on-surface mb-2">
            {t('login.title', 'Welcome Back! 👋')}
          </h2>
          <p className="text-on-surface-variant text-sm">
            {t('login.subtitle', 'Login to check schemes you are eligible for')}
          </p>
        </div>

        {/* Login Method Tabs */}
        <div className="flex bg-surface-container rounded-xl p-1 mb-8">
          <button
            type="button"
            onClick={() => setLoginMethod("otp")}
            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
              loginMethod === "otp"
                ? "bg-surface shadow text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {t('login.tab_otp', 'OTP Login')}
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod("password")}
            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
              loginMethod === "password"
                ? "bg-surface shadow text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {t('login.tab_password', 'Password Login')}
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name Field */}
          <div>
            <label className="block text-sm font-bold text-on-surface mb-2">
              {t('login.fullname_label', 'Full Name')}
            </label>
            <div className="flex items-center">
              <span className="bg-surface-container border border-outline-variant rounded-l-xl px-4 py-3.5 text-on-surface-variant font-medium h-[52px] flex items-center border-r-0">
                <span className="material-symbols-outlined">person</span>
              </span>
              <input
                type="text"
                {...register("fullName", { required: true })}
                placeholder={t('login.fullname_placeholder', 'Enter your full name')}
                className="flex-1 bg-surface border border-outline-variant rounded-r-xl px-4 py-3.5 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-[52px]"
              />
            </div>
            {errors.fullName && <span className="text-error text-xs mt-1 block">{t('errors.required_field', 'This field is required')}</span>}
          </div>

          {/* OTP Flow */}
          {loginMethod === "otp" && (
            <>
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">
                  {t('login.mobile_label', 'Mobile Number')}
                </label>
                <div className="flex items-center">
                  <span className="bg-surface-container border border-outline-variant rounded-l-xl px-4 py-3.5 text-on-surface-variant font-medium h-[52px] flex items-center border-r-0">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    {...register("mobile", { required: true, minLength: 10, maxLength: 10 })}
                    placeholder={t('login.mobile_placeholder', 'Enter 10-digit mobile number')}
                    className="flex-1 bg-surface border border-outline-variant rounded-r-xl px-4 py-3.5 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-[52px]"
                  />
                </div>
                {errors.mobile && <span className="text-error text-xs mt-1 block">{t('errors.invalid_mobile')}</span>}
              </div>

              {otpSent && (
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2">
                    {t('login.otp_label', 'OTP')}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    {...register("otp", { required: true, minLength: 6, maxLength: 6 })}
                    placeholder={t('login.otp_placeholder', 'Enter 6-digit OTP')}
                    className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3.5 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-[52px]"
                  />
                  {errors.otp && <span className="text-error text-xs mt-1 block">{t('errors.invalid_otp')}</span>}
                </div>
              )}

              {!otpSent ? (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={isLoading || !mobileValue || mobileValue.length !== 10}
                  className="w-full h-[52px] bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  ) : (
                    t('login.send_otp', 'Send OTP')
                  )}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-[52px] bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  ) : (
                    t('login.login_button', 'Login')
                  )}
                </button>
              )}
            </>
          )}

          {/* Password Flow */}
          {loginMethod === "password" && (
            <>
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">
                  {t('login.email_label', 'Email Address')}
                </label>
                <input
                  type="email"
                  {...register("email", { required: true })}
                  placeholder={t('login.email_placeholder', 'Enter your email')}
                  className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3.5 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-[52px]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-bold text-on-surface">
                    {t('login.password_label', 'Password')}
                  </label>
                  <button type="button" className="text-primary text-sm font-bold hover:underline">
                    {t('login.forgot_password', 'Forgot Password?')}
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password", { required: true })}
                    placeholder={t('login.password_placeholder', 'Enter your password')}
                    className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-3.5 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-[52px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <input type="checkbox" id="remember" className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary" />
                <label htmlFor="remember" className="text-sm text-on-surface-variant">{t('login.remember_me', 'Remember me')}</label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[52px] bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                ) : (
                  t('login.login_button', 'Login')
                )}
              </button>
            </>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-outline-variant flex-1"></div>
            <span className="text-sm font-bold text-on-surface-variant">{t('login.or', 'OR')}</span>
            <div className="h-px bg-outline-variant flex-1"></div>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className="w-full h-[52px] bg-surface border border-outline-variant rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-surface-container transition-all text-on-surface"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-6 h-6" />
            {t('login.login_google', 'Login with Google')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-on-surface-variant text-sm">
            {t('login.no_account', "Don't have an account?")}{" "}
            <Link href="/register" className="text-primary font-bold hover:underline">
              {t('login.register_link', 'Register here')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
