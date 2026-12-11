import React from 'react';
import { Copy, ExternalLink, Check } from 'lucide-react';
import { BOOKMAKERS, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface BookmakersProps {
  onCopyPromo: () => void;
  copiedPromo: boolean;
}

export const Bookmakers: React.FC<BookmakersProps> = ({ onCopyPromo, copiedPromo }) => {
  const { t } = useLanguage();

  const getLocalizedBonus = (id: string, fallback: string) => {
    if (id === '1xbet') return t.bookmakers.bonuses.xbet;
    if (id === 'melbet') return t.bookmakers.bonuses.melbet;
    if (id === 'megapari') return t.bookmakers.bonuses.megapari;
    if (id === '888starz') return t.bookmakers.bonuses.starz888;
    return fallback;
  };

  return (
    <section id="bookmakers" className="py-16 bg-[#08080a] border-t border-white/[0.06]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-2">
            {t.bookmakers.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-[40px] font-extrabold text-white tracking-tight">
            {t.bookmakers.title}
          </h2>
          <p className="text-sm sm:text-[15px] text-zinc-400 mt-3 leading-relaxed">
            {t.bookmakers.description}
          </p>
          <p className="text-xs sm:text-[13px] text-[#e5c158] font-medium mt-2">
            {t.bookmakers.warning}
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={onCopyPromo}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#191610] hover:bg-[#231e14] text-[#e5c158] font-bold text-xs sm:text-[13.5px] border border-[#e5c158]/30 transition cursor-pointer"
            >
              {copiedPromo ? (
                <>
                  <Check className="w-4 h-4 text-[#4ade80]" />
                  <span className="text-[#4ade80]">
                    {PROMO_CODE} {t.bookmakers.promoCopied}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#e5c158]" />
                  <span>
                    {t.bookmakers.copyPromoBtn} {PROMO_CODE}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <div className="rounded-[20px] p-6 bg-[#121216] border border-white/[0.08] space-y-2">
            <div className="text-2xl font-extrabold text-[#e5c158]">1</div>
            <h3 className="text-[16px] font-bold text-white">{t.bookmakers.step1Title}</h3>
            <p className="text-[13px] text-zinc-400 leading-relaxed">{t.bookmakers.step1Desc}</p>
          </div>

          <div className="rounded-[20px] p-6 bg-[#121216] border border-white/[0.08] space-y-2">
            <div className="text-2xl font-extrabold text-[#e5c158]">2</div>
            <h3 className="text-[16px] font-bold text-white">{t.bookmakers.step2Title}</h3>
            <p className="text-[13px] text-zinc-400 leading-relaxed">{t.bookmakers.step2Desc}</p>
          </div>

          <div className="rounded-[20px] p-6 bg-[#121216] border border-white/[0.08] space-y-2">
            <div className="text-2xl font-extrabold text-[#e5c158]">3</div>
            <h3 className="text-[16px] font-bold text-white">{t.bookmakers.step3Title}</h3>
            <p className="text-[13px] text-zinc-400 leading-relaxed">{t.bookmakers.step3Desc}</p>
          </div>
        </div>

        {/* Recommended Platforms List */}
        <div className="space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block">
            {t.bookmakers.recommendedHeader}
          </span>

          <div className="space-y-4 pt-1">
            {BOOKMAKERS.map((bm) => (
              <div
                key={bm.id}
                className="relative rounded-[20px] bg-[#121216] border border-white/[0.08] hover:border-white/15 px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition"
              >
                {bm.tag && (
                  <span className="absolute -top-2.5 right-5 px-2.5 py-0.5 rounded-full bg-[#e5c158] text-[#0c0c0e] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    {bm.tag}
                  </span>
                )}

                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center border border-white/15 shrink-0 ${bm.logoBg}`}
                  >
                    {bm.logoImage ? (
                      <img
                        src={bm.logoImage}
                        alt={bm.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${
                          bm.id === '1xbet' ? 'scale-110' : 'scale-105'
                        }`}
                      />
                    ) : (
                      <span className="font-extrabold text-white text-xs tracking-tight">
                        {bm.logoText}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-base sm:text-[17px] font-bold text-white leading-snug">
                      {bm.name}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-zinc-400 mt-0.5">
                      {getLocalizedBonus(bm.id, bm.bonus)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={onCopyPromo}
                    title={PROMO_CODE}
                    className="text-sm font-extrabold text-[#e5c158] hover:text-[#f0d27a] tracking-wide cursor-pointer"
                  >
                    {PROMO_CODE}
                  </button>

                  <a
                    href={bm.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold text-xs sm:text-[13px] inline-flex items-center gap-1.5 transition"
                  >
                    <span>{t.bookmakers.registerBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-zinc-500 text-center mt-10">
          {t.bookmakers.legalFooter} {PROMO_CODE}.
        </p>
      </div>
    </section>
  );
};
