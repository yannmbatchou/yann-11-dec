import React, { useState } from 'react';
import { Lock, Crown, Copy, Check, ExternalLink, Layers, CheckCircle2, Send } from 'lucide-react';
import { PROMO_CODE, BOOKMAKERS, CONTACT_INFO } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface MatchsDuJourProps {
  onOpenVip: () => void;
  vipActive: boolean;
}

export const MatchsDuJour: React.FC<MatchsDuJourProps> = ({ onOpenVip, vipActive }) => {
  const { t } = useLanguage();
  const [copiedFree, setCopiedFree] = useState(false);
  const [copiedVip, setCopiedVip] = useState(false);

  const copyCode = (code: string, type: 'free' | 'vip') => {
    navigator.clipboard.writeText(code);
    if (type === 'free') {
      setCopiedFree(true);
      setTimeout(() => setCopiedFree(false), 2500);
    } else {
      setCopiedVip(true);
      setTimeout(() => setCopiedVip(false), 2500);
    }
  };

  const scrollToAbonnements = () => {
    const el = document.getElementById('abonnements');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="matchs-du-jour" className="py-14 lg:py-16 bg-[#08080a]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#34d399] mb-1.5">
              <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#34d399]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
              </span>
              <span>{t.matchs.liveBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-white tracking-tight leading-tight">
              {t.matchs.title}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">{t.matchs.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={scrollToAbonnements}
            className="text-xs sm:text-sm font-bold text-[#e5c158] hover:text-[#f0d27a] transition cursor-pointer shrink-0"
          >
            {t.matchs.seeAll}
          </button>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT CARD: FREE Public Ticket */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#111115] border border-white/10 p-3 sm:p-4 shadow-2xl">
            <div className="rounded-[18px] bg-[#1c2b3b] text-white p-4 sm:p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <span className="absolute -top-2 left-0 z-10 px-2 py-0.5 rounded-full bg-[#24374c] border border-white/15 text-[9.5px] font-extrabold uppercase tracking-wider text-white">
                      FREE
                    </span>
                    <div className="w-11 h-11 rounded-full bg-[#273a4f] flex items-center justify-center mt-1">
                      <Layers className="w-5 h-5 text-slate-300" />
                    </div>
                    <span className="w-4 h-4 rounded-full bg-[#3b82f6] text-white flex items-center justify-center absolute -bottom-0.5 -right-0.5 ring-2 ring-[#1c2b3b]">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  </div>
                  <div className="pt-1">
                    <div className="text-[11.5px] text-slate-300/80" dir="ltr">
                      20.10.2026 (09:08)
                    </div>
                    <div className="text-[17px] font-bold text-white leading-snug">
                      {t.matchs.accumulator}
                    </div>
                    <div className="text-[11px] text-slate-300/80" dir="ltr">
                      № 89164551323
                    </div>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-[#4f6ef7] text-white text-[10px] font-extrabold uppercase">
                  UCL
                </span>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-1.5 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200 font-medium flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    {t.matchs.eventsCount}
                  </span>
                  <span className="font-semibold text-white">{t.matchs.completedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300/80">{t.matchs.oddsLabel}</span>
                  <span className="font-bold text-white" dir="ltr">
                    2.31
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300/80">{t.matchs.stakeLabel}</span>
                  <span className="font-bold text-white" dir="ltr">
                    200 000 F
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300/80">{t.matchs.potentialWinnings}</span>
                  <span className="font-bold text-white" dir="ltr">
                    462 060 F
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300/80">{t.matchs.statusLabel}</span>
                  <span className="font-semibold text-[#60a5fa]">{t.matchs.acceptedStatus}</span>
                </div>
              </div>

              {/* Match 1 */}
              <div className="rounded-xl bg-[#233549] p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[11px] text-slate-300/90 leading-snug">
                    <div>{t.matchs.uclLeague}</div>
                    <div dir="ltr">20.10.2026 (17:45)</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#4f6ef7] text-white text-[9.5px] font-extrabold uppercase">
                    UCL
                  </span>
                </div>

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-3 py-1 text-sm font-bold text-white"
                >
                  <span className="text-right">Fenerbahçe SK</span>
                  <span className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-[10px] font-extrabold text-amber-300 shrink-0">
                    FB
                  </span>
                  <span className="text-xs font-extrabold text-slate-200">VS</span>
                  <span className="w-7 h-7 rounded-full bg-red-500/20 border border-red-400/40 flex items-center justify-center text-[10px] font-extrabold text-red-300 shrink-0">
                    SP
                  </span>
                  <span className="text-left">Slavia Prague</span>
                </div>

                <div className="pt-2.5 border-t border-white/10 space-y-1 text-[12.5px]">
                  <div className="flex items-center justify-between font-semibold text-white gap-2">
                    <span>{t.matchs.pick1}</span>
                    <span dir="ltr">1.51</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300/80">{t.matchs.statusLabel}</span>
                    <span className="text-[#60a5fa] font-semibold">{t.matchs.acceptedStatus}</span>
                  </div>
                </div>
              </div>

              {/* Match 2 */}
              <div className="rounded-xl bg-[#233549] p-3.5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[11px] text-slate-300/90 leading-snug">
                    <div>{t.matchs.uclLeague}</div>
                    <div dir="ltr">20.10.2026 (20:00)</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#4f6ef7] text-white text-[9.5px] font-extrabold uppercase">
                    UCL
                  </span>
                </div>

                <div
                  dir="ltr"
                  className="flex items-center justify-center gap-3 py-1 text-sm font-bold text-white"
                >
                  <span className="text-right">Arsenal</span>
                  <span className="w-7 h-7 rounded-full bg-red-600/25 border border-red-400/40 flex items-center justify-center text-[10px] font-extrabold text-red-200 shrink-0">
                    ARS
                  </span>
                  <span className="text-xs font-extrabold text-slate-200">VS</span>
                  <span className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-300/40 flex items-center justify-center text-[10px] font-extrabold text-blue-200 shrink-0">
                    LOSC
                  </span>
                  <span className="text-left">Lille OSC</span>
                </div>

                <div className="pt-2.5 border-t border-white/10 space-y-1 text-[12.5px]">
                  <div className="flex items-center justify-between font-semibold text-white gap-2">
                    <span>{t.matchs.pick2}</span>
                    <span dir="ltr">1.53</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300/80">{t.matchs.statusLabel}</span>
                    <span className="text-[#60a5fa] font-semibold">{t.matchs.acceptedStatus}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bookmaker & Copy Actions */}
            <div className="mt-3 space-y-2">
              <button
                type="button"
                onClick={() => copyCode('89164551323', 'free')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#18181f] hover:bg-[#22222b] text-zinc-200 text-xs font-semibold border border-white/10 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                {copiedFree ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#34d399]" />
                    <span>{t.matchs.copiedFreeNumber}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#e5c158]" />
                    <span>{t.matchs.copyFreeNumber}</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                {BOOKMAKERS.map((bm) => (
                  <a
                    key={bm.id}
                    href={bm.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-2 rounded-xl bg-[#18181f] hover:bg-[#e5c158] hover:text-[#0c0c0e] text-zinc-200 border border-white/10 text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    {bm.logoImage && (
                      <span className="w-4 h-4 rounded-sm overflow-hidden shrink-0 inline-block">
                        <img
                          src={bm.logoImage}
                          alt={bm.name}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            bm.id === '1xbet' ? 'scale-110' : 'scale-105'
                          }`}
                        />
                      </span>
                    )}
                    <span>{bm.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Locked VIP before payment -> Automatically Unlocked VIP Coupon Slip after payment */}
          {!vipActive ? (
            <div className="lg:col-span-7 rounded-[24px] bg-[#0d0d10] border border-[#e5c158]/20 min-h-[420px] lg:min-h-[540px] p-6 sm:p-10 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl">
              <div className="absolute top-6 left-6 select-none pointer-events-none">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#332914] text-[#e5c158] text-xs font-bold blur-[1.5px] opacity-80">
                  <Crown className="w-3.5 h-3.5" />
                  VIP
                </span>
              </div>

              <div className="w-64 h-36 bg-[#e5c158]/[0.07] rounded-full blur-3xl absolute pointer-events-none" />

              <Lock className="w-7 h-7 text-[#e5c158] mb-3.5 relative z-10 stroke-[2]" />

              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-5 relative z-10">
                {t.matchs.unlockVipTitle}
              </h3>

              <button
                type="button"
                onClick={onOpenVip}
                className="w-full max-w-[290px] py-3.5 px-6 rounded-xl bg-[#d9b656] hover:bg-[#e5c158] text-[#0c0c0e] font-bold text-xs sm:text-[13.5px] shadow-[0_8px_30px_rgba(229,193,88,0.18)] transition flex items-center justify-center gap-2 cursor-pointer relative z-10"
              >
                <Crown className="w-4 h-4 stroke-[2.2]" />
                <span>{t.matchs.unlockVipBtn}</span>
              </button>
            </div>
          ) : (
            <div className="lg:col-span-7 rounded-[24px] bg-[#191610] border border-[#e5c158]/45 p-4 sm:p-6 shadow-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e5c158]/20">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#4ade80]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.matchs.vipAutoUnlockedBanner}</span>
                </div>
                <span className="px-3 py-0.5 rounded-full bg-[#e5c158] text-[#0c0c0e] text-[11px] font-extrabold">
                  {t.matchs.vipComboBadge}
                </span>
              </div>

              {/* Unlocked VIP Bet Slip */}
              <div className="rounded-[18px] bg-[#1c2b3b] text-white p-4 sm:p-5 space-y-4 border border-[#e5c158]/25">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#e5c158] font-bold">{t.matchs.vipTicketHeader}</div>
                    <div className="text-lg font-extrabold text-white mt-0.5">
                      {t.matchs.vipHighConfidence}
                    </div>
                    <div className="text-xs text-slate-300 font-mono" dir="ltr">
                      № 894120775
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="text-xs text-slate-300">{t.matchs.vipPotentialLabel}</div>
                    <div className="text-xl font-extrabold text-[#4ade80]" dir="ltr">
                      785 000 F
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-xl bg-[#233549] p-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-white" dir="ltr">
                        Real Madrid vs Villarreal
                      </div>
                      <div className="text-xs text-[#e5c158] font-semibold mt-0.5">
                        {t.matchs.vipPick1}
                      </div>
                    </div>
                    <span className="font-extrabold text-white bg-black/25 px-2.5 py-1 rounded-lg" dir="ltr">
                      1.82
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#233549] p-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-white" dir="ltr">
                        Liverpool vs Manchester City
                      </div>
                      <div className="text-xs text-[#e5c158] font-semibold mt-0.5">
                        {t.matchs.vipPick2}
                      </div>
                    </div>
                    <span className="font-extrabold text-white bg-black/25 px-2.5 py-1 rounded-lg" dir="ltr">
                      2.38
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#233549] p-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <div>
                      <div className="font-bold text-white" dir="ltr">
                        Galatasaray vs FC Barcelone
                      </div>
                      <div className="text-xs text-[#e5c158] font-semibold mt-0.5">
                        {t.matchs.vipPick3}
                      </div>
                    </div>
                    <span className="font-extrabold text-white bg-black/25 px-2.5 py-1 rounded-lg" dir="ltr">
                      1.81
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions on Unlocked VIP Ticket */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => copyCode('894120775', 'vip')}
                  className="px-4 py-2.5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedVip ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.matchs.vipCodeCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.matchs.copyVipCode}</span>
                    </>
                  )}
                </button>

                {BOOKMAKERS.map((bm) => (
                  <a
                    key={bm.id}
                    href={bm.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2.5 rounded-full bg-[#121216] hover:bg-[#1e1e26] border border-white/12 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
                  >
                    {bm.logoImage && (
                      <span className="w-4 h-4 rounded-sm overflow-hidden shrink-0 inline-block">
                        <img
                          src={bm.logoImage}
                          alt={bm.name}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            bm.id === '1xbet' ? 'scale-110' : 'scale-105'
                          }`}
                        />
                      </span>
                    )}
                    <span>
                      {t.matchs.betOn} {bm.name} ({PROMO_CODE})
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#e5c158]" />
                  </a>
                ))}

                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-300 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.matchs.vipTelegramChannel}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
