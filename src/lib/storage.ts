import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import { ActiveSession, ContactInquiry, PortfolioData, StoredUser } from '../types/portfolio';

const KEYS = {
  portfolio: 'ananya_portfolio_data_v1',
  inquiries: 'ananya_contact_inquiries_v1',
  users: 'ananya_portfolio_users_v1',
  session: 'ananya_portfolio_session_v1',
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function userPortfolioKey(userId: string): string {
  return `portfolio_user_data_v1_${userId}`;
}

function formatDobDisplay(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

function getInitials(firstName: string, lastName: string): string {
  const f = firstName.trim().charAt(0);
  const l = lastName.trim().charAt(0);
  const combined = `${f}${l}`.toUpperCase();
  return combined || 'CV';
}

export function createBlankPortfolioFromUser(user: {
  firstName: string;
  lastName: string;
  email: string;
  countryCode?: string;
  phone?: string;
  dob?: string;
  gender?: string;
}): PortfolioData {
  const fullName = `${user.firstName} ${user.lastName}`.trim();
  const formattedPhone = [user.countryCode?.trim(), user.phone?.trim()].filter(Boolean).join(' ');
  const today = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return {
    fullName,
    displayName: fullName,
    initials: getInitials(user.firstName, user.lastName),
    tagline: '',
    degreeLine: '',
    bioIntro: '',
    careerObjective: '',
    email: user.email,
    phone: formattedPhone,
    location: '',
    shortLocation: '',
    linkedin: '',
    github: '',
    dateOfBirth: formatDobDisplay(user.dob || ''),
    gender: user.gender || '',
    nationality: '',
    fatherName: '',
    motherName: '',
    languagesKnown: '',
    permanentAddress: '',
    hobbiesNarrative: '',
    declarationPlace: '',
    declarationDate: today,
    declarationText:
      'I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.',
    portraitUrl: '',
    loginBackdropUrl: DEFAULT_PORTFOLIO_DATA.loginBackdropUrl,
    registerBackdropUrl: DEFAULT_PORTFOLIO_DATA.registerBackdropUrl,
    education: [],
    internships: [],
    skills: [],
    resumeTechSkills: [],
    programmingLanguages: [],
    softSkills: [],
    projects: [],
    certifications: [],
    achievements: [],
    hobbiesTags: [],
  };
}

export function createEmptyGuestPortfolio(): PortfolioData {
  return {
    fullName: '',
    displayName: '',
    initials: 'CV',
    tagline: '',
    degreeLine: '',
    bioIntro: '',
    careerObjective: '',
    email: '',
    phone: '',
    location: '',
    shortLocation: '',
    linkedin: '',
    github: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    fatherName: '',
    motherName: '',
    languagesKnown: '',
    permanentAddress: '',
    hobbiesNarrative: '',
    declarationPlace: '',
    declarationDate: '',
    declarationText:
      'I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.',
    portraitUrl: '',
    loginBackdropUrl: DEFAULT_PORTFOLIO_DATA.loginBackdropUrl,
    registerBackdropUrl: DEFAULT_PORTFOLIO_DATA.registerBackdropUrl,
    education: [],
    internships: [],
    skills: [],
    resumeTechSkills: [],
    programmingLanguages: [],
    softSkills: [],
    projects: [],
    certifications: [],
    achievements: [],
    hobbiesTags: [],
  };
}

export function hasSavedPortfolioData(): boolean {
  return window.localStorage.getItem(KEYS.portfolio) !== null;
}

export function hasSavedUserPortfolioData(userId: string): boolean {
  return window.localStorage.getItem(userPortfolioKey(userId)) !== null;
}

export function loadPortfolioData(): PortfolioData {
  const saved = safeParse<Partial<PortfolioData> | null>(
    window.localStorage.getItem(KEYS.portfolio),
    null
  );
  if (!saved) return DEFAULT_PORTFOLIO_DATA;
  return {
    ...DEFAULT_PORTFOLIO_DATA,
    ...saved,
    portraitUrl:
      typeof saved.portraitUrl === 'string'
        ? saved.portraitUrl
        : DEFAULT_PORTFOLIO_DATA.portraitUrl,
    loginBackdropUrl: DEFAULT_PORTFOLIO_DATA.loginBackdropUrl,
    registerBackdropUrl: DEFAULT_PORTFOLIO_DATA.registerBackdropUrl,
  };
}

export function loadUserPortfolioData(session: ActiveSession): PortfolioData {
  const users = loadUsers();
  const userRecord = users.find((u) => u.id === session.userId);
  const starter = createBlankPortfolioFromUser(
    userRecord || {
      firstName: session.firstName,
      lastName: session.lastName,
      email: session.email,
    }
  );

  const saved = safeParse<Partial<PortfolioData> | null>(
    window.localStorage.getItem(userPortfolioKey(session.userId)),
    null
  );
  if (!saved) return starter;

  return {
    ...starter,
    ...saved,
    loginBackdropUrl: DEFAULT_PORTFOLIO_DATA.loginBackdropUrl,
    registerBackdropUrl: DEFAULT_PORTFOLIO_DATA.registerBackdropUrl,
  };
}

export function savePortfolioData(data: PortfolioData): void {
  window.localStorage.setItem(KEYS.portfolio, JSON.stringify(data));
}

export function saveUserPortfolioData(userId: string, data: PortfolioData): void {
  window.localStorage.setItem(userPortfolioKey(userId), JSON.stringify(data));
}

export function resetPortfolioData(): PortfolioData {
  window.localStorage.removeItem(KEYS.portfolio);
  return DEFAULT_PORTFOLIO_DATA;
}

export function resetUserPortfolioData(session: ActiveSession): PortfolioData {
  window.localStorage.removeItem(userPortfolioKey(session.userId));
  return loadUserPortfolioData(session);
}

export function loadInquiries(): ContactInquiry[] {
  return safeParse<ContactInquiry[]>(window.localStorage.getItem(KEYS.inquiries), []);
}

export function saveInquiry(inquiry: Omit<ContactInquiry, 'id' | 'submittedAt'>): ContactInquiry {
  const existing = loadInquiries();
  const next: ContactInquiry = {
    ...inquiry,
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    submittedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(KEYS.inquiries, JSON.stringify([next, ...existing]));
  return next;
}

export function deleteInquiry(id: string): ContactInquiry[] {
  const updated = loadInquiries().filter((item) => item.id !== id);
  window.localStorage.setItem(KEYS.inquiries, JSON.stringify(updated));
  return updated;
}

function generateSalt(): string {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function loadUsers(): StoredUser[] {
  return safeParse<StoredUser[]>(window.localStorage.getItem(KEYS.users), []);
}

export async function registerUser(input: {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  password: string;
  dob: string;
  gender: string;
}): Promise<{ ok: true; user: StoredUser } | { ok: false; error: string }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = loadUsers();
  if (users.some((u) => u.email === normalizedEmail)) {
    return {
      ok: false,
      error: 'An account with this email address already exists. Please sign in instead.',
    };
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(input.password, salt);
  const user: StoredUser = {
    id: `usr_${Date.now()}`,
    firstName: input.firstName.trim(),
    lastName: input.lastName.trim(),
    email: normalizedEmail,
    countryCode: input.countryCode.trim() || '+91',
    phone: input.phone.trim(),
    dob: input.dob,
    gender: input.gender,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  window.localStorage.setItem(KEYS.users, JSON.stringify([...users, user]));
  // Initialize this user's own blank portfolio workspace immediately with their registered details
  saveUserPortfolioData(user.id, createBlankPortfolioFromUser(user));
  return { ok: true, user };
}

export async function authenticateUser(
  email: string,
  password: string,
  remember: boolean
): Promise<{ ok: true; session: ActiveSession } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const users = loadUsers();
  const found = users.find((u) => u.email === normalizedEmail);

  if (!found) {
    return {
      ok: false,
      error: 'No account found for that email address. Create an account to sign in.',
    };
  }

  const candidateHash = await hashPassword(password, found.salt);
  if (candidateHash !== found.passwordHash) {
    return {
      ok: false,
      error: 'Incorrect password. Please double-check your password and try again.',
    };
  }

  const session: ActiveSession = {
    userId: found.id,
    firstName: found.firstName,
    lastName: found.lastName,
    email: found.email,
    remember,
  };

  if (remember) {
    window.localStorage.setItem(KEYS.session, JSON.stringify(session));
    window.sessionStorage.removeItem(KEYS.session);
  } else {
    window.sessionStorage.setItem(KEYS.session, JSON.stringify(session));
    window.localStorage.removeItem(KEYS.session);
  }

  return { ok: true, session };
}

export function loadActiveSession(): ActiveSession | null {
  return (
    safeParse<ActiveSession | null>(window.sessionStorage.getItem(KEYS.session), null) ||
    safeParse<ActiveSession | null>(window.localStorage.getItem(KEYS.session), null)
  );
}

export function clearActiveSession(): void {
  window.localStorage.removeItem(KEYS.session);
  window.sessionStorage.removeItem(KEYS.session);
}

export function downloadResumeText(data: PortfolioData): void {
  const internships = data.internships ?? [];
  const allSkills = Array.from(
    new Set([
      ...data.softSkills,
      ...data.resumeTechSkills,
      ...data.programmingLanguages.map((l) => l.name),
    ])
  ).filter(Boolean);
  const spokenLanguages = data.languagesKnown
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const lines = [
    (data.fullName || data.displayName).toUpperCase(),
    data.tagline,
    [data.phone, data.email, data.location].filter(Boolean).join(' | '),
    [data.linkedin && `LinkedIn: ${data.linkedin}`, data.github && `GitHub: ${data.github}`]
      .filter(Boolean)
      .join(' | '),
    '',
    'PROFESSIONAL SUMMARY',
    data.careerObjective,
    '',
    'EDUCATION',
    ...data.education.map((e) => `- ${e.qualification} | ${e.institution} | ${e.year} | ${e.score}`),
    '',
    ...(internships.length > 0
      ? [
          'INTERNSHIPS',
          ...internships.map(
            (i) =>
              `- ${i.role}${i.company ? ` | ${i.company}` : ''}${i.period ? ` (${i.period})` : ''}\n${i.highlights.map((h) => `  * ${h}`).join('\n')}`
          ),
          '',
        ]
      : []),
    'PROJECTS',
    ...data.projects.map(
      (p) =>
        `- ${p.title}${p.year ? ` (${p.year})` : ''}\n  ${p.detailedDescription}${p.stack ? `\n  Tools Used: ${p.stack}` : ''}`
    ),
    '',
    'SKILLS',
    allSkills.join(', '),
    '',
    ...(spokenLanguages.length > 0 ? ['LANGUAGES', spokenLanguages.join(', '), ''] : []),
    'CERTIFICATIONS',
    ...data.certifications.map((c) => `- ${c}`),
    '',
    'ACHIEVEMENTS & ACTIVITIES',
    ...data.achievements.map((a) => `- ${a}`),
    '',
    'PERSONAL DETAILS',
    ...(data.dateOfBirth ? [`Date of Birth: ${data.dateOfBirth}`] : []),
    ...(data.nationality ? [`Nationality: ${data.nationality}`] : []),
    ...(data.permanentAddress || data.location
      ? [`Address: ${data.permanentAddress || data.location}`]
      : []),
    '',
    'DECLARATION',
    data.declarationText,
    `Place: ${data.declarationPlace || data.shortLocation || data.location || ''}`,
    `Date: ${data.declarationDate || ''}`,
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  const safeFile = (data.displayName || data.fullName || 'Resume').replace(/\s+/g, '_');
  anchor.download = `${safeFile}_Resume.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
