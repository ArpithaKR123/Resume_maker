import { FormEvent, useState } from 'react';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { PageRoute, PortfolioData } from '../types/portfolio';
import { registerUser } from '../lib/storage';
import { CosmicAuthLayout } from '../components/CosmicAuthLayout';

interface RegisterPageProps {
  data: PortfolioData;
  onNavigate: (route: PageRoute) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Female');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !emailValid ||
      !phone.trim() ||
      password.length < 8 ||
      password !== confirmPassword
    ) {
      setSuccess(false);
      setError(
        'Please complete all fields, use a valid email, and ensure passwords match (min 8 characters).'
      );
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const result = await registerUser({
        firstName,
        lastName,
        email,
        countryCode,
        phone,
        password,
        dob,
        gender,
      });

      if (!result.ok) {
        setSuccess(false);
        setError(result.error);
        return;
      }

      setSuccess(true);
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setPassword('');
      setConfirmPassword('');
      setDob('');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-[4px] border border-light-outline-variant bg-[#fffafc] px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors';

  return (
    <CosmicAuthLayout mode="register" onNavigate={onNavigate}>
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-[28px] sm:text-[32px] font-extrabold uppercase tracking-wide text-light-on-surface leading-tight">
          SIGN UP
        </h1>
        <p className="text-xs font-semibold text-light-on-surface-variant">
          Create your account to build your resume &amp; bio-data
        </p>
      </div>

      {success && (
        <div
          role="status"
          className="rounded-md bg-light-primary-container border border-soft-pink-border p-3 flex flex-wrap items-center justify-between gap-2 text-light-on-primary-container"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            Account created successfully!
          </span>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="text-xs font-bold text-light-primary underline underline-offset-4 hover:text-light-secondary cursor-pointer"
          >
            Go to Sign In
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            aria-label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
            className={inputClass}
          />
          <input
            type="text"
            required
            aria-label="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
            className={inputClass}
          />
        </div>

        <input
          type="email"
          required
          aria-label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          inputMode="email"
          autoComplete="email"
          className={inputClass}
        />

        <div className="grid grid-cols-12 gap-2">
          <input
            type="text"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            aria-label="Country code"
            className="col-span-3 rounded-[4px] border border-light-outline-variant bg-light-surface-container px-2 py-2.5 text-center font-mono text-[13px] text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors tabular-nums"
          />
          <input
            type="tel"
            required
            aria-label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            inputMode="numeric"
            className={`col-span-9 tabular-nums ${inputClass}`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              aria-label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="Password"
              className="w-full rounded-[4px] border border-light-outline-variant bg-[#fffafc] pl-3.5 pr-10 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label="Toggle password visibility"
              className="absolute right-3 text-light-on-surface-variant hover:text-light-primary inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <input
            type={showPassword ? 'text' : 'password'}
            required
            aria-label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            placeholder="Confirm password"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <input
            type="date"
            required
            aria-label="Date of Birth"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="sm:col-span-5 rounded-[4px] border border-light-outline-variant bg-[#fffafc] px-3 py-2 text-xs text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors tabular-nums"
          />
          <fieldset className="sm:col-span-7 flex flex-wrap items-center gap-3 text-xs text-light-on-surface">
            <legend className="sr-only">Gender</legend>
            {['Female', 'Male', 'Other'].map((option) => (
              <label key={option} className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={gender === option}
                  onChange={() => setGender(option)}
                  className="accent-light-primary w-3.5 h-3.5"
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <span className="text-[11px] text-light-on-surface-variant">
          Password must be at least 8 characters long.
        </span>

        {error && (
          <p role="alert" className="text-xs font-semibold text-error">
            {error}
          </p>
        )}

        <div className="pt-1 flex justify-center">
          <button
            type="submit"
            disabled={submitting}
            className="min-w-[164px] px-8 py-2.5 rounded-tl-2xl rounded-tr-sm rounded-br-sm rounded-bl-sm bg-light-primary-container border-2 border-light-primary text-light-primary text-sm font-bold hover:bg-light-primary hover:text-white transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            {submitting ? 'Creating...' : 'Create Account'}
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-center justify-center text-[11px] font-semibold text-light-on-surface-variant">
          <span>Already have an account?</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="w-full py-2.5 px-4 rounded-[4px] bg-[linear-gradient(90deg,#a50065_0%,#65004f_100%)] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-sm"
        >
          GO TO SIGN IN
        </button>
      </div>
    </CosmicAuthLayout>
  );
}
