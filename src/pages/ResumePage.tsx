import { useState, type ReactNode } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Download,
  FileSignature,
  FileText,
  GraduationCap,
  Link2,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { ActiveSession, PortfolioData } from '../types/portfolio';
import { downloadResumeText, hasSavedPortfolioData } from '../lib/storage';
import { downloadResumePdf } from '../lib/generateResumePdf';
import { PortfolioImage } from '../components/PortfolioImage';
import { ResumeBuilderForm } from '../components/ResumeBuilderForm';

interface ResumePageProps {
  data: PortfolioData;
  session: ActiveSession | null;
  onUpdateData: (next: PortfolioData) => void;
  onResetData: () => void;
}

function SidebarHeading({ children }: { children: string }) {
  return (
    <h2 className="text-[12.5px] font-extrabold uppercase tracking-[0.09em] text-white border-b border-white/45 pb-1.5">
      {children}
    </h2>
  );
}

function MainSectionHeading({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-[#8fa0b2] pb-1.5">
      <span
        className="w-[22px] h-[22px] rounded-full bg-[#23384d] text-white inline-flex items-center justify-center shrink-0"
        aria-hidden="true"
      >
        {icon}
      </span>
      <h2 className="font-headline text-[13.5px] font-extrabold uppercase tracking-[0.06em] text-[#23384d]">
        {title}
      </h2>
    </div>
  );
}

export function ResumePage({ data, session, onUpdateData, onResetData }: ResumePageProps) {
  const [editing, setEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null
  );

  const hasCustomResume = session ? true : hasSavedPortfolioData();
  const internships = data.internships ?? [];

  const combinedSkills = Array.from(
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

  const displayName = (data.fullName || data.displayName || '').trim();
  const sidebarAddress = data.permanentAddress || data.location;
  const declarationPlace = data.declarationPlace || data.shortLocation || data.location;

  const startEdit = () => {
    setEditing(true);
    setSavedNotice(false);
  };

  const handleSave = (next: PortfolioData) => {
    onUpdateData(next);
    setEditing(false);
    setSavedNotice(true);
  };

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    setPdfNotice(null);
    try {
      await downloadResumePdf(data);
      setPdfNotice({ kind: 'success', message: 'Your resume PDF has been downloaded.' });
    } catch {
      setPdfNotice({
        kind: 'error',
        message: 'Could not generate PDF right now. Please try again.',
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <div className="resume-print-outer bg-light-surface-container py-10 px-4 sm:px-6 flex-1">
      <div className="resume-print-shell max-w-[920px] mx-auto flex flex-col gap-6">
        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[28px] md:text-[32px] font-bold tracking-[-0.5px] text-light-on-surface">
              Resume PDF Format
            </h1>
            <p className="text-sm text-light-on-surface-variant">
              Classic A4 two-column layout · Downloads directly as a sharp vector PDF file
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {session && !editing && (
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-surface text-light-secondary border border-light-outline-variant text-sm font-semibold hover:bg-light-primary-container hover:border-soft-pink-border transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>Build / Edit Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#23384d] text-white border-2 border-[#23384d] text-sm font-semibold shadow-sm hover:bg-[#192939] hover:border-[#192939] disabled:opacity-70 disabled:cursor-wait transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {downloadingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{downloadingPdf ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadResumeText(data)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-surface text-[#23384d] border border-[#cbd5e1] text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Save .TXT</span>
            </button>
          </div>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="no-print rounded-lg bg-light-primary-container border border-soft-pink-border px-4 py-3 flex items-center justify-between gap-3 text-sm text-light-on-primary-container"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Check className="w-4 h-4 text-light-primary" aria-hidden="true" />
              Resume changes saved to your account.
            </span>
            <button
              type="button"
              onClick={() => setSavedNotice(false)}
              className="text-light-primary hover:text-light-secondary cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {pdfNotice && (
          <div
            role="status"
            className={`no-print rounded-lg px-4 py-3 flex items-center justify-between gap-3 text-sm border ${
              pdfNotice.kind === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            <span className="inline-flex items-center gap-2 font-medium">
              {pdfNotice.kind === 'success' && (
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              )}
              {pdfNotice.message}
            </span>
            <button
              type="button"
              onClick={() => setPdfNotice(null)}
              className="opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Dismiss PDF notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Full Resume Builder Editor */}
        {editing && (
          <ResumeBuilderForm
            existingData={data}
            hasCustomResume={hasCustomResume}
            isSignedIn={Boolean(session)}
            onSave={handleSave}
            onCancel={() => setEditing(false)}
            onResetSample={() => {
              onResetData();
              setEditing(false);
            }}
          />
        )}

        {/* Classic Two-Column A4 PDF Resume Sheet */}
        <article className="print-container resume-pdf-sheet bg-white rounded-md border border-slate-300 shadow-[0_14px_40px_-14px_rgba(35,56,77,0.28)] overflow-hidden grid grid-cols-1 md:grid-cols-[33%_67%] min-h-[1120px]">
          {/* LEFT SIDEBAR: Deep Slate Navy */}
          <aside className="resume-pdf-sidebar bg-[#23384d] text-white px-6 py-8 flex flex-col gap-7">
            {/* Circular Profile Photo */}
            <div className="flex justify-center pt-1 pb-2">
              <div className="w-[152px] h-[152px] rounded-full border-[5px] border-white overflow-hidden bg-slate-200 shadow-sm shrink-0">
                <PortfolioImage
                  src={data.portraitUrl}
                  alt={
                    displayName
                      ? `Profile photograph of ${displayName}`
                      : 'Profile photograph placeholder'
                  }
                  fallbackLabel={displayName || 'Your Photo'}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* CONTACT */}
            <section className="flex flex-col gap-3">
              <SidebarHeading>Contact</SidebarHeading>
              <ul className="flex flex-col gap-2.5 text-[12px] leading-[1.45] text-slate-100">
                <li className="flex items-center gap-2.5">
                  <span className="w-[22px] h-[22px] rounded-full bg-white text-[#23384d] inline-flex items-center justify-center shrink-0">
                    <Phone className="w-3 h-3 fill-[#23384d]" aria-hidden="true" />
                  </span>
                  <span className="tabular-nums break-words">{data.phone || 'Not added'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-[22px] h-[22px] rounded-full bg-white text-[#23384d] inline-flex items-center justify-center shrink-0">
                    <Mail className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span className="break-all">{data.email || 'Not added'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-[22px] h-[22px] rounded-full bg-white text-[#23384d] inline-flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{data.location || 'Not added'}</span>
                </li>
                {data.linkedin && (
                  <li className="flex items-start gap-2.5">
                    <span className="w-[22px] h-[22px] rounded-full bg-white text-[#23384d] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10.5px] font-extrabold leading-none tracking-tight">
                        in
                      </span>
                    </span>
                    <span className="break-all">{data.linkedin}</span>
                  </li>
                )}
                {data.github && (
                  <li className="flex items-start gap-2.5">
                    <span className="w-[22px] h-[22px] rounded-full bg-white text-[#23384d] inline-flex items-center justify-center shrink-0 mt-0.5">
                      <Link2 className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span className="break-all">{data.github}</span>
                  </li>
                )}
              </ul>
            </section>

            {/* SKILLS */}
            <section className="flex flex-col gap-3">
              <SidebarHeading>Skills</SidebarHeading>
              {combinedSkills.length === 0 ? (
                <p className="text-[12px] text-slate-300 italic">
                  Add skills in Build / Edit Resume.
                </p>
              ) : (
                <ul className="flex flex-col gap-1.5 text-[12px] leading-[1.45] text-slate-100 list-disc pl-4 marker:text-white">
                  {combinedSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              )}
            </section>

            {/* LANGUAGES */}
            <section className="flex flex-col gap-3">
              <SidebarHeading>Languages</SidebarHeading>
              {spokenLanguages.length === 0 ? (
                <p className="text-[12px] text-slate-300 italic">
                  Add spoken languages in Build / Edit Resume.
                </p>
              ) : (
                <ul className="flex flex-col gap-1.5 text-[12px] leading-[1.45] text-slate-100 list-disc pl-4 marker:text-white">
                  {spokenLanguages.map((lang) => (
                    <li key={lang}>{lang}</li>
                  ))}
                </ul>
              )}
            </section>

            {/* PERSONAL DETAILS */}
            <section className="flex flex-col gap-3 mt-auto pt-2">
              <SidebarHeading>Personal Details</SidebarHeading>
              <dl className="flex flex-col gap-2 text-[11.5px] leading-[1.45] text-slate-100">
                <div className="grid grid-cols-[84px_10px_1fr] items-start">
                  <dt className="font-semibold text-white">Date of Birth</dt>
                  <span aria-hidden="true">:</span>
                  <dd>{data.dateOfBirth || '—'}</dd>
                </div>
                <div className="grid grid-cols-[84px_10px_1fr] items-start">
                  <dt className="font-semibold text-white">Nationality</dt>
                  <span aria-hidden="true">:</span>
                  <dd>{data.nationality || '—'}</dd>
                </div>
                <div className="grid grid-cols-[84px_10px_1fr] items-start">
                  <dt className="font-semibold text-white">Address</dt>
                  <span aria-hidden="true">:</span>
                  <dd>{sidebarAddress || '—'}</dd>
                </div>
              </dl>
            </section>
          </aside>

          {/* RIGHT MAIN COLUMN: Crisp White A4 Paper */}
          <div className="bg-white text-[#1e293b] px-7 sm:px-9 py-8 flex flex-col gap-5">
            {/* Name & Role Header */}
            <header className="border-b border-slate-300 pb-4">
              <h2 className="font-headline text-[30px] sm:text-[36px] font-extrabold tracking-[0.04em] text-[#23384d] uppercase leading-[1.1]">
                {displayName || 'YOUR NAME'}
              </h2>
              <p className="mt-1.5 text-[13px] font-medium uppercase tracking-[0.26em] text-[#475569]">
                {data.tagline || 'YOUR ROLE / HEADLINE'}
              </p>
            </header>

            {/* PROFESSIONAL SUMMARY */}
            <section className="flex flex-col gap-2">
              <MainSectionHeading
                icon={<User className="w-3 h-3" />}
                title="Professional Summary"
              />
              <p className="text-[12.5px] leading-[1.6] text-[#334155]">
                {data.careerObjective ||
                  'Add a brief professional summary describing your goals, strengths, and the role you are seeking.'}
              </p>
            </section>

            {/* EDUCATION */}
            <section className="flex flex-col gap-2.5">
              <MainSectionHeading
                icon={<GraduationCap className="w-3 h-3" />}
                title="Education"
              />
              {data.education.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 italic">
                  No education entries added yet.
                </p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="text-[12.5px] leading-[1.4]">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-bold text-[#1e293b]">{edu.qualification}</span>
                        {edu.year && (
                          <span className="font-medium text-[#334155] tabular-nums whitespace-nowrap">
                            {edu.year}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline justify-between gap-3 text-[12px] text-[#475569]">
                        <span className="italic">{edu.institution}</span>
                        {edu.score && (
                          <span className="tabular-nums whitespace-nowrap">{edu.score}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* INTERNSHIPS */}
            <section
              className={`flex flex-col gap-2.5 ${internships.length === 0 ? 'print:hidden' : ''}`}
            >
              <MainSectionHeading
                icon={<Briefcase className="w-3 h-3" />}
                title="Internships"
              />
              {internships.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 italic">
                  Optional — add internship experience using Build / Edit Resume.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {internships.map((item) => (
                    <div key={item.id} className="flex flex-col gap-1 text-[12.5px] leading-[1.45]">
                      <div className="flex items-baseline justify-between gap-3">
                        <span>
                          <span className="font-bold text-[#1e293b]">{item.role}</span>
                          {item.company && (
                            <span className="text-[#475569]"> | {item.company}</span>
                          )}
                        </span>
                        {item.period && (
                          <span className="font-medium text-[#334155] tabular-nums whitespace-nowrap text-[12px]">
                            {item.period}
                          </span>
                        )}
                      </div>
                      {item.highlights.length > 0 && (
                        <ul className="list-disc pl-4 text-[12px] text-[#334155] space-y-0.5 marker:text-[#23384d]">
                          {item.highlights.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* PROJECTS */}
            <section className="flex flex-col gap-2.5">
              <MainSectionHeading icon={<FileText className="w-3 h-3" />} title="Projects" />
              {data.projects.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 italic">No projects added yet.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {data.projects.map((project) => {
                    const descLines =
                      project.highlights && project.highlights.length > 0
                        ? project.highlights
                        : project.detailedDescription
                          ? project.detailedDescription
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          : [];

                    return (
                      <div
                        key={project.id}
                        className="flex flex-col gap-1 text-[12.5px] leading-[1.45]"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-bold text-[#1e293b]">{project.title}</span>
                          {project.year && (
                            <span className="font-medium text-[#334155] tabular-nums whitespace-nowrap text-[12px]">
                              {project.year}
                            </span>
                          )}
                        </div>
                        {(descLines.length > 0 || project.stack) && (
                          <ul className="list-disc pl-4 text-[12px] text-[#334155] space-y-0.5 marker:text-[#23384d]">
                            {descLines.map((line, idx) => (
                              <li key={idx}>{line}</li>
                            ))}
                            {project.stack && <li>Tools Used: {project.stack}</li>}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* CERTIFICATIONS */}
            <section className="flex flex-col gap-2">
              <MainSectionHeading icon={<Award className="w-3 h-3" />} title="Certifications" />
              {data.certifications.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 italic">
                  No certifications added yet.
                </p>
              ) : (
                <ul className="list-disc pl-4 text-[12px] leading-[1.55] text-[#334155] space-y-0.5 marker:text-[#23384d]">
                  {data.certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              )}
            </section>

            {/* ACHIEVEMENTS & ACTIVITIES */}
            <section className="flex flex-col gap-2">
              <MainSectionHeading
                icon={<Trophy className="w-3 h-3" />}
                title="Achievements & Activities"
              />
              {data.achievements.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 italic">No achievements added yet.</p>
              ) : (
                <ul className="list-disc pl-4 text-[12px] leading-[1.55] text-[#334155] space-y-0.5 marker:text-[#23384d]">
                  {data.achievements.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              )}
            </section>

            {/* DECLARATION */}
            <section className="flex flex-col gap-3 mt-auto pt-1">
              <MainSectionHeading
                icon={<FileSignature className="w-3 h-3" />}
                title="Declaration"
              />
              <p className="text-[12px] leading-[1.55] text-[#334155]">
                {data.declarationText ||
                  'I hereby declare that the information provided above is true to the best of my knowledge.'}
              </p>

              <div className="flex items-end justify-between gap-6 pt-3 text-[12px] text-[#1e293b]">
                <div className="flex flex-col gap-1">
                  <p>
                    <span className="font-bold">Place:</span>{' '}
                    <span>{declarationPlace || '—'}</span>
                  </p>
                  <p>
                    <span className="font-bold">Date:</span>{' '}
                    <span className="tabular-nums">{data.declarationDate || '—'}</span>
                  </p>
                </div>

                {displayName && (
                  <div className="flex flex-col items-center text-center min-w-[150px]">
                    <span className="font-signature text-[22px] leading-none text-[#23384d] pb-1">
                      {displayName}
                    </span>
                    <span className="border-t border-slate-400 pt-1 text-[11.5px] font-medium text-[#334155] w-full">
                      {displayName}
                    </span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
