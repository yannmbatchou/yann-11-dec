import React, { useState } from 'react';
import { Bot, ShieldCheck, Copy, Check, ExternalLink, RefreshCw, Crown, Lock } from 'lucide-react';
import { BOOKMAKERS, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface MatchPrediction {
  match: string;
  league: string;
  time: string;
  prediction: string;
  odds: number;
  confidence: number;
  reason: string;
}

interface CouponStrategy {
  id: 'safe' | 'balanced' | 'big_odds' | 'goals';
  name: string;
  badge: string;
  vipOnly?: boolean;
  desc: string;
  oddsTarget: string;
  confidence: string;
  matches: MatchPrediction[];
}

interface PronoBotProps {
  onOpenVip: () => void;
  vipActive: boolean;
}

export const PronoBot: React.FC<PronoBotProps> = ({ onOpenVip, vipActive }) => {
  const { t } = useLanguage();
  const [selectedStrategyId, setSelectedStrategyId] = useState<'safe' | 'balanced' | 'big_odds' | 'goals'>('safe');
  const [betAmount, setBetAmount] = useState<number>(10000);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const strategies: CouponStrategy[] = [
    {
      id: 'safe',
      name: t.bot.strategies.safe.name,
      badge: t.bot.strategies.safe.badge,
      vipOnly: false,
      desc: t.bot.strategies.safe.desc,
      oddsTarget: t.bot.strategies.safe.oddsTarget,
      confidence: '94%',
      matches: [
        {
          match: 'Fenerbahçe SK vs Slavia Prague',
          league: 'UEFA Champions League',
          time: '17:45',
          prediction: t.bot.strategies.safe.m1Pred,
          odds: 1.51,
          confidence: 96,
          reason: t.bot.strategies.safe.m1Reason,
        },
        {
          match: 'Arsenal vs Lille OSC',
          league: 'UEFA Champions League',
          time: '20:00',
          prediction: t.bot.strategies.safe.m2Pred,
          odds: 1.53,
          confidence: 93,
          reason: t.bot.strategies.safe.m2Reason,
        },
      ],
    },
    {
      id: 'balanced',
      name: t.bot.strategies.balanced.name,
      badge: t.bot.strategies.balanced.badge,
      vipOnly: true,
      desc: t.bot.strategies.balanced.desc,
      oddsTarget: t.bot.strategies.balanced.oddsTarget,
      confidence: '89%',
      matches: [
        {
          match: 'Real Madrid vs Villarreal',
          league: 'La Liga',
          time: '20:00',
          prediction: t.bot.strategies.balanced.m1Pred,
          odds: 1.55,
          confidence: 90,
          reason: t.bot.strategies.balanced.m1Reason,
        },
        {
          match: 'Liverpool vs Manchester City',
          league: 'Premier League',
          time: '16:30',
          prediction: t.bot.strategies.balanced.m2Pred,
          odds: 2.56,
          confidence: 86,
          reason: t.bot.strategies.balanced.m2Reason,
        },
        {
          match: 'Levante UD vs Séville',
          league: 'La Liga',
          time: '20:00',
          prediction: t.bot.strategies.balanced.m3Pred,
          odds: 1.49,
          confidence: 91,
          reason: t.bot.strategies.balanced.m3Reason,
        },
      ],
    },
    {
      id: 'big_odds',
      name: t.bot.strategies.big_odds.name,
      badge: t.bot.strategies.big_odds.badge,
      vipOnly: true,
      desc: t.bot.strategies.big_odds.desc,
      oddsTarget: t.bot.strategies.big_odds.oddsTarget,
      confidence: '78%',
      matches: [
        {
          match: 'Al Nassr vs Neftchi',
          league: 'AFC Champions League',
          time: '19:15',
          prediction: t.bot.strategies.big_odds.m1Pred,
          odds: 11.0,
          confidence: 80,
          reason: t.bot.strategies.big_odds.m1Reason,
        },
        {
          match: 'Bournemouth vs Sturm Graz',
          league: 'UEFA Europa League',
          time: '20:00',
          prediction: t.bot.strategies.big_odds.m2Pred,
          odds: 13.0,
          confidence: 76,
          reason: t.bot.strategies.big_odds.m2Reason,
        },
      ],
    },
    {
      id: 'goals',
      name: t.bot.strategies.goals.name,
      badge: t.bot.strategies.goals.badge,
      vipOnly: true,
      desc: t.bot.strategies.goals.desc,
      oddsTarget: t.bot.strategies.goals.oddsTarget,
      confidence: '91%',
      matches: [
        {
          match: 'Roma vs Real Madrid',
          league: 'UEFA Champions League',
          time: '19:45',
          prediction: t.bot.strategies.goals.m1Pred,
          odds: 1.98,
          confidence: 91,
          reason: t.bot.strategies.goals.m1Reason,
        },
        {
          match: 'Galatasaray vs Barcelone',
          league: 'UEFA Champions League',
          time: '19:45',
          prediction: t.bot.strategies.goals.m2Pred,
          odds: 1.81,
          confidence: 92,
          reason: t.bot.strategies.goals.m2Reason,
        },
      ],
    },
  ];

  const activeStrategy = strategies.find((s) => s.id === selectedStrategyId) || strategies[0];
  const isLocked = Boolean(activeStrategy.vipOnly && !vipActive);

  const totalOdds = activeStrategy.matches.reduce((acc, curr) => acc * curr.odds, 1);
  const formattedOdds = totalOdds.toFixed(2);
  const potentialGains = Math.round(betAmount * totalOdds).toLocaleString('fr-FR');

  const handleRefresh = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 600);
  };

  const handleCopySelection = () => {
    const summary = activeStrategy.matches
      .map((m) => `${m.match} : ${m.prediction} (@${m.odds})`)
      .join(' | ');
    navigator.clipboard.writeText(
      `${activeStrategy.name} (${formattedOdds}) — ${summary} — ${PROMO_CODE}`
    );
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="pronobot" className="py-16 bg-[#08080a] border-t border-white/[0.06]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1.5">
              {t.bot.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-white tracking-tight leading-tight">
              {t.bot.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-1 max-w-2xl">
              {t.bot.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121216] border border-white/10 hover:border-[#e5c158]/40 text-xs font-semibold text-zinc-200 transition cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#e5c158] ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{t.bot.recalculateBtn}</span>
          </button>
        </div>

        {/* Strategy Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
          {strategies.map((strat) => {
            const isSelected = strat.id === selectedStrategyId;
            const stratLocked = strat.vipOnly && !vipActive;
            return (
              <button
                type="button"
                key={strat.id}
                onClick={() => setSelectedStrategyId(strat.id)}
                className={`p-4 rounded-[18px] text-start transition cursor-pointer border ${
                  isSelected
                    ? 'bg-[#191610] border-[#e5c158]/50 shadow-lg'
                    : 'bg-[#121216] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#e5c158]">
                    {strat.badge}
                  </span>
                  {stratLocked && <Lock className="w-3.5 h-3.5 text-zinc-400" />}
                </div>
                <div className="font-bold text-sm text-white mt-1">{strat.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">{strat.oddsTarget}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Generated Selections or Automatic VIP Gate */}
          <div className="lg:col-span-8 rounded-[22px] bg-[#121216] border border-white/[0.08] p-5 sm:p-7 space-y-5 relative overflow-hidden">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#262013] border border-[#e5c158]/30 flex items-center justify-center text-[#e5c158] shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{activeStrategy.name}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{activeStrategy.desc}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#34d399] shrink-0">
                {t.bot.reliability} {activeStrategy.confidence}
              </span>
            </div>

            {isLocked ? (
              <div className="py-12 px-4 text-center space-y-4">
                <Lock className="w-8 h-8 text-[#e5c158] mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-lg font-extrabold text-white">
                    {t.bot.lockedTitle} ({activeStrategy.oddsTarget})
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                    {t.bot.lockedDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenVip}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-extrabold text-xs sm:text-sm transition cursor-pointer"
                >
                  <Crown className="w-4 h-4" />
                  <span>{t.bot.unlockWithMomoBtn}</span>
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3.5">
                  {activeStrategy.matches.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/[0.07] space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span dir="ltr">
                          {item.league} · {item.time}
                        </span>
                        <span className="text-[#34d399] font-semibold">
                          {t.bot.confidenceLabel} {item.confidence}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-white" dir="ltr">
                          {item.match}
                        </h4>
                        <span className="text-sm font-extrabold text-[#e5c158]">
                          {t.bot.oddsLabel} {item.odds}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] text-xs flex flex-wrap items-center justify-between gap-2">
                        <span className="text-zinc-300">
                          {t.bot.optimalPick}{' '}
                          <strong className="text-[#e5c158]">{item.prediction}</strong>
                        </span>
                      </div>

                      <p className="text-[11.5px] text-zinc-400 leading-relaxed">
                        {t.bot.analysisLabel} {item.reason}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <ShieldCheck className="w-4 h-4 text-[#34d399]" />
                    <span>
                      {t.bot.officialPromoInfo}{' '}
                      <strong className="text-[#e5c158]">{PROMO_CODE}</strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySelection}
                    className="px-4 py-2 rounded-full bg-[#191920] hover:bg-[#22222b] border border-white/10 text-white font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34d399]" />
                        <span className="text-[#34d399]">{t.bot.selectionCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#e5c158]" />
                        <span>{t.bot.copyBotPick}</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right: Gain Simulator & Exact 3 Partner Bookmaker Links */}
          <div className="lg:col-span-4 rounded-[22px] bg-[#191610] border border-[#e5c158]/35 p-5 sm:p-7 space-y-5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158]">
                {t.bot.calcEyebrow}
              </div>
              <h3 className="text-xl font-extrabold text-white mt-1">{t.bot.calcTitle}</h3>
            </div>

            <div className="p-4 rounded-2xl bg-[#0c0c0f] border border-white/[0.08] space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{t.bot.totalCombinedOdds}</span>
                <strong className="text-lg font-extrabold text-[#e5c158]" dir="ltr">
                  {formattedOdds}
                </strong>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-zinc-400">{t.bot.simulatedStake}</span>
                  <strong className="text-white font-bold" dir="ltr">
                    {betAmount.toLocaleString('fr-FR')} FCFA
                  </strong>
                </div>
                <div className="grid grid-cols-4 gap-1.5" dir="ltr">
                  {[2000, 5000, 10000, 50000].map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setBetAmount(amt)}
                      className={`py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                        betAmount === amt
                          ? 'bg-[#e5c158] text-[#0c0c0e]'
                          : 'bg-[#18181e] text-zinc-300 hover:bg-[#23232b]'
                      }`}
                    >
                      {amt / 1000}k
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-zinc-300 font-semibold">{t.bot.potentialGain}</span>
                <strong className="text-xl font-extrabold text-[#4ade80]" dir="ltr">
                  {potentialGains} F
                </strong>
              </div>
            </div>

            <div className="space-y-2">
              {BOOKMAKERS.map((bm) => (
                <a
                  key={bm.id}
                  href={bm.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-full bg-[#121216] hover:bg-[#1b1b21] border border-white/12 text-white font-semibold text-xs flex items-center justify-between transition"
                >
                  <span className="inline-flex items-center gap-2">
                    {bm.logoImage && (
                      <span className="w-5 h-5 rounded-md overflow-hidden shrink-0 inline-block border border-white/10">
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
                      {t.bot.betOnWithCode} {bm.name} ({PROMO_CODE})
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#e5c158]" />
                </a>
              ))}
            </div>

            {!vipActive && (
              <button
                type="button"
                onClick={onOpenVip}
                className="w-full py-3 px-4 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Crown className="w-4 h-4" />
                <span>{t.bot.unlockAllVipSignals}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
