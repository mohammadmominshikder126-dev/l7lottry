import { SITE_IMAGES, SITE_LINKS } from './data/siteContent';
import { TelegramIcon } from './components/BrandIcons';
import { SafeImage } from './components/SafeImage';

export default function App() {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden flex items-center justify-center p-5 sm:p-8 bg-[#FFF2F6] text-[#240913]">
      {/* Full-bleed luxury rose, crimson & pearl-white backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <SafeImage
          src={SITE_IMAGES.hero}
          alt="Luxury pearl white marble with blush rose-pink glass panels and deep crimson light"
          fallbackTitle="L7 Hub"
          priority
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 luxury-backdrop-overlay" />
      </div>

      {/* Centered non-scrolling showcase containing ONLY the two Telegram icon actions */}
      <section
        aria-label="Telegram direct access"
        className="relative z-10 w-full max-w-2xl rounded-[32px] bg-white/82 backdrop-blur-xl border border-white/85 shadow-[0_32px_80px_-24px_rgba(159,18,57,0.28)] px-6 py-10 sm:px-12 sm:py-14 text-center"
      >
        <p className="text-sm font-medium text-[#BE123C] mb-3">
          Official Telegram Access
        </p>

        <h1
          className="font-display font-bold tracking-tight text-[#240913] leading-[1.08] text-balance"
          style={{ fontSize: 'clamp(2.1rem, 5vw, 3.25rem)' }}
        >
          L7 Official Hub
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[#6B3246] max-w-md mx-auto leading-relaxed">
          Tap either Telegram icon below to open the channel or message directly.
        </p>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Icon 1: Telegram Channel */}
          <a
            href={SITE_LINKS.telegramGroup}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-channel-card group flex flex-col items-center justify-center rounded-2xl px-6 py-9 text-white border border-white/25 transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
          >
            <div className="w-20 h-20 rounded-full bg-white text-[#E11D48] flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(0,0,0,0.28)] ring-8 ring-white/22 transition-transform duration-200 group-hover:scale-105">
              <TelegramIcon className="w-10 h-10 -translate-x-0.5 translate-y-[1px]" />
            </div>
            <span className="mt-5 font-display text-xl font-semibold tracking-tight">
              Telegram Channel
            </span>
            <span className="mt-1.5 text-sm font-medium text-white/90">
              t.me/L7_LOTTERY
            </span>
          </a>

          {/* Icon 2: Telegram Mentor ID */}
          <a
            href={SITE_LINKS.telegramMentor}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-id-card group flex flex-col items-center justify-center rounded-2xl px-6 py-9 text-white border border-[#FDA4AF]/30 transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE123C]"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFF1F5] to-[#FFD1DF] text-[#BE123C] flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] ring-8 ring-[#FB7185]/28 transition-transform duration-200 group-hover:scale-105">
              <TelegramIcon className="w-10 h-10 -translate-x-0.5 translate-y-[1px]" />
            </div>
            <span className="mt-5 font-display text-xl font-semibold tracking-tight">
              Telegram ID
            </span>
            <span className="mt-1.5 text-sm font-medium text-[#FFD6E2] break-all">
              {SITE_LINKS.telegramMentorHandle}
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
