import { ChangeEvent, FormEvent, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  FileSignature,
  FolderCode,
  GraduationCap,
  ImagePlus,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Target,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  EducationEntry,
  InternshipEntry,
  PortfolioData,
  ProgrammingLanguage,
  ProjectItem,
} from '../types/portfolio';

interface ResumeBuilderFormProps {
  existingData: PortfolioData;
  hasCustomResume: boolean;
  isSignedIn?: boolean;
  onSave: (next: PortfolioData) => void;
  onCancel: () => void;
  onResetSample: () => void;
}

interface DraftEducation {
  id: string;
  qualification: string;
  institution: string;
  year: string;
  score: string;
}

interface DraftProject {
  id: string;
  title: string;
  stack: string;
  year: string;
  description: string;
}

interface DraftInternship {
  id: string;
  role: string;
  company: string;
  period: string;
  highlightsText: string;
}

interface DraftLanguage {
  name: string;
  level: string;
}

function emptyEdu(): DraftEducation {
  return {
    id: `edu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    qualification: '',
    institution: '',
    year: '',
    score: '',
  };
}

function emptyInternship(): DraftInternship {
  return {
    id: `int_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    role: '',
    company: '',
    period: '',
    highlightsText: '',
  };
}

function emptyProject(): DraftProject {
  return {
    id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: '',
    stack: '',
    year: '',
    description: '',
  };
}

function computeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ResumeBuilderForm({
  existingData,
  hasCustomResume,
  isSignedIn = false,
  onSave,
  onCancel,
  onResetSample,
}: ResumeBuilderFormProps) {
  // Start completely blank unless the user has already saved their own custom resume.
  const [fullName, setFullName] = useState(hasCustomResume ? existingData.displayName : '');
  const [tagline, setTagline] = useState(hasCustomResume ? existingData.tagline : '');
  const [portraitUrl, setPortraitUrl] = useState(hasCustomResume ? existingData.portraitUrl : '');
  const [email, setEmail] = useState(hasCustomResume ? existingData.email : '');
  const [phone, setPhone] = useState(hasCustomResume ? existingData.phone : '');
  const [location, setLocation] = useState(hasCustomResume ? existingData.location : '');
  const [linkedin, setLinkedin] = useState(hasCustomResume ? existingData.linkedin : '');
  const [github, setGithub] = useState(hasCustomResume ? existingData.github : '');
  const [careerObjective, setCareerObjective] = useState(
    hasCustomResume ? existingData.careerObjective : ''
  );

  const [education, setEducation] = useState<DraftEducation[]>(() =>
    hasCustomResume && existingData.education.length > 0
      ? existingData.education.map((e) => ({
          id: e.id,
          qualification: e.qualification,
          institution: e.institution,
          year: e.year,
          score: e.score,
        }))
      : [emptyEdu()]
  );

  const [internships, setInternships] = useState<DraftInternship[]>(() => {
    const existing = existingData.internships ?? [];
    return hasCustomResume && existing.length > 0
      ? existing.map((item) => ({
          id: item.id,
          role: item.role,
          company: item.company,
          period: item.period,
          highlightsText: item.highlights.join('\n'),
        }))
      : [emptyInternship()];
  });

  const [projects, setProjects] = useState<DraftProject[]>(() =>
    hasCustomResume && existingData.projects.length > 0
      ? existingData.projects.map((p) => ({
          id: p.id,
          title: p.title,
          stack: p.stack,
          year: p.year,
          description: p.detailedDescription,
        }))
      : [emptyProject()]
  );

  const [techSkillsText, setTechSkillsText] = useState(
    hasCustomResume ? existingData.resumeTechSkills.join(', ') : ''
  );

  const [languages, setLanguages] = useState<DraftLanguage[]>(() =>
    hasCustomResume && existingData.programmingLanguages.length > 0
      ? existingData.programmingLanguages.map((l) => ({
          name: l.name,
          level: String(l.level),
        }))
      : [{ name: '', level: '' }]
  );

  const [softSkillsText, setSoftSkillsText] = useState(
    hasCustomResume ? existingData.softSkills.join('\n') : ''
  );
  const [certificationsText, setCertificationsText] = useState(
    hasCustomResume ? existingData.certifications.join('\n') : ''
  );
  const [achievementsText, setAchievementsText] = useState(
    hasCustomResume ? existingData.achievements.join('\n') : ''
  );
  const [hobbiesText, setHobbiesText] = useState(
    hasCustomResume ? existingData.hobbiesTags.join(', ') : ''
  );
  const [languagesKnown, setLanguagesKnown] = useState(
    hasCustomResume ? existingData.languagesKnown : ''
  );
  const [dateOfBirth, setDateOfBirth] = useState(
    hasCustomResume ? existingData.dateOfBirth : ''
  );
  const [nationality, setNationality] = useState(
    hasCustomResume ? existingData.nationality : ''
  );
  const [permanentAddress, setPermanentAddress] = useState(
    hasCustomResume ? existingData.permanentAddress : ''
  );
  const [declarationPlace, setDeclarationPlace] = useState(
    hasCustomResume ? existingData.declarationPlace : ''
  );
  const [declarationDate, setDeclarationDate] = useState(
    hasCustomResume ? existingData.declarationDate : ''
  );

  const [formError, setFormError] = useState('');

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (PNG, JPG, or WebP) for your photo.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFormError('Please choose a profile photo smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPortraitUrl(reader.result);
        setFormError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearAll = () => {
    setFullName('');
    setTagline('');
    setPortraitUrl('');
    setEmail('');
    setPhone('');
    setLocation('');
    setLinkedin('');
    setGithub('');
    setCareerObjective('');
    setEducation([emptyEdu()]);
    setInternships([emptyInternship()]);
    setProjects([emptyProject()]);
    setTechSkillsText('');
    setLanguages([{ name: '', level: '' }]);
    setSoftSkillsText('');
    setCertificationsText('');
    setAchievementsText('');
    setHobbiesText('');
    setLanguagesKnown('');
    setDateOfBirth('');
    setNationality('');
    setPermanentAddress('');
    setDeclarationPlace('');
    setDeclarationDate('');
    setFormError('');
  };

  const updateEdu = (id: string, field: keyof Omit<DraftEducation, 'id'>, value: string) => {
    setEducation((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const updateInternship = (
    id: string,
    field: keyof Omit<DraftInternship, 'id'>,
    value: string
  ) => {
    setInternships((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const updateProject = (id: string, field: keyof Omit<DraftProject, 'id'>, value: string) => {
    setProjects((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const updateLang = (index: number, field: keyof DraftLanguage, value: string) => {
    setLanguages((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [field]: value } : row))
    );
  };

  const splitComma = (text: string) =>
    text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

  const splitLines = (text: string) =>
    text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedEmail = email.trim();

    if (!cleanedName) {
      setFormError('Please enter your full name to build your resume.');
      return;
    }
    if (cleanedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const cleanedEducation: EducationEntry[] = education
      .filter(
        (row) =>
          row.qualification.trim() ||
          row.institution.trim() ||
          row.year.trim() ||
          row.score.trim()
      )
      .map((row) => ({
        id: row.id,
        qualification: row.qualification.trim() || 'Qualification',
        shortQualification: row.qualification.trim() || 'Qualification',
        institution: row.institution.trim(),
        boardDetail: row.institution.trim(),
        year: row.year.trim(),
        yearBioData: row.year.trim(),
        scoreLabel: 'Score',
        score: row.score.trim(),
      }));

    const cleanedInternships: InternshipEntry[] = internships
      .filter(
        (row) =>
          row.role.trim() || row.company.trim() || row.period.trim() || row.highlightsText.trim()
      )
      .map((row) => ({
        id: row.id,
        role: row.role.trim() || 'Intern',
        company: row.company.trim(),
        period: row.period.trim(),
        highlights: splitLines(row.highlightsText),
      }));

    const cleanedProjects: ProjectItem[] = projects
      .filter((row) => row.title.trim() || row.description.trim() || row.stack.trim())
      .map((row) => ({
        id: row.id,
        category: 'Project',
        year: row.year.trim() || new Date().getFullYear().toString(),
        title: row.title.trim() || 'Untitled Project',
        summary: row.description.trim(),
        detailedDescription: row.description.trim(),
        stack: row.stack.trim(),
        highlights: splitLines(row.description),
      }));

    const cleanedLanguages: ProgrammingLanguage[] = languages
      .filter((row) => row.name.trim())
      .map((row) => {
        const parsed = Number.parseInt(row.level, 10);
        const level = Number.isFinite(parsed) ? Math.min(100, Math.max(0, parsed)) : 80;
        return { name: row.name.trim(), level };
      });

    const mergedSkills = [
      ...cleanedLanguages.map((lang, idx) => ({
        id: `lang_${idx}_${lang.name.toLowerCase().replace(/\s+/g, '_')}`,
        name: lang.name,
        level: lang.level,
        category: 'programming' as const,
        barTone: (idx % 2 === 0 ? 'primary' : 'secondary') as 'primary' | 'secondary',
      })),
      ...splitComma(techSkillsText)
        .filter((s) => !cleanedLanguages.some((l) => l.name.toLowerCase() === s.toLowerCase()))
        .map((skillName, idx) => ({
          id: `tech_${idx}_${skillName.toLowerCase().replace(/\s+/g, '_')}`,
          name: skillName,
          level: 85,
          category: 'frontend' as const,
          barTone: (idx % 2 === 0 ? 'secondary' : 'primary') as 'primary' | 'secondary',
        })),
    ];

    const nextPortfolio: PortfolioData = {
      ...existingData,
      fullName: cleanedName,
      displayName: cleanedName,
      initials: computeInitials(cleanedName),
      tagline: tagline.trim(),
      portraitUrl,
      email: cleanedEmail,
      phone: phone.trim(),
      location: location.trim(),
      shortLocation: location.trim(),
      linkedin: linkedin.trim(),
      github: github.trim(),
      careerObjective: careerObjective.trim(),
      education: cleanedEducation,
      internships: cleanedInternships,
      projects: cleanedProjects,
      skills: mergedSkills,
      resumeTechSkills: splitComma(techSkillsText),
      programmingLanguages: cleanedLanguages,
      softSkills: splitLines(softSkillsText),
      certifications: splitLines(certificationsText),
      achievements: splitLines(achievementsText),
      hobbiesTags: splitComma(hobbiesText),
      languagesKnown: languagesKnown.trim(),
      dateOfBirth: dateOfBirth.trim(),
      nationality: nationality.trim(),
      permanentAddress: permanentAddress.trim(),
      declarationPlace: declarationPlace.trim(),
      declarationDate: declarationDate.trim(),
    };

    setFormError('');
    onSave(nextPortfolio);
  };

  const inputClass =
    'w-full rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/75 focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none transition-colors';

  const sectionHeaderClass =
    'flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-primary border-b border-soft-pink-border pb-2';

  return (
    <section className="no-print bg-light-surface rounded-xl border border-soft-pink-border shadow-sm overflow-hidden">
      {/* Editor Header */}
      <div className="bg-light-secondary text-light-on-secondary px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-xl font-bold">Build Your Own Resume</h2>
          <p className="text-xs sm:text-sm text-soft-pink">
            Enter your personal details below. Every section updates your printable CV and download
            file directly.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/22 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear Fields</span>
          </button>
          <button
            type="button"
            onClick={onResetSample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/22 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isSignedIn ? 'Reset Details' : 'Restore Sample'}</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close resume builder"
            className="w-9 h-9 rounded-full bg-white/12 hover:bg-white/22 inline-flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 flex flex-col gap-8" noValidate>
        {/* 1. Personal Identity & Photo */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionHeaderClass}>
            <User className="w-4 h-4" aria-hidden="true" />
            <span>1. Personal Identity &amp; Photo</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <label className="md:col-span-5 flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">
                Full Name <span className="text-error">*</span>
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={inputClass}
              />
            </label>

            <label className="md:col-span-7 flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">
                Professional Headline / Role
              </span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g., B.Tech Student | Full-Stack Developer"
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-primary-container text-light-on-primary-container border border-soft-pink-border text-xs font-semibold hover:bg-soft-pink-border/70 transition-colors cursor-pointer">
              <ImagePlus className="w-4 h-4 text-light-primary" aria-hidden="true" />
              <span>{portraitUrl ? 'Change Profile Photo' : 'Upload Profile Photo'}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
            </label>
            {portraitUrl ? (
              <div className="flex items-center gap-3">
                <img
                  src={portraitUrl}
                  alt="Uploaded profile preview"
                  className="w-10 h-10 rounded-md object-cover object-top border border-light-outline-variant"
                />
                <button
                  type="button"
                  onClick={() => setPortraitUrl('')}
                  className="text-xs font-semibold text-light-on-surface-variant hover:text-error cursor-pointer"
                >
                  Remove photo
                </button>
              </div>
            ) : (
              <span className="text-xs text-light-on-surface-variant">
                Optional headshot (JPG, PNG, or WebP, max 2 MB)
              </span>
            )}
          </div>
        </div>

        {/* 2. Contact Details & Profiles */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionHeaderClass}>
            <User className="w-4 h-4" aria-hidden="true" />
            <span>2. Contact Details &amp; Links</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Phone Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your mobile number"
                className={`${inputClass} tabular-nums`}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">City, State &amp; Country</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Bengaluru, Karnataka, India"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm md:col-span-2">
              <span className="font-semibold text-light-on-surface">LinkedIn URL</span>
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="linkedin.com/in/your-profile"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">GitHub / Portfolio URL</span>
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                placeholder="github.com/your-username"
                className={inputClass}
              />
            </label>
          </div>
        </div>

        {/* 3. Career Objective */}
        <div className="flex flex-col gap-3">
          <h3 className={sectionHeaderClass}>
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>3. Career Objective</span>
          </h3>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="text-xs text-light-on-surface-variant">
              Summarize what role you are seeking, your core strengths, and how you want to
              contribute.
            </span>
            <textarea
              rows={3}
              value={careerObjective}
              onChange={(e) => setCareerObjective(e.target.value)}
              placeholder="Write 2–3 sentences describing your career goals and key strengths..."
              className={inputClass}
            />
          </label>
        </div>

        {/* 4. Educational Qualifications */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 border-b border-soft-pink-border pb-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-primary">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>4. Educational Qualifications</span>
            </h3>
            <button
              type="button"
              onClick={() => setEducation((prev) => [...prev, emptyEdu()])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:text-light-secondary cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Qualification</span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {education.map((edu, idx) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 rounded-lg bg-light-surface-container/70 border border-light-outline-variant items-end"
              >
                <label className="md:col-span-3 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Degree / Class</span>
                  <input
                    type="text"
                    value={edu.qualification}
                    onChange={(e) => updateEdu(edu.id, 'qualification', e.target.value)}
                    placeholder={idx === 0 ? 'e.g., B.E. Computer Science' : 'e.g., HSC / SSC'}
                    className={inputClass}
                  />
                </label>
                <label className="md:col-span-4 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Institution / Board</span>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEdu(edu.id, 'institution', e.target.value)}
                    placeholder="School or university name"
                    className={inputClass}
                  />
                </label>
                <label className="md:col-span-2 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Year</span>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => updateEdu(edu.id, 'year', e.target.value)}
                    placeholder="e.g., 2022–2026"
                    className={`${inputClass} tabular-nums`}
                  />
                </label>
                <label className="md:col-span-2 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Score / CGPA</span>
                  <input
                    type="text"
                    value={edu.score}
                    onChange={(e) => updateEdu(edu.id, 'score', e.target.value)}
                    placeholder="e.g., 8.5 CGPA"
                    className={`${inputClass} tabular-nums`}
                  />
                </label>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    disabled={education.length === 1}
                    onClick={() => setEducation((prev) => prev.filter((r) => r.id !== edu.id))}
                    aria-label="Remove qualification"
                    className="w-9 h-9 rounded-md border border-light-outline-variant bg-light-surface inline-flex items-center justify-center text-light-on-surface-variant hover:text-error hover:border-error disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Internships */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 border-b border-soft-pink-border pb-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-primary">
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>5. Internships</span>
            </h3>
            <button
              type="button"
              onClick={() => setInternships((prev) => [...prev, emptyInternship()])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:text-light-secondary cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Internship</span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {internships.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 p-4 rounded-lg bg-light-surface-container/70 border border-light-outline-variant"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <label className="md:col-span-4 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Role / Position</span>
                    <input
                      type="text"
                      value={item.role}
                      onChange={(e) => updateInternship(item.id, 'role', e.target.value)}
                      placeholder="e.g., Web Development Intern"
                      className={inputClass}
                    />
                  </label>
                  <label className="md:col-span-4 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Company / Organization</span>
                    <input
                      type="text"
                      value={item.company}
                      onChange={(e) => updateInternship(item.id, 'company', e.target.value)}
                      placeholder="Organization name"
                      className={inputClass}
                    />
                  </label>
                  <label className="md:col-span-3 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Duration</span>
                    <input
                      type="text"
                      value={item.period}
                      onChange={(e) => updateInternship(item.id, 'period', e.target.value)}
                      placeholder="e.g., Jun 2025 – Jul 2025"
                      className={`${inputClass} tabular-nums`}
                    />
                  </label>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      disabled={internships.length === 1}
                      onClick={() =>
                        setInternships((prev) => prev.filter((row) => row.id !== item.id))
                      }
                      aria-label="Remove internship"
                      className="w-9 h-9 rounded-md border border-light-outline-variant bg-light-surface inline-flex items-center justify-center text-light-on-surface-variant hover:text-error hover:border-error disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Key Responsibilities (one bullet per line)</span>
                  <textarea
                    rows={2}
                    value={item.highlightsText}
                    onChange={(e) =>
                      updateInternship(item.id, 'highlightsText', e.target.value)
                    }
                    placeholder={'Assisted in maintaining records and reports.\nPrepared weekly summaries using spreadsheets.'}
                    className={inputClass}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Academic & Personal Projects */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 border-b border-soft-pink-border pb-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-primary">
              <FolderCode className="w-4 h-4" aria-hidden="true" />
              <span>6. Academic &amp; Personal Projects</span>
            </h3>
            <button
              type="button"
              onClick={() => setProjects((prev) => [...prev, emptyProject()])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:text-light-secondary cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="flex flex-col gap-3 p-4 rounded-lg bg-light-surface-container/70 border border-light-outline-variant"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <label className="md:col-span-5 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Project Title</span>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                      placeholder="Name of your project"
                      className={inputClass}
                    />
                  </label>
                  <label className="md:col-span-4 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Technologies Used</span>
                    <input
                      type="text"
                      value={proj.stack}
                      onChange={(e) => updateProject(proj.id, 'stack', e.target.value)}
                      placeholder="e.g., React · Node.js · SQL"
                      className={inputClass}
                    />
                  </label>
                  <label className="md:col-span-2 flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                    <span>Year</span>
                    <input
                      type="text"
                      value={proj.year}
                      onChange={(e) => updateProject(proj.id, 'year', e.target.value)}
                      placeholder="e.g., 2026"
                      className={`${inputClass} tabular-nums`}
                    />
                  </label>
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      disabled={projects.length === 1}
                      onClick={() => setProjects((prev) => prev.filter((p) => p.id !== proj.id))}
                      aria-label="Remove project"
                      className="w-9 h-9 rounded-md border border-light-outline-variant bg-light-surface inline-flex items-center justify-center text-light-on-surface-variant hover:text-error hover:border-error disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <label className="flex flex-col gap-1 text-xs font-semibold text-light-on-surface">
                  <span>Project Description</span>
                  <textarea
                    rows={2}
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    placeholder="Briefly describe what you built, your role, and the outcome..."
                    className={inputClass}
                  />
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* 7. Skills & Programming Languages */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionHeaderClass}>
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>7. Technical Skills, Languages &amp; Soft Skills</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">
                Technical Skills &amp; Tools (comma-separated)
              </span>
              <input
                type="text"
                value={techSkillsText}
                onChange={(e) => setTechSkillsText(e.target.value)}
                placeholder="e.g., HTML5, CSS3, React, MySQL, Git"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">
                Hobbies &amp; Interests (comma-separated)
              </span>
              <input
                type="text"
                value={hobbiesText}
                onChange={(e) => setHobbiesText(e.target.value)}
                placeholder="e.g., UI Design, Chess, Reading, Sports"
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-light-on-surface">
                Programming Languages (with proficiency %)
              </span>
              <button
                type="button"
                onClick={() => setLanguages((prev) => [...prev, { name: '', level: '' }])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:text-light-secondary cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Language</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {languages.map((lang, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={lang.name}
                    onChange={(e) => updateLang(idx, 'name', e.target.value)}
                    placeholder="Language (e.g., Python)"
                    className={inputClass}
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={lang.level}
                    onChange={(e) => updateLang(idx, 'level', e.target.value)}
                    placeholder="%"
                    aria-label="Proficiency percentage"
                    className="w-20 rounded-md border border-light-outline-variant bg-light-surface px-3 py-2.5 text-sm tabular-nums text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                  />
                  <button
                    type="button"
                    disabled={languages.length === 1}
                    onClick={() => setLanguages((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove language"
                    className="w-9 h-9 shrink-0 rounded-md border border-light-outline-variant bg-light-surface inline-flex items-center justify-center text-light-on-surface-variant hover:text-error disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">Soft Skills (one per line)</span>
            <textarea
              rows={3}
              value={softSkillsText}
              onChange={(e) => setSoftSkillsText(e.target.value)}
              placeholder={'Problem Solving\nTeam Collaboration\nCommunication'}
              className={inputClass}
            />
          </label>
        </div>

        {/* 8. Certifications & Achievements */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionHeaderClass}>
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>8. Certifications &amp; Achievements</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-light-on-surface">
                <CheckCircle2 className="w-4 h-4 text-light-primary" aria-hidden="true" />
                Certifications (one per line)
              </span>
              <textarea
                rows={3}
                value={certificationsText}
                onChange={(e) => setCertificationsText(e.target.value)}
                placeholder="e.g., Course Name — Issuer (Year)"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-light-on-surface">
                <Sparkles className="w-4 h-4 text-light-primary" aria-hidden="true" />
                Achievements &amp; Awards (one per line)
              </span>
              <textarea
                rows={3}
                value={achievementsText}
                onChange={(e) => setAchievementsText(e.target.value)}
                placeholder="e.g., 1st Place, College Hackathon (2025)"
                className={inputClass}
              />
            </label>
          </div>
        </div>

        {/* 9. Personal Details, Spoken Languages & Declaration */}
        <div className="flex flex-col gap-4">
          <h3 className={sectionHeaderClass}>
            <FileSignature className="w-4 h-4" aria-hidden="true" />
            <span>9. Personal Details, Languages &amp; Declaration</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">
                Spoken Languages (comma-separated)
              </span>
              <input
                type="text"
                value={languagesKnown}
                onChange={(e) => setLanguagesKnown(e.target.value)}
                placeholder="e.g., English, Hindi, Marathi"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Date of Birth</span>
              <input
                type="text"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                placeholder="e.g., 12 March 2002"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Nationality</span>
              <input
                type="text"
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                placeholder="e.g., Indian"
                className={inputClass}
              />
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="md:col-span-1 flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Address (Sidebar)</span>
              <input
                type="text"
                value={permanentAddress}
                onChange={(e) => setPermanentAddress(e.target.value)}
                placeholder="City, State"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Declaration Place</span>
              <input
                type="text"
                value={declarationPlace}
                onChange={(e) => setDeclarationPlace(e.target.value)}
                placeholder="e.g., Mumbai"
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Declaration Date</span>
              <input
                type="text"
                value={declarationDate}
                onChange={(e) => setDeclarationDate(e.target.value)}
                placeholder="e.g., 25 May 2026"
                className={inputClass}
              />
            </label>
          </div>
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-md bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-error"
          >
            {formError}
          </p>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full border border-light-outline-variant text-sm font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold shadow-sm hover:bg-light-secondary transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save My Resume</span>
          </button>
        </div>
      </form>
    </section>
  );
}
