'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getCustomerProfileState, saveCustomerProfile } from '@/lib/api/customer';
import { useUserStore } from '@/store/userStore';
import { useCartStore } from '@/store/cartStore';
import type { User } from '@supabase/supabase-js';

function AuthPageFallback() {
  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen flex flex-col justify-center items-center py-24 px-4">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 border border-[#B99A64]/45 text-center shadow-sm">
        <p className="text-sm font-sans text-[#5D4A4B] animate-pulse">Loading sign in...</p>
      </div>
    </main>
  );
}

function AuthPageContent() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpLength, setOtpLength] = useState(8);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'profile'>('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verifiedUser, setVerifiedUser] = useState<User | null>(null);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, setSession } = useUserStore();
  const { syncCart } = useCartStore();
  const redirectPath = searchParams.get('redirect') || '/profile';

  useEffect(() => {
    let cancelled = false;

    const resumeAuthenticatedUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user || cancelled) return;

      const profile = await getCustomerProfileState(session.user);
      if (cancelled) return;

      setUser(session.user);
      setSession(session);
      setEmail(session.user.email ?? '');

      if (profile.needsOnboarding) {
        setVerifiedUser(session.user);
        setFullName(profile.fullName);
        setPhone(profile.phone);
        setStep('profile');
        return;
      }

      router.replace(redirectPath);
    };

    void resumeAuthenticatedUser();

    return () => {
      cancelled = true;
    };
  }, [redirectPath, router, setSession, setUser]);

  const completeSignIn = async (user: User, shouldSyncCart = true) => {
    const profile = await getCustomerProfileState(user);

    if (profile.needsOnboarding) {
      setVerifiedUser(user);
      setFullName(profile.fullName);
      setPhone(profile.phone);
      setStep('profile');
      return;
    }

    if (shouldSyncCart) {
      await syncCart(user);
    }

    router.push(redirectPath);
  };

  const requestOtp = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        otpLength?: number;
      } | null;

      if (!response.ok) {
        throw new Error(payload?.error || 'Failed to send login code.');
      }

      if (typeof payload?.otpLength === 'number' && payload.otpLength >= 6) {
        setOtpLength(payload.otpLength);
      }

      setOtp('');
      setStep('otp');
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to send login code.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await requestOtp();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: otp.trim(),
        type: 'email',
      });
      
      if (error) throw error;
      
      setUser(data.user);
      setSession(data.session);
      
      if (data.user) {
        await completeSignIn(data.user);
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Invalid OTP.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!verifiedUser) {
      setError('Please verify your email again.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await saveCustomerProfile(verifiedUser, { fullName, phone });
      await completeSignIn(verifiedUser);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to save your profile.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-[#F9F7F0] text-[#271D1E] min-h-screen flex flex-col justify-center items-center py-20 px-4">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 sm:p-10 border border-[#B99A64]/50 relative shadow-md">
        <span className="text-[#863D46] uppercase tracking-[0.22em] text-xs font-sans font-semibold block mb-2 text-center">
          Lily Luxora Account
        </span>
        <h1 className="text-2xl sm:text-3xl font-heading tracking-tight text-[#271D1E] text-center mb-2">
          {step === 'profile' ? 'Complete Your Profile' : 'Sign In to Lily Luxora'}
        </h1>
        <p className="text-xs sm:text-sm font-sans text-[#5D4A4B] text-center mb-8 leading-relaxed">
          {step === 'email'
            ? 'Enter your email address to receive a secure passwordless sign-in code.'
            : step === 'otp'
              ? `Enter the ${otpLength}-digit verification code sent to ${email}`
              : 'Complete your profile details to easily manage your orders and shipping addresses.'}
        </p>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 text-red-800 p-3 mb-6 text-xs font-sans">
            {error}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#271D1E] font-sans">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl bg-white border border-[#B99A64]/55 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-[#271D1E] outline-none focus:border-[#863D46] transition-colors placeholder:text-[#7D686A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 px-6 font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-50 shadow-sm"
            >
              {loading ? 'Sending code...' : 'Send Login Code'}
            </button>
          </form>
        ) : step === 'otp' ? (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#271D1E] font-sans text-center block">Verification Code</label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, otpLength))}
                placeholder={'0'.repeat(otpLength)}
                maxLength={otpLength}
                required
                className="w-full rounded-xl bg-white border border-[#B99A64]/55 px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-2xl tracking-[0.3em] text-center font-sans font-semibold text-[#271D1E]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || otp.trim().length < otpLength}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 px-6 font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-50 shadow-sm"
            >
              {loading ? 'Verifying...' : 'Sign In'}
            </button>
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  setOtp('');
                  setError(null);
                  setStep('email');
                }}
                className="text-[#5D4A4B] hover:text-[#863D46] text-xs font-sans font-medium transition-colors py-2"
              >
                ← Back to email entry
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void requestOtp()}
                className="text-[#863D46] hover:text-[#561E26] text-xs font-sans font-semibold transition-colors py-2 disabled:opacity-50"
              >
                Resend code
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCompleteProfile} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#271D1E] font-sans">Verified Email</label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full rounded-xl bg-[#E8D7CC]/45 border border-[#B99A64]/40 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-[#5D4A4B]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#271D1E] font-sans">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                required
                className="w-full rounded-xl bg-white border border-[#B99A64]/55 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-[#271D1E] outline-none focus:border-[#863D46] transition-colors placeholder:text-[#7D686A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#271D1E] font-sans">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                required
                className="w-full rounded-xl bg-white border border-[#B99A64]/55 px-3.5 py-2.5 text-xs sm:text-sm font-sans text-[#271D1E] outline-none focus:border-[#863D46] transition-colors placeholder:text-[#7D686A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !fullName.trim() || !phone.trim()}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 px-6 font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-50 shadow-sm"
            >
              {loading ? 'Saving...' : 'Complete Profile'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<AuthPageFallback />}>
      <AuthPageContent />
    </Suspense>
  );
}
