'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithEmail, signUpWithEmail, signInWithGoogle, resetPassword, getSession } from '@/lib/supabase';
import toast from 'react-hot-toast';
import { Eye, EyeOff, FlaskConical, Chrome, ArrowLeft, CheckCircle } from 'lucide-react';

type Mode = 'login' | 'signup' | 'forgot';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/dashboard';
  const errorParam = searchParams.get('error');

  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    getSession().then(s => { if (s) router.replace(nextPath); });
  }, [nextPath, router]);

  useEffect(() => {
    if (errorParam === 'auth_callback_failed') toast.error('Authentication failed. Please try again.');
  }, [errorParam]);

  async function handleSubmit() {
    if (!email) { toast.error('Email is required'); return; }

    if (mode === 'forgot') {
      setLoading(true);
      try {
        await resetPassword(email);
        setForgotSent(true);
        toast.success('Reset link sent! Check your email.');
      } catch (e: any) { toast.error(e?.message || 'Failed to send reset link'); }
      setLoading(false);
      return;
    }

    if (!password) { toast.error('Password is required'); return; }

    if (mode === 'signup') {
      if (!fullName.trim()) { toast.error('Full name is required'); return; }
      if (password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
      if (password !== confirmPw) { toast.error('Passwords do not match'); return; }
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
        toast.success('Welcome back! 🎯');
        router.push(nextPath);
      } else {
        const { user } = await signUpWithEmail(email, password, fullName.trim());
        if (user?.identities?.length === 0) {
          toast.error('This email is already registered. Try signing in.');
        } else {
          toast.success('Account created! Check your email to confirm.');
          setMode('login');
        }
      }
    } catch (e: any) {
      const msg = e?.message || 'Something went wrong';
      if (msg.includes('Invalid login')) toast.error('Invalid email or password');
      else if (msg.includes('Email not confirmed')) toast.error('Please confirm your email first');
      else toast.error(msg);
    }
    setLoading(false);
  }

  async function handleGoogle() {
    try {
      await signInWithGoogle();
    } catch (e: any) { toast.error(e?.message || 'Google sign-in failed'); }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg p-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 border-light-primary dark:border-dark-primary mb-3">
            <FlaskConical className="w-7 h-7 text-light-primary dark:text-dark-primary" />
          </div>
          <h1 className="text-xl font-bold text-light-text dark:text-dark-text">IIT JAM Chemistry 2026</h1>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mt-1">Study Tracker</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }} className="gh-card p-6">

            {/* Back button (forgot mode) */}
            {mode === 'forgot' && (
              <button onClick={() => { setMode('login'); setForgotSent(false); }}
                className="flex items-center gap-1.5 text-xs text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text mb-4 transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to sign in
              </button>
            )}

            <h2 className="text-sm font-semibold text-light-text dark:text-dark-text mb-5 text-center">
              {mode === 'login' ? 'Sign in to your account' : mode === 'signup' ? 'Create an account' : 'Reset your password'}
            </h2>

            {/* Forgot password — success state */}
            {mode === 'forgot' && forgotSent ? (
              <div className="text-center py-4">
                <CheckCircle className="w-10 h-10 text-light-accent-green dark:text-dark-accent-green mx-auto mb-3" />
                <p className="text-sm text-light-text dark:text-dark-text font-medium">Reset link sent!</p>
                <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary mt-1">Check {email} for a password reset link.</p>
              </div>
            ) : (
              <>
                {/* Google button (only login/signup) */}
                {mode !== 'forgot' && (
                  <>
                    <button onClick={handleGoogle}
                      className="btn-gh-secondary w-full justify-center mb-4 py-2 text-sm">
                      <Chrome className="w-4 h-4" /> Continue with Google
                    </button>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex-1 border-t border-light-border dark:border-dark-border" />
                      <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">or</span>
                      <div className="flex-1 border-t border-light-border dark:border-dark-border" />
                    </div>
                  </>
                )}

                <div className="space-y-3">
                  {/* Full name (signup only) */}
                  {mode === 'signup' && (
                    <div>
                      <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">Full name</label>
                      <input className="gh-input" placeholder="Arjun Sharma" value={fullName} onChange={e => setFullName(e.target.value)} />
                    </div>
                  )}

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">Email address</label>
                    <input className="gh-input" type="email" placeholder="you@example.com" value={email}
                      onChange={e => setEmail(e.target.value)} autoComplete="email" />
                  </div>

                  {/* Password */}
                  {mode !== 'forgot' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-medium text-light-text dark:text-dark-text">Password</label>
                        {mode === 'login' && (
                          <button type="button" onClick={() => setMode('forgot')}
                            className="text-xs text-light-primary dark:text-dark-primary hover:underline">
                            Forgot password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input className="gh-input pr-9" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                          value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                          onKeyDown={e => { if (e.key === 'Enter' && mode === 'login') handleSubmit(); }} />
                        <button type="button" onClick={() => setShowPw(!showPw)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text">
                          {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Confirm password (signup only) */}
                  {mode === 'signup' && (
                    <div>
                      <label className="block text-xs font-medium text-light-text dark:text-dark-text mb-1">Confirm password</label>
                      <input className="gh-input" type="password" placeholder="••••••••" value={confirmPw}
                        onChange={e => setConfirmPw(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') handleSubmit(); }} />
                    </div>
                  )}
                </div>

                <button onClick={handleSubmit} disabled={loading}
                  className="btn-gh-primary w-full justify-center mt-4 py-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Please wait…
                    </span>
                  ) : mode === 'login' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
                </button>
              </>
            )}

            {/* Mode switcher */}
            {mode !== 'forgot' && (
              <div className="mt-4 text-center border-t border-light-border dark:border-dark-border pt-4">
                <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                  className="text-xs text-light-primary dark:text-dark-primary hover:underline">
                  {mode === 'login' ? "New here? Create an account →" : "Already have an account? Sign in →"}
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <p className="text-center text-xs text-light-text-secondary dark:text-dark-text-secondary mt-6">
          IIT JAM Chemistry 2026 • Study Tracker
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg" />}>
      <LoginForm />
    </Suspense>
  );
}
