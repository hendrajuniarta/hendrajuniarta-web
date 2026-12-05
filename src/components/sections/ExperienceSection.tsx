import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { siteConfig } from '@/data/siteConfig'
import { gsap, useGSAP } from '@/lib/gsap'

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { lang } = useLanguage()

  useGSAP(
    () => {
      gsap.from('[data-exp-reveal]', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      })
    },
    { scope: sectionRef },
  )

  const heading = siteConfig.experienceSection.heading[lang]

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-t border-[#F5F3EF]/12 bg-[#33241D] px-5 py-20 sm:px-8 sm:py-28 md:px-12"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-4" data-exp-reveal>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF7A00]">
            EXPERIENCE
          </span>
          <h2 className="mt-3 font-sans text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#F5F3EF] sm:text-4xl xl:text-[2.6rem]">
            <span className="block">{heading.top}</span>
            <span className="block">
              {heading.lead}
              <span className="text-[#FF7A00]">{heading.accent}</span>
            </span>
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A89F96]">
            {siteConfig.experienceSection.subtitle[lang]}
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="relative pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-[7.5px] w-px bg-gradient-to-b from-transparent via-[#FF7A00]/65 to-transparent"
            />

            <div className="flex flex-col gap-6 sm:gap-7">
              {siteConfig.experiences.map((exp) => (
                <div
                  key={exp.id}
                  data-exp-reveal
                  className="relative grid grid-cols-1 gap-3 md:grid-cols-12 md:items-start md:gap-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[16px] -left-8 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7A00]/20 ring-1 ring-[#FF7A00]/35 sm:-left-10"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FF7A00] shadow-[0_0_10px_rgba(255,122,0,0.9)]" />
                  </span>

                  <div className="md:col-span-5 md:pt-4">
                    <div className="flex items-center gap-3">
                      <p className="font-mono text-xs uppercase leading-4 tracking-[0.14em] text-[#FF7A00] whitespace-nowrap">
                        {exp.period[lang]}
                      </p>
                      <span
                        aria-hidden="true"
                        className="hidden flex-1 items-center md:flex"
                      >
                        <span className="h-px flex-1 border-t border-dashed border-[#FF7A00]/35" />
                        <span className="z-10 -mr-1 h-2 w-2 shrink-0 rounded-full bg-[#FF7A00] shadow-[0_0_8px_rgba(255,122,0,0.85)]" />
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F5F3EF] sm:text-[13px]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <div className="rounded-xl border border-[#FF7A00]/45 bg-[#2A1D17]/80 p-5 shadow-[0_0_24px_rgba(255,122,0,0.08)] transition-colors duration-300 hover:border-[#FF7A00]/80 sm:p-6">
                      <h3 className="text-lg font-semibold text-[#F5F3EF] sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A89F96]">
                        {exp.summary[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
