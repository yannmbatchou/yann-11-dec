import React from 'react';
import { Crown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onOpenVip: () => void;
  onOpenHistory: () => void;
  vipActive: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVip, onOpenHistory, vipActive }) => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
      {/* Subtle warm golden glow top-left matching SF Pronostics */}
      <div className="absolute -top-24 left-0 w-[560px] h-[360px] bg-[#c9a23f]/[0.12] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Exact SF Pronostics Hero Typography & 4 Pills */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#34d399]">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#34d399]/20">
                <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
              </span>
              <span>{t.hero.liveBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] text-white leading-[1.08]">
              Maxime Carter Pronos
              <span className="block mt-1">{t.hero.subtitleLine}</span>
            </h1>

            <p className="text-[15.5px] sm:text-[17px] text-zinc-400 max-w-xl leading-[1.6]">
              {t.hero.description}
            </p>

            {/* Exact 4 Action Pills */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={vipActive ? () => scrollTo('matchs-du-jour') : onOpenVip}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold text-sm transition cursor-pointer shadow-sm"
              >
                {vipActive ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 stroke-[2.4]" />
                    <span>{t.hero.vipUnlockedBtn}</span>
                  </>
                ) : (
                  <>
                    <span>{t.hero.becomeVipBtn}</span>
                    <Crown className="w-4 h-4 stroke-[2.2]" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => scrollTo('matchs-du-jour')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111115] hover:bg-[#19191f] text-white border border-white/12 font-semibold text-sm transition cursor-pointer"
              >
                <span>{t.hero.dailySlipBtn}</span>
                <ArrowRight className="w-4 h-4 text-zinc-300" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('marketplace')}
                className="inline-flex items-center px-5 py-3 rounded-full bg-[#111115] hover:bg-[#19191f] text-white border border-white/12 font-semibold text-sm transition cursor-pointer"
              >
                {t.hero.marketplaceBtn}
              </button>

              <button
                type="button"
                onClick={() => scrollTo('bookmakers')}
                className="inline-flex items-center px-5 py-3 rounded-full bg-[#111115] hover:bg-[#19191f] text-white border border-white/12 font-semibold text-sm transition cursor-pointer"
              >
                {t.hero.bookmakersBtn}
              </button>
            </div>
          </div>

          {/* Right Column: Exact VIP · 14 DERNIERS JOURS Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[22px] bg-[#121216] border border-white/[0.08] p-6 sm:p-8 shadow-2xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] mb-5">
                {t.hero.statsHeader}
              </div>

              <div className="grid grid-cols-2 gap-y-6 gap-x-6 pb-6">
                <div>
                  <div className="text-3xl sm:text-[34px] font-extrabold text-[#e5c158] tracking-tight leading-none">
                    90.9%
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mt-2">
                    {t.hero.winRate}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-[34px] font-extrabold text-[#e5c158] tracking-tight leading-none">
                    10
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mt-2">
                    {t.hero.betsWon}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-[34px] font-extrabold text-[#e5c158] tracking-tight leading-none">
                    10
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mt-2">
                    {t.hero.bestStreak}
                  </div>
                </div>

                <div>
                  <div className="text-3xl sm:text-[34px] font-extrabold text-[#e5c158] tracking-tight leading-none">
                    +38.5%
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400 mt-2">
                    {t.hero.netRoi}
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2 text-[12.5px]">
                <div className="text-zinc-400">{t.hero.statsSummary}</div>
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="text-[#e5c158] hover:text-[#f0d27a] font-semibold transition cursor-pointer inline-block"
                >
                  {t.hero.verifyLineByLine}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
