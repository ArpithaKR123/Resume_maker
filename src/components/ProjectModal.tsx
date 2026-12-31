import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenResume: () => void;
}

export function ProjectModal({ project, onClose, onOpenResume }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-secondary/60 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface rounded-xl border border-light-outline-variant shadow-xl overflow-hidden page-transition"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-light-secondary text-light-on-secondary px-6 py-5 flex items-start justify-between gap-4 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-light-primary opacity-75 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-soft-pink-accent">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>
            <h2 id="project-modal-title" className="font-headline text-xl font-bold leading-snug">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="relative z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-light-on-surface-variant">
            {project.detailedDescription}
          </p>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-light-primary">
              Key Highlights
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-light-on-surface">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs font-medium text-light-primary">{project.stack}</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenResume();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span>View on Resume</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
