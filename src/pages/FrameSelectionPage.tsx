import { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Eye, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface FrameSelectionPageProps {
  data: PortfolioData;
  onBack: () => void;
}

interface FrameOption {
  id: string;
  name: string;
  category: string;
  description: string;
  accentColor: string;
  previewKind:
    | 'navy-sidebar'
    | 'magenta-editorial'
    | 'minimal-ivory'
    | 'plum-wave'
    | 'charcoal-split'
    | 'rose-certificate';
}

const FRAME_STORAGE_KEY = 'portfolio_selected_frame_v1';

const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'classic-executive',
    name: 'Classic Executive',
    category: 'Corporate A4',
    description:
      'Deep slate-navy sidebar paired with crisp white body sections and a circular photo frame.',
    accentColor: '#23384d',
    previewKind: 'navy-sidebar',
  },
  {
    id: 'magenta-editorial',
    name: 'Magenta Editorial',
    category: 'Signature Theme',
    description:
      'Bold deep magenta framing with soft blush header accents matching the portfolio palette.',
    accentColor: '#a50065',
    previewKind: 'magenta-editorial',
  },
  {
    id: 'minimal-ivory',
    name: 'Minimal Ivory',
    category: 'Clean Single-Column',
    description:
      'Airy hairline-bordered layout with balanced typography and quiet, modern spacing.',
    accentColor: '#475569',
    previewKind: 'minimal-ivory',
  },
  {
    id: 'plum-wave',
    name: 'Royal Plum Wave',
    category: 'Creative Fluid',
    description:
      'Curved plum-to-magenta top wave frame with delicate pink borders and soft card depth.',
    accentColor: '#65004f',
    previewKind: 'plum-wave',
  },
  {
    id: 'charcoal-split',
    name: 'Modern Charcoal Split',
    category: 'Structured Grid',
    description:
      'Sharp graphite-framed two-column composition with crisp divider rules and balanced hierarchy.',
    accentColor: '#292929',
    previewKind: 'charcoal-split',
  },
  {
    id: 'rose-certificate',
    name: 'Soft Rose Border',
    category: 'Formal Record',
    description:
      'Elegant double-lined soft rose frame crafted for formal bio-data, resumes, and certificates.',
    accentColor: '#a50065',
    previewKind: 'rose-certificate',
  },
];

function FrameArtwork({
  frame,
  large = false,
  displayName,
  roleText,
}: {
  frame: FrameOption;
  large?: boolean;
  displayName: string;
  roleText: string;
}) {
  const safeName = displayName || 'Your Full Name';
  const safeRole = roleText || 'Role / Headline';

  if (frame.previewKind === 'navy-sidebar') {
    return (
      <div
        className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg' : 'aspect-[4/3] rounded-md'} bg-white border border-slate-300 overflow-hidden grid grid-cols-[34%_66%]`}
      >
        <div className="bg-[#23384d] p-3 flex flex-col gap-2">
          <div
            className={`${large ? 'w-14 h-14' : 'w-8 h-8'} rounded-full border-2 border-white bg-slate-300/80 mx-auto`}
          />
          <div className="h-1.5 w-3/4 bg-white/80 rounded-full mt-1" />
          <div className="h-1 w-full bg-white/40 rounded-full" />
          <div className="h-1 w-4/5 bg-white/35 rounded-full" />
          <div className="h-1.5 w-2/3 bg-white/80 rounded-full mt-2" />
          <div className="h-1 w-5/6 bg-white/35 rounded-full" />
          <div className="h-1 w-3/4 bg-white/35 rounded-full" />
          {large && (
            <>
              <div className="h-1.5 w-2/3 bg-white/80 rounded-full mt-3" />
              <div className="h-1 w-full bg-white/35 rounded-full" />
              <div className="h-1 w-4/5 bg-white/35 rounded-full" />
              <div className="h-1.5 w-3/4 bg-white/80 rounded-full mt-auto" />
              <div className="h-1 w-full bg-white/35 rounded-full" />
            </>
          )}
        </div>
        <div className={`${large ? 'p-5 gap-3' : 'p-3 gap-2'} flex flex-col bg-white`}>
          <div>
            <p
              className={`${large ? 'text-base' : 'text-[10px]'} font-extrabold tracking-wide text-[#23384d] uppercase truncate`}
            >
              {safeName}
            </p>
            <p
              className={`${large ? 'text-[10px]' : 'text-[7px]'} uppercase tracking-[0.18em] text-slate-500 truncate`}
            >
              {safeRole}
            </p>
          </div>
          <div className="h-[1px] bg-slate-300 w-full" />
          <div className="space-y-1.5">
            <div className="h-1.5 w-1/2 bg-[#23384d]/85 rounded-full" />
            <div className="h-1 w-full bg-slate-300 rounded-full" />
            <div className="h-1 w-5/6 bg-slate-200 rounded-full" />
          </div>
          <div className="space-y-1.5 mt-1">
            <div className="h-1.5 w-2/5 bg-[#23384d]/85 rounded-full" />
            <div className="h-1 w-full bg-slate-300 rounded-full" />
            <div className="h-1 w-4/5 bg-slate-200 rounded-full" />
          </div>
          {large && (
            <>
              <div className="space-y-1.5 mt-2">
                <div className="h-1.5 w-2/5 bg-[#23384d]/85 rounded-full" />
                <div className="h-1 w-full bg-slate-300 rounded-full" />
                <div className="h-1 w-5/6 bg-slate-200 rounded-full" />
                <div className="h-1 w-2/3 bg-slate-200 rounded-full" />
              </div>
              <div className="space-y-1.5 mt-2">
                <div className="h-1.5 w-1/2 bg-[#23384d]/85 rounded-full" />
                <div className="h-1 w-4/5 bg-slate-300 rounded-full" />
                <div className="h-1 w-3/4 bg-slate-200 rounded-full" />
              </div>
              <div className="mt-auto pt-3 border-t border-slate-200 flex justify-between items-end">
                <div className="space-y-1 w-1/3">
                  <div className="h-1 w-full bg-slate-300 rounded-full" />
                  <div className="h-1 w-4/5 bg-slate-200 rounded-full" />
                </div>
                <p className="font-signature text-sm text-[#23384d]">{safeName}</p>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (frame.previewKind === 'magenta-editorial') {
    return (
      <div
        className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg p-3' : 'aspect-[4/3] rounded-md p-2'} bg-light-primary overflow-hidden`}
      >
        <div className="w-full h-full bg-white rounded-sm overflow-hidden flex flex-col">
          <div className="bg-light-primary-container border-b-2 border-light-primary px-3 py-2.5 flex items-center gap-2.5">
            <div
              className={`${large ? 'w-11 h-11' : 'w-7 h-7'} rounded-full bg-light-primary/20 border-2 border-light-primary shrink-0`}
            />
            <div className="min-w-0">
              <p
                className={`${large ? 'text-sm' : 'text-[10px]'} font-extrabold text-light-secondary truncate`}
              >
                {safeName}
              </p>
              <p
                className={`${large ? 'text-[10px]' : 'text-[7px]'} text-light-primary font-semibold truncate`}
              >
                {safeRole}
              </p>
            </div>
          </div>
          <div className={`${large ? 'p-4 gap-3' : 'p-2.5 gap-2'} flex flex-col flex-1`}>
            <div className="h-2 w-1/2 bg-light-primary/85 rounded-xs" />
            <div className="h-1.5 w-full bg-slate-200 rounded-full" />
            <div className="h-1.5 w-5/6 bg-slate-200 rounded-full" />
            <div className="h-2 w-2/5 bg-light-secondary/80 rounded-xs mt-1" />
            <div className="h-1.5 w-full bg-slate-200 rounded-full" />
            {large && (
              <>
                <div className="h-1.5 w-3/4 bg-slate-200 rounded-full" />
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <div className="p-2 rounded bg-light-primary-container border border-soft-pink-border space-y-1.5">
                    <div className="h-1.5 w-2/3 bg-light-primary/80 rounded-full" />
                    <div className="h-1 w-full bg-light-primary/30 rounded-full" />
                  </div>
                  <div className="p-2 rounded bg-light-primary-container border border-soft-pink-border space-y-1.5">
                    <div className="h-1.5 w-2/3 bg-light-secondary/80 rounded-full" />
                    <div className="h-1 w-full bg-light-secondary/30 rounded-full" />
                  </div>
                </div>
                <div className="mt-auto border-t border-soft-pink-border pt-2 flex justify-between">
                  <div className="h-1.5 w-1/4 bg-slate-300 rounded-full" />
                  <p className="font-signature text-sm text-light-secondary">{safeName}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (frame.previewKind === 'minimal-ivory') {
    return (
      <div
        className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg p-6' : 'aspect-[4/3] rounded-md p-3'} bg-[#faf9f7] border border-slate-300 overflow-hidden`}
      >
        <div className="w-full h-full border border-slate-300/90 bg-white flex flex-col justify-between p-3">
          <div className="space-y-2">
            <div className="text-center pb-2 border-b border-slate-200">
              <p
                className={`${large ? 'text-base' : 'text-[10px]'} font-bold tracking-[0.12em] text-slate-800 uppercase truncate`}
              >
                {safeName}
              </p>
              <p
                className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-500 tracking-[0.14em] uppercase truncate`}
              >
                {safeRole}
              </p>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-1/3 bg-slate-700 rounded-full" />
              <div className="h-1 w-full bg-slate-200 rounded-full" />
              <div className="h-1 w-11/12 bg-slate-200 rounded-full" />
              <div className="h-1 w-3/4 bg-slate-200 rounded-full" />
            </div>
            {large && (
              <>
                <div className="space-y-1.5 pt-3">
                  <div className="h-1.5 w-1/3 bg-slate-700 rounded-full" />
                  <div className="h-1 w-full bg-slate-200 rounded-full" />
                  <div className="h-1 w-5/6 bg-slate-200 rounded-full" />
                </div>
                <div className="space-y-1.5 pt-3">
                  <div className="h-1.5 w-1/4 bg-slate-700 rounded-full" />
                  <div className="h-1 w-full bg-slate-200 rounded-full" />
                  <div className="h-1 w-4/5 bg-slate-200 rounded-full" />
                </div>
              </>
            )}
          </div>
          <div className="border-t border-slate-200 pt-1.5 flex justify-between items-center">
            <div className="h-1 w-1/4 bg-slate-300 rounded-full" />
            <div className="h-1 w-1/5 bg-slate-400 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  if (frame.previewKind === 'plum-wave') {
    return (
      <div
        className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg' : 'aspect-[4/3] rounded-md'} bg-white border border-soft-pink-border overflow-hidden flex flex-col`}
      >
        <div className="relative bg-gradient-to-br from-[#65004f] via-[#a50065] to-[#cc3588] px-3 pt-3 pb-5 text-white">
          <p
            className={`${large ? 'text-base' : 'text-[10px]'} font-extrabold truncate relative z-10`}
          >
            {safeName}
          </p>
          <p
            className={`${large ? 'text-[10px]' : 'text-[7px]'} text-soft-pink truncate relative z-10`}
          >
            {safeRole}
          </p>
          <svg
            viewBox="0 0 320 26"
            className="absolute bottom-0 left-0 w-full h-4 text-white"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,14 C90,28 210,0 320,16 L320,26 L0,26 Z" fill="currentColor" />
          </svg>
        </div>
        <div className={`${large ? 'p-5 gap-3' : 'p-3 gap-2'} flex flex-col flex-1`}>
          <div className="h-1.5 w-2/5 bg-light-secondary/85 rounded-full" />
          <div className="h-1.5 w-full bg-soft-pink rounded-full" />
          <div className="h-1.5 w-5/6 bg-slate-200 rounded-full" />
          <div className="h-1.5 w-1/3 bg-light-primary/80 rounded-full mt-1" />
          <div className="h-1.5 w-4/5 bg-slate-200 rounded-full" />
          {large && (
            <>
              <div className="h-1.5 w-2/5 bg-light-secondary/85 rounded-full mt-2" />
              <div className="h-1.5 w-full bg-slate-200 rounded-full" />
              <div className="h-1.5 w-3/4 bg-slate-200 rounded-full" />
              <div className="mt-auto pt-3 border-t border-soft-pink-border flex justify-between items-end">
                <div className="h-1.5 w-1/4 bg-soft-pink-accent rounded-full" />
                <p className="font-signature text-sm text-light-secondary">{safeName}</p>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (frame.previewKind === 'charcoal-split') {
    return (
      <div
        className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg p-3' : 'aspect-[4/3] rounded-md p-2'} bg-[#292929] overflow-hidden`}
      >
        <div className="w-full h-full bg-white grid grid-cols-[62%_38%] overflow-hidden">
          <div className={`${large ? 'p-4 gap-3' : 'p-2.5 gap-1.5'} flex flex-col`}>
            <p
              className={`${large ? 'text-sm' : 'text-[10px]'} font-extrabold text-[#292929] uppercase truncate`}
            >
              {safeName}
            </p>
            <p className={`${large ? 'text-[9.5px]' : 'text-[7px]'} text-slate-500 truncate`}>
              {safeRole}
            </p>
            <div className="h-[2px] w-10 bg-[#292929]" />
            <div className="h-1 w-full bg-slate-300 rounded-full" />
            <div className="h-1 w-5/6 bg-slate-200 rounded-full" />
            <div className="h-1.5 w-1/2 bg-[#292929]/85 rounded-full mt-1" />
            <div className="h-1 w-full bg-slate-200 rounded-full" />
            {large && (
              <>
                <div className="h-1 w-4/5 bg-slate-200 rounded-full" />
                <div className="h-1.5 w-1/2 bg-[#292929]/85 rounded-full mt-2" />
                <div className="h-1 w-full bg-slate-200 rounded-full" />
                <div className="h-1 w-3/4 bg-slate-200 rounded-full" />
              </>
            )}
          </div>
          <div className="bg-[#f2f2f4] border-l border-slate-300 p-2.5 flex flex-col gap-2">
            <div
              className={`${large ? 'w-12 h-12' : 'w-7 h-7'} rounded-sm bg-[#292929]/15 border border-[#292929]/30 mx-auto`}
            />
            <div className="h-1.5 w-3/4 bg-[#292929]/80 rounded-full" />
            <div className="h-1 w-full bg-slate-300 rounded-full" />
            <div className="h-1 w-4/5 bg-slate-300 rounded-full" />
            {large && (
              <>
                <div className="h-1.5 w-2/3 bg-[#292929]/80 rounded-full mt-2" />
                <div className="h-1 w-full bg-slate-300 rounded-full" />
                <div className="h-1 w-3/4 bg-slate-300 rounded-full" />
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // rose-certificate
  return (
    <div
      className={`w-full ${large ? 'aspect-[210/297] max-w-[380px] mx-auto rounded-lg shadow-lg p-3.5' : 'aspect-[4/3] rounded-md p-2'} bg-light-primary-container border border-soft-pink-border overflow-hidden`}
    >
      <div className="w-full h-full border-[3px] border-double border-light-primary/70 bg-white relative flex flex-col items-center justify-center text-center p-3 gap-2">
        <span
          aria-hidden="true"
          className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-light-primary"
        />
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-light-primary"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-light-primary"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-light-primary"
        />

        <p
          className={`${large ? 'text-[10px]' : 'text-[7px]'} uppercase tracking-[0.22em] text-light-primary font-bold`}
        >
          Formal Frame
        </p>
        <p
          className={`${large ? 'text-base' : 'text-[10px]'} font-extrabold text-light-secondary truncate max-w-full`}
        >
          {safeName}
        </p>
        <p className={`${large ? 'text-[10px]' : 'text-[7px]'} text-slate-500 truncate max-w-full`}>
          {safeRole}
        </p>
        <div className="w-3/4 h-[1px] bg-soft-pink-accent my-0.5" />
        <div className="w-4/5 space-y-1">
          <div className="h-1 w-full bg-slate-200 rounded-full mx-auto" />
          <div className="h-1 w-5/6 bg-slate-200 rounded-full mx-auto" />
        </div>
        {large && (
          <div className="mt-4 pt-3 border-t border-soft-pink-border w-3/4 flex flex-col items-center gap-1">
            <p className="font-signature text-base text-light-secondary">{safeName}</p>
            <p className="text-[9px] uppercase tracking-widest text-slate-500">Authorized Signature</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function FrameSelectionPage({ data, onBack }: FrameSelectionPageProps) {
  const [selectedId, setSelectedId] = useState<string>(() => {
    const saved = window.localStorage.getItem(FRAME_STORAGE_KEY);
    return FRAME_OPTIONS.some((f) => f.id === saved) ? (saved as string) : FRAME_OPTIONS[0].id;
  });
  const [confirmedId, setConfirmedId] = useState<string | null>(() => {
    const saved = window.localStorage.getItem(FRAME_STORAGE_KEY);
    return FRAME_OPTIONS.some((f) => f.id === saved) ? (saved as string) : null;
  });
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmNotice, setConfirmNotice] = useState(false);

  const selectedFrame =
    FRAME_OPTIONS.find((frame) => frame.id === selectedId) ?? FRAME_OPTIONS[0];
  const displayName = (data.fullName || data.displayName || '').trim();
  const roleText = (data.tagline || '').trim();

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setConfirmNotice(false);
  };

  const handleConfirm = () => {
    window.localStorage.setItem(FRAME_STORAGE_KEY, selectedFrame.id);
    setConfirmedId(selectedFrame.id);
    setConfirmNotice(true);
    setPreviewOpen(false);
  };

  return (
    <div className="bg-light-surface-container py-10 px-4 sm:px-6 flex-1">
      <div className="max-w-[1160px] mx-auto flex flex-col gap-8">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onBack}
              className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:text-light-secondary transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <h1 className="font-headline text-[30px] md:text-[36px] font-bold tracking-[-0.5px] text-light-on-surface">
              Frame Selection
            </h1>
            <p className="text-sm text-light-on-surface-variant max-w-2xl">
              Choose one frame template below, preview how it looks, and confirm your selection.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-surface text-light-primary border-2 border-light-primary text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Preview</span>
            </button>

            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary text-sm font-semibold shadow-sm hover:bg-light-secondary hover:border-light-secondary transition-colors cursor-pointer whitespace-nowrap"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Confirm Selection</span>
            </button>
          </div>
        </div>

        {/* Confirmation Banner */}
        {confirmNotice && (
          <div
            role="status"
            className="rounded-xl bg-light-primary-container border border-soft-pink-border px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm text-light-on-primary-container"
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <Check className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span>
                Frame confirmed: <strong>{selectedFrame.name}</strong> has been saved as your
                selected template.
              </span>
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="text-xs font-bold text-light-primary hover:text-light-secondary underline cursor-pointer"
              >
                Return to Website
              </button>
              <button
                type="button"
                onClick={() => setConfirmNotice(false)}
                aria-label="Dismiss confirmation"
                className="text-light-primary hover:text-light-secondary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Frame Grid */}
        <div
          role="radiogroup"
          aria-label="Available frame templates"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FRAME_OPTIONS.map((frame) => {
            const isSelected = frame.id === selectedId;
            const isConfirmed = frame.id === confirmedId;

            return (
              <article
                key={frame.id}
                onClick={() => handleSelect(frame.id)}
                className={`corporate-card rounded-2xl bg-light-surface p-5 flex flex-col gap-4 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-2 border-light-primary ring-4 ring-light-primary-container shadow-[0_18px_36px_-12px_rgba(165,0,101,0.24)]'
                    : 'border border-light-outline-variant hover:border-soft-pink-accent'
                }`}
              >
                {/* Preview Image Area */}
                <div className="relative">
                  <FrameArtwork
                    frame={frame}
                    displayName={displayName}
                    roleText={roleText}
                  />

                  {isSelected && (
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-primary text-white text-[11px] font-bold shadow-sm">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>{isConfirmed ? 'Confirmed' : 'Selected'}</span>
                    </span>
                  )}
                </div>

                {/* Title, Radio Indicator & Description */}
                <div className="flex flex-col gap-1.5 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-light-primary">
                        {frame.category}
                      </p>
                      <h2 className="font-headline text-lg font-bold text-light-on-surface">
                        {frame.name}
                      </h2>
                    </div>

                    <input
                      type="radio"
                      name="selected-frame"
                      value={frame.id}
                      checked={isSelected}
                      onChange={() => handleSelect(frame.id)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Select ${frame.name} frame`}
                      className="mt-1.5 w-4 h-4 accent-[#a50065] cursor-pointer shrink-0"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-light-on-surface-variant">
                    {frame.description}
                  </p>
                </div>

                {/* Select Frame Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(frame.id);
                  }}
                  className={`w-full py-2.5 px-4 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary border-2 border-light-primary'
                      : 'bg-light-primary-container text-light-on-primary-container border border-soft-pink-border hover:bg-soft-pink-border/75'
                  }`}
                >
                  {isSelected && <Check className="w-4 h-4" aria-hidden="true" />}
                  <span>{isSelected ? 'Selected' : 'Select Frame'}</span>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom Action Summary Bar */}
        <div className="bg-light-surface rounded-2xl border border-light-outline-variant p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-bold uppercase tracking-wider text-light-primary">
              Currently Selected
            </span>
            <p className="font-headline text-lg font-bold text-light-on-surface">
              {selectedFrame.name}{' '}
              <span className="text-sm font-normal text-light-on-surface-variant">
                · {selectedFrame.category}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface text-sm font-semibold text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface text-light-primary border-2 border-light-primary text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Confirm Selection</span>
            </button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview of ${selectedFrame.name} frame`}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="bg-light-surface rounded-2xl border border-soft-pink-border shadow-2xl max-w-[540px] w-full max-h-[92vh] overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-light-primary text-white px-6 py-4 flex items-center justify-between gap-4 rounded-t-2xl">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-soft-pink-accent">
                  Frame Preview
                </p>
                <h2 className="font-headline text-xl font-bold">{selectedFrame.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 bg-light-surface-container flex flex-col gap-4">
              <FrameArtwork
                frame={selectedFrame}
                large
                displayName={displayName}
                roleText={roleText}
              />
              <p className="text-sm text-center text-light-on-surface-variant">
                {selectedFrame.description}
              </p>
            </div>

            <div className="px-6 py-4 border-t border-light-outline-variant flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="px-5 py-2.5 rounded-full border border-light-outline-variant text-sm font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:bg-light-secondary cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Confirm Selection</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
