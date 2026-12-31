import { useState } from 'react';
import {
  Check,
  FileCheck2,
  GraduationCap,
  Pencil,
  Printer,
  Save,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { ActiveSession, PortfolioData } from '../types/portfolio';
import { PortfolioImage } from '../components/PortfolioImage';

interface BioDataPageProps {
  data: PortfolioData;
  session: ActiveSession | null;
  onUpdateData: (next: PortfolioData) => void;
}

export function BioDataPage({ data, session, onUpdateData }: BioDataPageProps) {
  const [editing, setEditing] = useState(false);
  const [draftFullName, setDraftFullName] = useState(data.fullName);
  const [draftDob, setDraftDob] = useState(data.dateOfBirth);
  const [draftGender, setDraftGender] = useState(data.gender);
  const [draftNationality, setDraftNationality] = useState(data.nationality);
  const [draftFatherName, setDraftFatherName] = useState(data.fatherName);
  const [draftMotherName, setDraftMotherName] = useState(data.motherName);
  const [draftLanguages, setDraftLanguages] = useState(data.languagesKnown);
  const [draftAddress, setDraftAddress] = useState(data.permanentAddress);
  const [draftHobbies, setDraftHobbies] = useState(data.hobbiesNarrative);
  const [draftPlace, setDraftPlace] = useState(data.declarationPlace);
  const [draftDate, setDraftDate] = useState(data.declarationDate);
  const [savedNotice, setSavedNotice] = useState(false);

  const startEdit = () => {
    setDraftFullName(data.fullName);
    setDraftDob(data.dateOfBirth);
    setDraftGender(data.gender);
    setDraftNationality(data.nationality);
    setDraftFatherName(data.fatherName);
    setDraftMotherName(data.motherName);
    setDraftLanguages(data.languagesKnown);
    setDraftAddress(data.permanentAddress);
    setDraftHobbies(data.hobbiesNarrative);
    setDraftPlace(data.declarationPlace);
    setDraftDate(data.declarationDate);
    setEditing(true);
    setSavedNotice(false);
  };

  const handleSave = () => {
    const cleanedName = draftFullName.trim() || data.fullName;
    onUpdateData({
      ...data,
      fullName: cleanedName,
      displayName: cleanedName,
      dateOfBirth: draftDob.trim(),
      gender: draftGender.trim(),
      nationality: draftNationality.trim(),
      fatherName: draftFatherName.trim(),
      motherName: draftMotherName.trim(),
      languagesKnown: draftLanguages.trim(),
      permanentAddress: draftAddress.trim(),
      hobbiesNarrative: draftHobbies.trim(),
      declarationPlace: draftPlace.trim(),
      declarationDate: draftDate.trim(),
    });
    setEditing(false);
    setSavedNotice(true);
  };

  const particulars: { label: string; value: string; tabular?: boolean }[] = [
    { label: 'Full Name', value: data.fullName || '—' },
    { label: 'Date of Birth', value: data.dateOfBirth || '—', tabular: true },
    { label: 'Gender', value: data.gender || '—' },
    { label: 'Nationality', value: data.nationality || '—' },
    { label: "Father's Name", value: data.fatherName || '—' },
    { label: "Mother's Name", value: data.motherName || '—' },
    { label: 'Languages Known', value: data.languagesKnown || '—' },
    { label: 'Permanent Address', value: data.permanentAddress || '—' },
  ];

  const subtitle = [data.fullName, data.tagline || data.degreeLine].filter(Boolean).join(' · ');

  return (
    <div className="bg-light-surface-container py-10 px-4 sm:px-6 flex-1">
      <div className="max-w-[960px] mx-auto flex flex-col gap-6">
        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
          <div>
            <h1 className="font-headline text-[28px] md:text-[34px] font-bold tracking-[-0.5px] text-light-on-surface">
              Formal Bio-data
            </h1>
            <p className="text-sm text-light-on-surface-variant">
              Structured personal &amp; academic dossier formatted for official submission
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            {session && !editing && (
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-surface text-light-secondary border border-light-outline-variant text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>Edit Bio-data</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold shadow-sm hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print Bio-data</span>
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
              Bio-data details saved to your account.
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

        {editing && (
          <section className="no-print bg-light-surface rounded-xl border border-soft-pink-border p-6 flex flex-col gap-5 shadow-sm">
            <h2 className="font-headline text-base font-bold text-light-secondary border-b border-light-outline-variant pb-3">
              Update Your Bio-data Particulars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Full Name</span>
                <input
                  type="text"
                  value={draftFullName}
                  onChange={(e) => setDraftFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Date of Birth</span>
                <input
                  type="text"
                  value={draftDob}
                  onChange={(e) => setDraftDob(e.target.value)}
                  placeholder="e.g., 14 August 2005"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Gender</span>
                <input
                  type="text"
                  value={draftGender}
                  onChange={(e) => setDraftGender(e.target.value)}
                  placeholder="e.g., Female / Male"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Nationality</span>
                <input
                  type="text"
                  value={draftNationality}
                  onChange={(e) => setDraftNationality(e.target.value)}
                  placeholder="e.g., Indian"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Father&apos;s Name</span>
                <input
                  type="text"
                  value={draftFatherName}
                  onChange={(e) => setDraftFatherName(e.target.value)}
                  placeholder="Enter father's full name"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Mother&apos;s Name</span>
                <input
                  type="text"
                  value={draftMotherName}
                  onChange={(e) => setDraftMotherName(e.target.value)}
                  placeholder="Enter mother's full name"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Languages Known</span>
                <input
                  type="text"
                  value={draftLanguages}
                  onChange={(e) => setDraftLanguages(e.target.value)}
                  placeholder="e.g., English, Hindi"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Permanent Address</span>
                <input
                  type="text"
                  value={draftAddress}
                  onChange={(e) => setDraftAddress(e.target.value)}
                  placeholder="Enter your complete address"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Declaration Place</span>
                <input
                  type="text"
                  value={draftPlace}
                  onChange={(e) => setDraftPlace(e.target.value)}
                  placeholder="e.g., City, State"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-semibold text-light-on-surface">Declaration Date</span>
                <input
                  type="text"
                  value={draftDate}
                  onChange={(e) => setDraftDate(e.target.value)}
                  placeholder="e.g., 30 December 2026"
                  className="rounded-md border border-light-outline-variant px-3 py-2 text-sm tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-semibold text-light-on-surface">Hobbies</span>
              <textarea
                rows={2}
                value={draftHobbies}
                onChange={(e) => setDraftHobbies(e.target.value)}
                placeholder="List your hobbies and personal interests..."
                className="rounded-md border border-light-outline-variant px-3 py-2 text-sm focus:border-light-primary focus:ring-2 focus:ring-light-primary-container outline-none"
              />
            </label>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-4 py-2 rounded-full border border-light-outline-variant text-sm font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-secondary cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </section>
        )}

        {/* Formal Document Sheet */}
        <article className="print-container relative overflow-hidden bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-8 md:p-12 flex flex-col gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute -top-16 -right-16 w-52 h-52 rounded-full bg-light-primary opacity-95 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute -top-10 right-24 w-32 h-32 rounded-full bg-light-secondary opacity-35 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-light-primary-container pointer-events-none"
          />

          {/* Document Header */}
          <header className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-light-primary pb-6">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-light-primary">
                Official Personal Dossier
              </span>
              <h2 className="font-headline text-[30px] md:text-[36px] font-extrabold tracking-tight text-light-on-surface leading-tight">
                BIO-DATA
              </h2>
              <p className="text-[15px] font-semibold text-light-on-surface-variant">{subtitle}</p>
            </div>
            <div className="w-28 h-32 rounded-lg border-2 border-light-primary overflow-hidden bg-light-surface-container shadow-sm shrink-0">
              <PortfolioImage
                src={data.portraitUrl}
                alt={
                  data.displayName
                    ? `Passport photograph of ${data.displayName}`
                    : 'Passport photograph placeholder'
                }
                fallbackLabel={data.displayName || 'Your Photo'}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </header>

          {/* Personal Details */}
          <section className="relative z-10 flex flex-col gap-4">
            <div className="bg-light-primary text-light-on-primary px-4 py-2 rounded-sm flex items-center gap-2">
              <User className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-headline text-[15px] font-bold uppercase tracking-wide">
                Personal Particulars
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 border border-light-outline-variant rounded-lg p-6 bg-light-surface">
              {particulars.map((item, idx) => {
                const isLastRowDesktop = idx >= particulars.length - 2;
                const isLastItem = idx === particulars.length - 1;
                return (
                  <div
                    key={item.label}
                    className={`flex flex-col gap-0.5 pb-2.5 ${
                      isLastItem
                        ? ''
                        : isLastRowDesktop
                          ? 'border-b border-light-outline-variant md:border-b-0 md:pb-0'
                          : 'border-b border-light-outline-variant'
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-light-on-surface-variant">
                      {item.label}
                    </span>
                    <span
                      className={`text-[15px] font-semibold text-light-on-surface ${
                        item.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Educational Qualifications Table */}
          <section className="relative z-10 flex flex-col gap-4">
            <div className="bg-light-primary text-light-on-primary px-4 py-2 rounded-sm flex items-center gap-2">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-headline text-[15px] font-bold uppercase tracking-wide">
                Educational Qualifications
              </h3>
            </div>

            <div className="w-full overflow-x-auto rounded-lg border border-light-outline-variant bg-light-surface">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-primary-container text-light-on-primary-container border-b border-soft-pink-border text-xs font-semibold">
                    <th scope="col" className="px-4 py-3">
                      Examination
                    </th>
                    <th scope="col" className="px-4 py-3">
                      University / Board
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Year of Passing
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Percentage / CGPA
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-sm">
                  {data.education.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-5 text-center text-light-on-surface-variant"
                      >
                        No qualifications added yet. Add them on the Resume page.
                      </td>
                    </tr>
                  ) : (
                    data.education.map((edu) => (
                      <tr key={edu.id}>
                        <td className="px-4 py-3 font-semibold text-light-on-surface">
                          {edu.qualification.replace(', Science', '')}
                        </td>
                        <td className="px-4 py-3 text-light-on-surface-variant">{edu.boardDetail}</td>
                        <td className="px-4 py-3 font-mono text-[13px] text-light-on-surface tabular-nums whitespace-nowrap">
                          {edu.yearBioData}
                        </td>
                        <td className="px-4 py-3 font-mono text-[13px] font-semibold text-light-primary tabular-nums whitespace-nowrap">
                          {edu.score}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Hobbies */}
          <section className="relative z-10 flex flex-col gap-3">
            <div className="bg-light-primary text-light-on-primary px-4 py-2 rounded-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <h3 className="font-headline text-[15px] font-bold uppercase tracking-wide">Hobbies</h3>
            </div>
            <p className="text-[15px] leading-relaxed text-light-on-surface">
              {data.hobbiesNarrative || 'Not added yet.'}
            </p>
          </section>

          {/* Declaration & Signature */}
          <section className="relative z-10 flex flex-col gap-6 pt-4 border-t border-light-outline-variant">
            <div className="flex flex-col gap-2">
              <div className="bg-light-primary text-light-on-primary px-4 py-2 rounded-sm flex items-center gap-2">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <h3 className="font-headline text-[15px] font-bold uppercase tracking-wide">
                  Declaration
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-light-on-surface">
                {data.declarationText}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
              <div className="flex flex-col gap-1 text-sm text-light-on-surface">
                <div>
                  <span className="font-semibold">Place:</span> {data.declarationPlace || '—'}
                </div>
                <div className="tabular-nums">
                  <span className="font-semibold">Date:</span> {data.declarationDate || '—'}
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-1">
                <div className="w-40 h-11" aria-hidden="true" />
                <span className="border-t border-light-outline-variant pt-1 text-sm font-semibold text-light-on-surface">
                  {data.fullName || 'Your Name'}
                </span>
                <span className="text-xs font-semibold text-light-on-surface-variant">Signature</span>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
