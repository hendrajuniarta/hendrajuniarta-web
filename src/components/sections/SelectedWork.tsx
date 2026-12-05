import { useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import { CertificationsModal } from '@/components/ui/CertificationsModal'
import { useLanguage } from '@/context/LanguageContext'
import { projects } from '@/data/projects'
import { siteConfig } from '@/data/siteConfig'
import { gsap, useGSAP } from '@/lib/gsap'
import type { ProjectDeployment } from '@/types/portfolio'

function renderProjectTitle(title: string) {
  const dashIndex = title.indexOf('—')
  if (dashIndex === -1) {
    return title
  }

  const prefix = title.slice(0, dashIndex + 1)
  const rest = title.slice(dashIndex + 1).trimStart()
  const spaceIndex = rest.indexOf(' ')

  if (spaceIndex === -1) {
    return (
      <>
        {prefix} <span className="text-[#FF7A00]">{rest}</span>
      </>
    )
  }

  const accentWord = rest.slice(0, spaceIndex)
  const suffix = rest.slice(spaceIndex)

  return (
    <>
      {prefix} <span className="text-[#FF7A00]">{accentWord}</span>
      {suffix}
    </>
  )
}

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null)
  const { lang } = useLanguage()
  const [openIds, setOpenIds] = useState<string[]>(() =>
    projects.map((project) => project.id),
  )
  const [isCertModalOpen, setIsCertModalOpen] = useState(false)
  const [previewDeployment, setPreviewDeployment] =
    useState<ProjectDeployment | null>(null)

  useEffect(() => {
    if (!previewDeployment) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewDeployment(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [previewDeployment])

  const toggleProject = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  useGSAP(
    () => {
      gsap.from('[data-work-reveal]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  const certifications = siteConfig.certifications

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[#F5F3EF]/12 bg-[#33241D] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-16 md:px-12"
    >
      {/* Subtle Dot Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(rgba(245, 243, 239, 0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage:
            'radial-gradient(ellipse 70% 60% at 60% 45%, #000 10%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 60% 45%, #000 10%, transparent 78%)',
        }}
      />

      {/* Centered Editorial Title */}
      <div className="relative z-10 text-center" data-work-reveal>
        <h2 className="font-display text-[clamp(2.35rem,6.4vw,5.4rem)] font-bold uppercase leading-[0.9] tracking-tight text-[#F5F3EF]">
          <span>SELECTED</span>{' '}
          <span
            className="font-serif font-normal italic tracking-normal"
            style={{
              color: 'transparent',
              WebkitTextStroke: '1.5px #FF7A00',
            }}
          >
            WORK
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-[#A89F96] sm:text-sm">
          {siteConfig.workSection.subtitle[lang]}
        </p>
      </div>

      {/* Divider Line */}
      <div
        data-work-reveal
        className="relative z-10 mt-10 border-b border-[#F5F3EF]/12 sm:mt-12"
      />

      {/* Case-Study Rows */}
      <div className="relative z-10 mt-8 flex flex-col gap-7 sm:mt-10 sm:gap-8">
        {projects.map((project, idx) => {
          const isOpen = openIds.includes(project.id)
          const itemNumber = String(idx + 1).padStart(2, '0')

          return (
            <article
              key={project.id}
              data-work-reveal
              className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              {/* Left Index & Category */}
              <div className="flex items-center gap-3 pt-1 lg:col-span-2 lg:pt-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#A89F96]">
                  {itemNumber}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF7A00]">
                  {project.category}
                </span>
              </div>

              {/* Right Card */}
              <div className="lg:col-span-10">
                <div className="rounded-xl border border-[#FF7A00]/75 bg-[#281B15]/88 shadow-[0_0_28px_rgba(255,122,0,0.16)] backdrop-blur-sm transition-all duration-300 hover:border-[#FF7A00] hover:shadow-[0_0_32px_rgba(255,122,0,0.22)]">
                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full cursor-pointer items-start justify-between gap-4 px-5 pt-5 pb-4 text-left sm:px-7 sm:pt-6"
                  >
                    <h3 className="font-sans text-lg font-extrabold uppercase leading-[1.18] tracking-tight text-[#F5F3EF] sm:text-xl md:text-2xl">
                      {renderProjectTitle(project.title[lang])}
                    </h3>

                    <div className="flex shrink-0 items-center gap-3 pt-0.5">
                      <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F96] sm:inline">
                        {project.role}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#FF7A00] text-[#1C1611] shadow-[0_0_12px_rgba(255,122,0,0.6)]'
                            : 'border border-[#FF7A00]/50 text-[#FF7A00] group-hover:bg-[#FF7A00] group-hover:text-[#1C1611]'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-7 sm:pb-7">
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F96] sm:hidden">
                        {project.role}
                      </p>

                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
                        <p className="text-xs leading-relaxed text-[#F5F3EF]/85 sm:text-sm lg:col-span-7">
                          {project.summary[lang]}
                        </p>

                        <div className="flex flex-wrap gap-1.5 lg:col-span-5 lg:justify-end">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#FF7A00]/40 bg-[#36261E]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3EF]/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights[lang].map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A89F96] sm:text-[13px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00] shadow-[0_0_8px_rgba(255,122,0,0.9)]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {project.deployments && project.deployments.length > 0 && (
                        <div className="mt-6 border-t border-[#F5F3EF]/10 pt-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F96]">
                            {project.deploymentsLabel?.[lang] ??
                              (lang === 'id' ? 'PRATINJAU' : 'PREVIEW')}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-3.5">
                            {project.deployments.map((dep) => (
                              <div
                                key={dep.id}
                                className="group/chip relative hover:z-30 focus-within:z-30"
                              >
                                <button
                                  type="button"
                                  onClick={() => setPreviewDeployment(dep)}
                                  className="flex cursor-pointer items-center gap-4 rounded-lg border border-[#F5F3EF]/16 bg-[#221712]/90 px-4 py-3 text-left transition-all duration-300 group-hover/chip:border-[#FF7A00] group-hover/chip:shadow-[0_0_20px_rgba(255,122,0,0.22)] focus-visible:border-[#FF7A00] focus-visible:outline-none"
                                >
                                  <div>
                                    <p className="text-sm font-medium text-[#F5F3EF]">
                                      {dep.name}
                                    </p>
                                    <span className="mt-1 inline-block rounded bg-[#FF7A00]/16 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FF7A00] transition-colors duration-300 group-hover/chip:bg-[#FF7A00] group-hover/chip:text-[#1C1611]">
                                      {dep.role}
                                    </span>
                                  </div>

                                  <span
                                    aria-hidden="true"
                                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F5F3EF]/18 text-[#A89F96] transition-all duration-300 group-hover/chip:border-[#FF7A00] group-hover/chip:bg-[#FF7A00] group-hover/chip:text-[#1C1611] group-hover/chip:shadow-[0_0_12px_rgba(255,122,0,0.7)]"
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                  </span>
                                </button>

                                {/* Desktop Hover Preview Pop-Up */}
                                <div
                                  role="tooltip"
                                  className="pointer-events-none invisible absolute bottom-[calc(100%+12px)] left-0 z-40 hidden w-[320px] scale-95 rounded-xl border border-[#FF7A00]/80 bg-[#241914] p-2.5 opacity-0 shadow-[0_18px_45px_rgba(0,0,0,0.65),0_0_26px_rgba(255,122,0,0.24)] transition-all duration-200 sm:block xl:top-1/2 xl:bottom-auto xl:left-[calc(100%+16px)] xl:w-[360px] xl:-translate-y-1/2 group-hover/chip:visible group-hover/chip:scale-100 group-hover/chip:opacity-100 group-focus-within/chip:visible group-focus-within/chip:scale-100 group-focus-within/chip:opacity-100"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="hidden xl:block absolute top-1/2 -left-[7px] h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-[#FF7A00]/80 bg-[#241914]"
                                  />
                                  <div className="overflow-hidden rounded-lg border border-[#F5F3EF]/10 bg-[#1A110F]">
                                    <img
                                      src={dep.previewImage}
                                      alt={dep.caption[lang]}
                                      loading="lazy"
                                      className="aspect-[16/9] w-full object-cover object-center"
                                    />
                                  </div>
                                  <p className="mt-2 truncate px-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF7A00]">
                                    {dep.caption[lang]}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Certifications Modal Trigger */}
      <div
        data-work-reveal
        className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EF]/10 pt-6 sm:mt-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF7A00]">
          {siteConfig.workSection.credentialsLabel[lang]}
        </span>

        <button
          type="button"
          onClick={() => setIsCertModalOpen(true)}
          className="group relative inline-flex cursor-pointer items-center gap-2.5 px-7 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F3EF] drop-shadow-[0_0_18px_rgba(255,122,0,0.2)] transition-all duration-300 hover:text-[#FF7A00] hover:drop-shadow-[0_0_26px_rgba(255,122,0,0.4)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 240 56"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Inner Chamfered Panel */}
            <path
              d="M 15,10 L 221,10 L 229,18 L 229,38 L 221,46 L 15,46 L 7,38 L 7,18 Z"
              fill="#221813"
              fillOpacity="0.94"
              stroke="#FF7A00"
              strokeOpacity="0.72"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              className="transition-all duration-300 group-hover:stroke-opacity-100"
            />
            {/* Top-Left Outer Tech Bracket */}
            <path
              d="M 3,31 L 3,15 L 12,6 L 96,6 L 103,10"
              fill="none"
              stroke="#FF7A00"
              strokeOpacity="0.85"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Bottom Stepped Outer Tech Bracket */}
            <path
              d="M 3,37 L 3,41 L 12,50 L 154,50 L 161,46 M 169,46 L 176,50 L 224,50 L 233,40 L 233,24"
              fill="none"
              stroke="#FF7A00"
              strokeOpacity="0.75"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <span
            aria-hidden="true"
            className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_rgba(255,122,0,0.9)] transition-transform duration-300 group-hover:scale-125"
          />
          <span className="relative z-10 block h-[1.25em] overflow-hidden leading-[1.25em]">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
              {siteConfig.workSection.viewCertifications[lang]}
            </span>
            <span
              aria-hidden="true"
              className="block text-[#FF7A00] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
            >
              {siteConfig.workSection.viewCertifications[lang]}
            </span>
          </span>
        </button>
      </div>

      <CertificationsModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        certifications={certifications}
      />

      {previewDeployment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewDeployment.caption[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110F]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setPreviewDeployment(null)}
        >
          <div
            data-lenis-prevent
            className="w-full max-w-4xl rounded-xl border border-[#FF7A00]/60 bg-[#241914] p-4 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#F5F3EF]/12 pb-3">
              <div>
                <p className="text-sm font-semibold text-[#F5F3EF] sm:text-base">
                  {previewDeployment.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF7A00]">
                  {previewDeployment.caption[lang]}
                </p>
              </div>
              <button
                type="button"
                aria-label={lang === 'id' ? 'Tutup preview' : 'Close preview'}
                onClick={() => setPreviewDeployment(null)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#F5F3EF]/18 text-[#F5F3EF] transition-colors hover:border-[#FF7A00] hover:text-[#FF7A00]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-hidden rounded-lg border border-[#F5F3EF]/12 bg-[#1A110F]">
              <img
                src={previewDeployment.previewImage}
                alt={previewDeployment.caption[lang]}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
