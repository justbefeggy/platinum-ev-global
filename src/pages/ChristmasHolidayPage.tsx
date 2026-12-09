
import { useSiteSettings } from '../context/SiteSettingsContext';
import { buildWhatsAppGeneralUrl } from '../lib/formatters';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

const snowflakes = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  duration: `${12 + ((index * 7) % 14)}s`,
  delay: `-${(index * 5) % 24}s`,
  size: `${8 + ((index * 3) % 10)}px`,
  opacity: 0.35 + ((index * 13) % 50) / 100,
  color: index % 5 === 0 ? '#EDA966' : '#FFFFFF',
}));

export function ChristmasHolidayPage() {
  const { settings } = useSiteSettings();

  const businessName =
    settings?.business_name?.trim() || 'Platinum EV Global';

  const whatsappUrl = buildWhatsAppGeneralUrl(
    settings?.whatsapp_number,
    businessName
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05080F] text-white flex flex-col items-center justify-center px-5 py-16 text-center">

      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 40%, rgba(237,169,102,0.10), transparent 70%)',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(237,169,102,0.65) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
        }}
      />

      {/* Falling snow animation */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      >
        <style>{`
          @keyframes holiday-snowfall {
            0% {
              transform: translate3d(-25px, -12vh, 0) rotate(0deg);
            }
            100% {
              transform: translate3d(35px, 110vh, 0) rotate(360deg);
            }
          }

          .holiday-snowflake {
            position: absolute;
            top: 0;
            display: block;
            animation-name: holiday-snowfall;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
            will-change: transform;
            user-select: none;
          }

          @media (prefers-reduced-motion: reduce) {
            .holiday-snowflake {
              animation: none !important;
              display: none !important;
            }
          }
        `}</style>

        {snowflakes.map((flake, index) => (
          <span
            key={index}
            className="holiday-snowflake"
            style={{
              left: flake.left,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              fontSize: flake.size,
              opacity: flake.opacity,
              color: flake.color,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Main announcement content */}
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
        <BrandLogo
          variant="full"
          businessName={businessName}
          className="max-w-[190px] sm:max-w-[230px] mb-12"
        />

        <div className="flex items-center gap-3 mb-7">
          <span className="h-px w-10 bg-[#EDA966]/70" />
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.32em] font-semibold text-[#EDA966]">
            Season's Greetings
          </p>
          <span className="h-px w-10 bg-[#EDA966]/70" />
        </div>

        <h1 className="font-ev-display text-4xl sm:text-5xl lg:text-6xl leading-[1.12] mb-6">
          We're Taking a
          <span className="block text-[#EDA966] mt-2">
            Holiday Break.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[#C9CFD8] leading-relaxed max-w-lg mb-5">
          The Platinum EV Global team is taking a little time away to
          celebrate the season, recharge, and enjoy the holidays.
        </p>

        <p className="text-sm sm:text-base text-[#C9CFD8] leading-relaxed max-w-lg mb-10">
          Thank you for being part of our journey. We look forward to
          connecting with you again soon.
        </p>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 min-h-[52px] px-8 rounded-full bg-[#EDA966] text-[#05080F] text-sm font-bold hover:bg-[#f2b87e] transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Urgent Enquiries on WhatsApp</span>
          </a>
        )}

        <div className="mt-16 pt-6 border-t border-white/10 w-full">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#C9CFD8]/60">
            Platinum EV Global
          </p>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#EDA966]/70 mt-2">
            Electric Mobility.
          </p>
        </div>
      </div>
    </main>
  );
}
