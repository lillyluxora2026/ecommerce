'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getCustomerProfileState, saveCustomerProfile } from '@/lib/api/customer';
import { useUserStore } from '@/store/userStore';
import { useCartStore } from '@/store/cartStore';
import type { User } from '@supabase/supabase-js';
import { X } from 'lucide-react';

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, setUser, setSession, user } = useUserStore();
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
  const { syncCart } = useCartStore();
  const redirectPath = searchParams?.get('redirect') || '/profile';

  // Automatically close modal if user opens it but is already fully authenticated
  useEffect(() => {
    if (user && authModalOpen && step === 'email') {
      setAuthModalOpen(false);
    }
  }, [user, authModalOpen, setAuthModalOpen, step]);

  if (!authModalOpen) return null;

  const handleClose = () => {
    setAuthModalOpen(false);
    // Reset state on close
    setTimeout(() => {
      setEmail('');
      setOtp('');
      setStep('email');
      setError(null);
    }, 300);
  };

  const completeSignIn = async (verifiedUser: User, shouldSyncCart = true) => {
    const profile = await getCustomerProfileState(verifiedUser);

    if (profile.needsOnboarding) {
      setVerifiedUser(verifiedUser);
      setFullName(profile.fullName);
      setPhone(profile.phone);
      setStep('profile');
      return;
    }

    if (shouldSyncCart) {
      await syncCart(verifiedUser);
    }

    handleClose();
    if (redirectPath === '/profile') {
      router.push(redirectPath);
    } else {
      router.refresh(); // just refresh the page they are on if they were just browsing
    }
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#271D1E]/55 backdrop-blur-sm animate-in fade-in px-4">
      <div className="w-full max-w-md rounded-2xl bg-[#F9F7F0] border border-[#B99A64]/50 flex flex-col animate-in zoom-in-95 duration-200 relative shadow-2xl p-8 md:p-10">

        <button
          type="button"
          aria-label="Close sign in dialog"
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-[#5D4A4B] hover:text-[#863D46] hover:bg-[#E8D7CC]/60 transition-colors rounded-full"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#863D46] mb-1.5">
          Lily Luxora Account
        </span>
        <h2 className="text-3xl font-heading font-normal mb-2 tracking-wide text-[#271D1E]">Welcome Back</h2>
        <p className="text-xs sm:text-sm font-sans text-[#5D4A4B] mb-7 leading-relaxed">
          {step === 'email'
            ? 'Enter your email to sign in or create an account.'
            : step === 'otp'
              ? `Enter the ${otpLength}-digit code sent to ${email}`
              : 'Finish your account setup with your full name and phone number.'}
        </p>

        {error && (
          <div className="rounded-xl bg-[#FDF2F2] border border-[#F5C2C2] text-[#863D46] px-4 py-3 mb-6 text-xs font-sans">
            {error}
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#561E26] font-sans">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                required
                className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-sm font-sans text-[#271D1E] placeholder:text-[#7D686A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-sm disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Login Code'}
            </button>
          </form>
        ) : step === 'otp' ? (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#561E26] font-sans">Verification Code</label>
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, otpLength))}
                placeholder={'0'.repeat(otpLength)}
                maxLength={otpLength}
                required
                className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-2xl font-sans tracking-[0.35em] text-center text-[#271D1E] placeholder:text-[#7D686A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || otp.trim().length < otpLength}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-sm disabled:opacity-50"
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
                className="text-[#5D4A4B] hover:text-[#271D1E] text-xs font-sans transition-colors py-1"
              >
                Back to email entry
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void requestOtp()}
                className="text-[#863D46] hover:text-[#561E26] text-xs font-sans font-semibold transition-colors py-1 disabled:opacity-50"
              >
                Resend code
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCompleteProfile} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#561E26] font-sans">Verified Email</label>
              <input
                type="email"
                value={email}
                disabled
                className="w-full bg-[#E8D7CC]/50 border border-[#B99A64]/45 rounded-xl px-4 py-2.5 text-sm font-sans text-[#5D4A4B]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#561E26] font-sans">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                required
                className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-sm font-sans text-[#271D1E] placeholder:text-[#7D686A]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#561E26] font-sans">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                required
                className="w-full bg-white border border-[#B99A64]/60 rounded-xl px-4 py-3 outline-none focus:border-[#863D46] transition-colors text-sm font-sans text-[#271D1E] placeholder:text-[#7D686A]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !fullName.trim() || !phone.trim()}
              className="w-full rounded-full bg-[#863D46] hover:bg-[#561E26] text-[#F9F7F0] py-3.5 text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-sm disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Continue'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
