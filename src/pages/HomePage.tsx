import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Code2,
  FileText,
  IdCard,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ActiveSession,
  PageRoute,
  PortfolioData,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';
import { PortfolioImage } from '../components/PortfolioImage';
import { ProjectModal } from '../components/ProjectModal';
import { FluidSectionCard } from '../components/FluidSectionCard';
import { AboutFluidBlobCard } from '../components/AboutFluidBlobCard';
import { HeroTopStars } from '../components/HeroTopStars';

interface HomePageProps {
  data: PortfolioData;
  session: ActiveSession | null;
  onNavigate: (route: PageRoute) => void;
}

const FILTER_OPTIONS: { value: SkillCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'frontend', label: 'Web & UI' },
  { value: 'programming', label: 'Languages' },
  { value: 'database', label: 'Data & Tools' },
];

export function HomePage({ data, session, onNavigate }: HomePageProps) {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleSkills =
    skillFilter === 'all'
      ? data.skills
      : data.skills.filter((skill) => skill.category === skillFilter);

  return (
    <>
      {/* Hero Section with Editorial Pink Workspace Background Image */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#f8f2f3_0%,#efe3e6_50%,#f6eff0_100%)] border-b border-soft-pink-border">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-light-primary/25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-16 right-40 w-[320px] h-[320px] rounded-full bg-soft-pink-accent/25 geo-float-slow pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-12 w-56 h-20 rounded-full bg-light-primary-container/80 diagonal-ribbon pointer-events-none"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[linear-gradient(100deg,rgba(255,255,255,0.62)_0%,rgba(255,245,248,0.34)_52%,rgba(255,236,241,0.18)_100%)] rounded-2xl">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {(data.degreeLine || !session) && data.degreeLine && (
              <p className="text-sm font-semibold text-light-primary tracking-wide">
                {data.degreeLine}
              </p>
            )}

            <div className="flex flex-col gap-3">
              <h1 className="font-headline text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.15] tracking-[-0.75px] font-extrabold text-light-on-surface text-balance">
                {session ? (
                  <>
                    Hello, I&apos;m{' '}
                    <span className="text-light-primary">{data.displayName || 'Your Name'}</span>
                  </>
                ) : (
                  <>
                    Build Your <span className="text-light-primary">Personal Portfolio</span>
                  </>
                )}
              </h1>
              {data.tagline ? (
                <p className="font-headline text-xl font-bold text-light-secondary">
                  {data.tagline}
                </p>
              ) : (
                <p className="font-headline text-lg font-semibold text-light-on-surface-variant">
                  {session
                    ? 'Your personal portfolio workspace is ready — add your details on the Resume page.'
                    : 'Sign in or create an account to manage your own resume, bio-data, and contact details.'}
                </p>
              )}
            </div>

            {data.bioIntro ? (
              <p className="text-base leading-[1.65] text-light-on-surface-variant max-w-[60ch]">
                {data.bioIntro}
              </p>
            ) : data.careerObjective ? (
              <p className="text-base leading-[1.65] text-light-on-surface-variant max-w-[60ch]">
                {data.careerObjective}
              </p>
            ) : session ? (
              <p className="text-base leading-[1.65] text-light-on-surface-variant max-w-[60ch]">
                Signed in as{' '}
                <span className="font-semibold text-light-on-surface">{session.email}</span>. Click{' '}
                <span className="font-semibold text-light-primary">View Resume</span> to build your
                CV with your own education, skills, and projects.
              </p>
            ) : (
              <p className="text-base leading-[1.65] text-light-on-surface-variant max-w-[60ch]">
                You are currently signed out. No personal profile data is shown until you log in to
                your account.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {session ? (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('resume')}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold shadow-sm hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>View Resume</span>
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('biodata')}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface text-light-primary border-2 border-light-primary text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>View Bio-data</span>
                    <IdCard className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold shadow-sm hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('register')}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface text-light-primary border-2 border-light-primary text-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Create Account</span>
                    <IdCard className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Animated Portrait with Rotating Magenta Gradient Ring */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -top-5 -left-5 w-28 h-28 rounded-tl-xl rounded-br-xl bg-light-primary-container/90 border border-soft-pink-border geo-float-slow"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 w-32 h-32 rounded-br-xl rounded-tl-xl bg-light-secondary/85"
              />

              <div className="hero-photo-stage relative z-10">
                <div className="hero-photo-float">
                  <div className="magenta-gradient-ring w-[280px] sm:w-[320px] h-[340px] sm:h-[385px]">
                    <div className="magenta-gradient-ring-inner w-full h-full">
                      <PortfolioImage
                        src={data.portraitUrl}
                        alt={
                          data.displayName
                            ? `Studio portrait photograph of ${data.displayName}`
                            : 'Portfolio profile photo placeholder'
                        }
                        fallbackLabel={data.displayName || 'Your Photo'}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          src="./assets/aistudio/image_18391397.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-[300px] sm:w-[380px] lg:w-[460px] object-cover object-center z-[1] opacity-80 [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)]"
        />
        <HeroTopStars />
      </section>

      {/* About Me Section */}
      <section id="about" className="py-16 bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="inline-block self-start px-3.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary text-xs font-semibold tracking-wider uppercase">
              About Me
            </span>
            <h2 className="font-headline text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-light-on-surface text-balance">
              Focused on Structured Code &amp; Thoughtful Design
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <AboutFluidBlobCard variant={0}>
              <span className="w-10 h-10 rounded-full bg-white/18 border border-white/30 text-white inline-flex items-center justify-center">
                <Code2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-lg font-bold tracking-wide uppercase text-white">
                Skills &amp; Technical Focus
              </h3>
              <span
                aria-hidden="true"
                className="w-36 border-t-2 border-dotted border-white/80"
              />
              <p className="text-[13px] leading-relaxed text-white/95 max-w-[26ch]">
                {data.resumeTechSkills.length > 0
                  ? data.resumeTechSkills.join(' · ')
                  : session
                    ? 'Add your technical skills and tools in the Resume Builder to showcase them here.'
                    : 'Sign in to highlight your programming languages, frameworks, and tools.'}
              </p>
            </AboutFluidBlobCard>

            <AboutFluidBlobCard variant={1}>
              <span className="w-10 h-10 rounded-full bg-white/18 border border-white/30 text-white inline-flex items-center justify-center">
                <Award className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="font-headline text-lg font-bold tracking-wide uppercase text-white">
                Achievements &amp; Highlights
              </h3>
              <span
                aria-hidden="true"
                className="w-36 border-t-2 border-dotted border-white/80"
              />
              <p className="text-[13px] leading-relaxed text-white/95 max-w-[26ch]">
                {data.achievements.length > 0
                  ? data.achievements.join(' · ')
                  : session
                    ? 'Add your awards, honors, or key accomplishments inside the Resume Builder.'
                    : 'Sign in to showcase your awards, certifications, and milestones.'}
              </p>
            </AboutFluidBlobCard>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-16 bg-light-surface-container border-y border-light-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="inline-block self-start px-3.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary text-xs font-semibold tracking-wider uppercase">
                Education
              </span>
              <h2 className="font-headline text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-light-on-surface">
                Academic Background
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-primary hover:text-light-secondary transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Full Qualification Table</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {data.education.length === 0 ? (
            <div className="rounded-xl border border-dashed border-soft-pink-border bg-light-surface p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-light-on-surface-variant">
                No education entries added yet. Build your resume to display your qualifications
                here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <span>Add Education</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch py-4">
              {data.education.map((edu, index) => (
                <FluidSectionCard key={edu.id} variant={(index % 3) as 0 | 1 | 2}>
                  <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums tracking-wide">
                    {edu.year}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-light-on-surface leading-snug text-balance">
                    {edu.shortQualification}
                  </h3>
                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {edu.institution}
                  </p>
                  <div className="w-full pt-3 mt-1 border-t border-soft-pink-border flex flex-col items-center gap-0.5">
                    <span className="text-xs font-semibold text-light-on-surface-variant">
                      {edu.scoreLabel}
                    </span>
                    <span className="font-headline text-base font-extrabold text-light-primary tabular-nums">
                      {edu.score}
                    </span>
                  </div>
                </FluidSectionCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="py-16 bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="inline-block self-start px-3.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary text-xs font-semibold tracking-wider uppercase">
                Technical Skills
              </span>
              <h2 className="font-headline text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-light-on-surface">
                Core Technologies &amp; Tools
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = skillFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSkillFilter(option.value)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container text-light-on-surface hover:bg-light-primary-container'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleSkills.length === 0 ? (
            <div className="rounded-xl border border-dashed border-soft-pink-border bg-light-surface-container/50 p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-light-on-surface-variant">
                No skills added yet. Add your programming languages and tools on the Resume page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <span>Add Skills</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="corporate-card bg-light-surface rounded-lg border border-light-outline-variant p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-light-on-surface">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[13px] font-medium text-light-primary tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className={`h-full rounded-full skill-bar-fill ${
                        skill.barTone === 'primary' ? 'bg-light-primary' : 'bg-light-secondary'
                      }`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        id="projects"
        className="py-16 bg-light-surface-container border-y border-light-outline-variant"
      >
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="inline-block self-start px-3.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary text-xs font-semibold tracking-wider uppercase">
              Featured Projects
            </span>
            <h2 className="font-headline text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-light-on-surface">
              Selected Academic &amp; Web Builds
            </h2>
          </div>

          {data.projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-soft-pink-border bg-light-surface p-8 text-center flex flex-col items-center gap-3">
              <p className="text-sm text-light-on-surface-variant">
                No projects added yet. Add your academic or personal builds on the Resume page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary text-xs font-semibold hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <span>Add Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {data.projects.map((project) => (
                <article
                  key={project.id}
                  className="corporate-card bg-light-surface rounded-lg border border-light-outline-variant p-6 flex flex-col justify-between gap-5 h-full"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-light-on-surface-variant">
                      <span className="text-light-primary">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-light-on-surface leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-light-on-surface-variant">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-light-primary truncate">
                      {project.stack}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Information Banner */}
      <section id="contact-preview" className="py-16 bg-light-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="relative overflow-hidden rounded-xl bg-light-secondary text-light-on-secondary p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-light-primary opacity-60 pointer-events-none"
            />

            <div className="lg:col-span-7 relative z-10 flex flex-col gap-3">
              <h2 className="font-headline text-[28px] lg:text-[34px] leading-[1.2] tracking-[-0.5px] font-bold text-light-on-secondary text-balance">
                Ready for Internships &amp; Entry-Level Roles
              </h2>
              <p className="text-base text-soft-pink max-w-[58ch]">
                Reach out directly via email, phone, or the interactive contact page for project
                collaborations and campus placement opportunities.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-2 text-sm text-light-on-secondary">
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="inline-flex items-center gap-2 hover:text-soft-pink-accent transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{data.email}</span>
                  </a>
                )}
                {data.phone && (
                  <a
                    href={`tel:${data.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 tabular-nums hover:text-soft-pink-accent transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{data.phone}</span>
                  </a>
                )}
                {data.shortLocation && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{data.shortLocation}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative z-10 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface text-light-primary text-sm font-semibold shadow-sm hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Contact Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenResume={() => onNavigate('resume')}
      />
    </>
  );
}
