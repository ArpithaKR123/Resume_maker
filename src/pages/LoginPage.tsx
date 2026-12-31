import { FormEvent, useState } from 'react';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { ActiveSession, PageRoute, PortfolioData } from '../types/portfolio';
import { authenticateUser } from '../lib/storage';
import { CosmicAuthLayout } from '../components/CosmicAuthLayout';

interface LoginPageProps {
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
  onSignedIn: (session: ActiveSession) => void;
}

export function LoginPage({ onNavigate, onSignedIn }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [signedInOk, setSignedInOk] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!emailValid || !password) {
      setSignedInOk(false);
      setError('Please enter a valid email address and password.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const result = await authenticateUser(trimmedEmail, password, remember);
      if (!result.ok) {
        setSignedInOk(false);
        setError(result.error);
        return;
      }

      setSignedInOk(true);
      onSignedIn(result.session);
      window.setTimeout(() => onNavigate('home'), 650);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CosmicAuthLayout mode="login" onNavigate={onNavigate}>
      <div className="flex flex-col gap-1.5">
        <h1 className="font-headline text-[30px] sm:text-[34px] font-extrabold uppercase tracking-wide text-light-on-surface leading-tight">
          SIGN IN
        </h1>
        <p className="text-xs font-semibold text-light-on-surface-variant">
          Sign in with Email and Password
        </p>
      </div>

      {signedInOk && (
        <div
          role="status"
          className="rounded-md bg-light-primary-container border border-soft-pink-border p-3 flex items-center gap-2.5 text-light-on-primary-container"
        >
          <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <p className="text-xs font-medium">
            Signed in successfully! Redirecting to your portfolio...
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <input
          type="email"
          required
          aria-label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          inputMode="email"
          autoComplete="email"
          className="w-full rounded-[4px] border border-light-outline-variant bg-[#fffafc] px-4 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
        />

        <div className="relative flex items-center">
          <input
            type={showPassword ? 'text' : 'password'}
            required
            aria-label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            placeholder="Password"
            className="w-full rounded-[4px] border border-light-outline-variant bg-[#fffafc] pl-4 pr-11 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label="Toggle password visibility"
            className="absolute right-3.5 text-light-on-surface-variant hover:text-light-primary inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer text-light-on-surface-variant hover:text-light-on-surface">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="rounded-sm border-light-outline accent-light-primary w-3.5 h-3.5"
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-semibold text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-error">
            {error}
          </p>
        )}

        <div className="pt-1 flex justify-center">
          <button
            type="submit"
            disabled={submitting}
            className="min-w-[148px] px-8 py-2.5 rounded-tl-2xl rounded-tr-sm rounded-br-sm rounded-bl-sm bg-light-primary-container border-2 border-light-primary text-light-primary text-sm font-bold hover:bg-light-primary hover:text-white transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {submitting ? 'Signing In...' : 'Login'}
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-3 pt-2">
        <div className="flex flex-col items-center gap-1 text-[11px] font-semibold text-light-on-surface-variant">
          <span>Or</span>
          <span>create a new portfolio account</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('register')}
          className="w-full py-2.5 px-4 rounded-[4px] bg-[linear-gradient(90deg,#a50065_0%,#65004f_100%)] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-sm"
        >
          SIGN UP WITH EMAIL
        </button>

        <p className="text-[11px] text-light-on-surface-variant text-center leading-relaxed pt-1">
          Your account stays stored privately in this browser session.
        </p>
      </div>
    </CosmicAuthLayout>
  );
}
