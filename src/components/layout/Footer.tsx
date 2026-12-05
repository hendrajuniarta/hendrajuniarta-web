import { AccentButton } from '@/components/ui/AccentButton'
import { useLanguage } from '@/context/LanguageContext'
import { siteConfig } from '@/data/siteConfig'

export function Footer() {
  const { lang } = useLanguage()
  const headlineWords = siteConfig.contact.headlineStart[lang].split(' ')
  const headlineFirstLine = headlineWords.slice(0, 2).join(' ')
  const headlineSecondLine = headlineWords.slice(2).join(' ')

  return (
    <footer
      id="contact"
      className="border-t border-[#F5F3EF]/12 bg-[#33241D] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 md:px-12"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF7A00]">
            {siteConfig.contact.sectionLabel}
          </span>
          <h2 className="mt-4 font-sans text-[clamp(2rem,5.2vw,4.5rem)] font-extrabold uppercase leading-[0.98] tracking-tight text-[#F5F3EF]">
            <span className="block">{headlineFirstLine}</span>
            <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-2 sm:gap-x-4">
              <span>{headlineSecondLine}</span>
              <span className="inline-block -skew-x-12 bg-[#FF7A00] px-3.5 py-0.5 text-[#241914] shadow-[0_0_24px_rgba(255,122,0,0.22)] sm:px-5 sm:py-1">
                {siteConfig.contact.headlineAccent[lang]}
              </span>
            </span>
          </h2>
        </div>

        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <AccentButton
            href={`mailto:${siteConfig.contact.email}`}
            label={siteConfig.contact.ctaLabel[lang]}
            hoverLabel={siteConfig.about.ctaHoverLabel[lang]}
          />
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EF]/12 pt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A89F96]">
        <span>I Kadek Hendra Juniarta &bull; Software Developer</span>

        <span>{siteConfig.contact.location} &bull; &copy; 2026</span>
      </div>
    </footer>
  )
}
