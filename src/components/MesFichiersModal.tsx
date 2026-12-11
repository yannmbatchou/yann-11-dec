import React, { useState } from 'react';
import { X, Download, RefreshCw, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import { APK_GAMES, BOOKMAKERS, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface MesFichiersModalProps {
  isOpen: boolean;
  onClose: () => void;
  unlockedApks: string[];
  clientToken: string;
  initialGameId?: string | null;
}

export const MesFichiersModal: React.FC<MesFichiersModalProps> = ({
  isOpen,
  onClose,
  unlockedApks,
  clientToken,
  initialGameId,
}) => {
  const { t } = useLanguage();
  const availableGames = APK_GAMES.filter(
    (g) => !g.isCombo && unlockedApks.includes(g.id)
  );

  const [selectedId, setSelectedId] = useState<string>(
    initialGameId && unlockedApks.includes(initialGameId)
      ? initialGameId
      : availableGames[0]?.id || 'aviator'
  );
  const [seed, setSeed] = useState(1);

  if (!isOpen) return null;

  const activeId = unlockedApks.includes(selectedId)
    ? selectedId
    : availableGames[0]?.id || 'aviator';

  const getMinesSafeCells = (s: number): number[] => {
    const picks = new Set<number>();
    let n = s * 17 + 5;
    while (picks.size < 5) {
      n = (n * 31 + 11) % 25;
      picks.add(n);
    }
    return Array.from(picks);
  };

  const getRowPicks = (rows: number, cols: number, s: number): number[] => {
    const arr: number[] = [];
    for (let r = 0; r < rows; r++) {
      arr.push((s * 7 + r * 3 + 1) % cols);
    }
    return arr;
  };

  const minesCells = getMinesSafeCells(seed);
  const appleCols = getRowPicks(5, 5, seed);
  const swamplandCols = getRowPicks(4, 5, seed + 2);
  const kamikazeMultiplier = (1.85 + ((seed * 37) % 240) / 100).toFixed(2);
  const aviatorSafeCashout = (1.75 + ((seed * 29) % 95) / 100).toFixed(2);
  const aviatorPeakMultiplier = (
    parseFloat(aviatorSafeCashout) +
    0.85 +
    ((seed * 53) % 340) / 100
  ).toFixed(2);
  const aviatorHistory = [0, 1, 2, 3, 4].map((offset) => {
    const val = 1.22 + (((seed + offset) * 67 + 19) % 480) / 100;
    return val.toFixed(2);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[24px] bg-[#121216] border border-[#e5c158]/35 p-6 sm:p-7 shadow-2xl text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pe-8 mb-6">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4ade80] mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t.modals.files.eyebrow}</span>
          </div>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">
            {t.modals.files.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            {t.modals.files.subtitle}{' '}
            <strong className="text-[#e5c158]">{PROMO_CODE}</strong>.
          </p>
        </div>

        {availableGames.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#0b0b0e] border border-white/10 text-sm text-zinc-400">
            {t.modals.files.emptyState}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Unlocked APK List & Direct Download */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableGames.map((game) => {
                const isSelected = game.id === activeId;
                const downloadHref = `/api/downloads/${encodeURIComponent(
                  game.id
                )}?clientToken=${encodeURIComponent(clientToken)}`;

                return (
                  <div
                    key={game.id}
                    onClick={() => setSelectedId(game.id)}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                      isSelected
                        ? 'bg-[#191610] border-[#e5c158]/50'
                        : 'bg-[#0b0b0e] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-white/15 bg-[#1a1a22] flex items-center justify-center">
                        {game.logoImage ? (
                          <img
                            src={game.logoImage}
                            alt={game.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover scale-105"
                          />
                        ) : (
                          <span className="text-xl">{game.icon}</span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white">{game.title}</div>
                        <div className="text-[11px] text-[#4ade80] font-semibold">
                          {t.modals.files.activeLicense}
                        </div>
                      </div>
                    </div>

                    <a
                      href={downloadHref}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3.5 py-2 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] text-xs font-extrabold inline-flex items-center gap-1.5 shrink-0 transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>APK</span>
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Live Signal Predictor Panel */}
            <div className="p-5 rounded-2xl bg-[#0b0b0e] border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#e5c158]" />
                  <h4 className="font-bold text-sm text-white">
                    {t.modals.files.livePredictorHeader} —{' '}
                    {availableGames.find((g) => g.id === activeId)?.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSeed((s) => s + 1)}
                  className="px-3.5 py-1.5 rounded-full bg-[#191922] hover:bg-[#252532] border border-white/12 text-xs font-semibold text-[#e5c158] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>
                    {t.modals.files.newSignalBtn} ({t.modals.files.roundWord} #{seed})
                  </span>
                </button>
              </div>

              {activeId === 'aviator' && (
                <div className="py-4 px-4 rounded-2xl bg-gradient-to-b from-[#1a0d12] to-[#101016] border border-[#ef4444]/30 text-center space-y-4">
                  <div
                    dir="ltr"
                    className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold"
                  >
                    {aviatorHistory.map((h, idx) => {
                      const high = parseFloat(h) >= 2.0;
                      return (
                        <span
                          key={idx}
                          className={`px-2.5 py-0.5 rounded-full border ${
                            high
                              ? 'bg-[#2a1538] border-purple-400/40 text-purple-300'
                              : 'bg-[#152033] border-sky-400/30 text-sky-300'
                          }`}
                        >
                          {h}x
                        </span>
                      );
                    })}
                  </div>

                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ef4444]/15 border border-[#ef4444]/35 text-[#f87171] text-[11px] font-extrabold uppercase tracking-wider">
                      <span>✈️</span>
                      <span>AVIATOR CRASH RADAR</span>
                    </div>
                    <div className="text-xs text-zinc-400 uppercase tracking-wider pt-1">
                      {t.modals.files.safeCashoutTarget}
                    </div>
                    <div
                      dir="ltr"
                      className="text-4xl sm:text-5xl font-black text-[#4ade80] tracking-tight"
                    >
                      ×{aviatorSafeCashout}
                    </div>
                    <div dir="ltr" className="text-xs font-semibold text-[#e5c158]">
                      Peak Flight Signal : ×{aviatorPeakMultiplier}
                    </div>
                  </div>

                  <div className="text-xs text-zinc-400">
                    {t.modals.files.stabilityIndex} #{seed} : 96%
                  </div>
                </div>
              )}

              {activeId === 'mines' && (
                <div dir="ltr" className="max-w-[240px] mx-auto grid grid-cols-5 gap-2 py-2">
                  {Array.from({ length: 25 }).map((_, idx) => {
                    const isSafe = minesCells.includes(idx);
                    return (
                      <div
                        key={idx}
                        className={`aspect-square rounded-xl flex items-center justify-center text-lg font-bold border ${
                          isSafe
                            ? 'bg-[#262013] border-[#e5c158] text-[#e5c158] shadow-md'
                            : 'bg-[#14141a] border-white/10 text-zinc-600'
                        }`}
                      >
                        {isSafe ? '⭐' : '•'}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeId === 'apple' && (
                <div dir="ltr" className="max-w-[260px] mx-auto space-y-2 py-2">
                  {appleCols.map((safeCol, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-5 gap-2">
                      {Array.from({ length: 5 }).map((_, cIdx) => (
                        <div
                          key={cIdx}
                          className={`h-10 rounded-xl flex items-center justify-center text-sm border ${
                            cIdx === safeCol
                              ? 'bg-[#133826] border-[#4ade80] text-white'
                              : 'bg-[#14141a] border-white/10 text-zinc-600'
                          }`}
                        >
                          {cIdx === safeCol ? '🍎' : '–'}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {activeId === 'kamikaze' && (
                <div className="py-5 text-center space-y-2">
                  <div className="text-xs text-zinc-400 uppercase tracking-wider">
                    {t.modals.files.safeCashoutTarget}
                  </div>
                  <div className="text-4xl font-extrabold text-[#4ade80]" dir="ltr">
                    ×{kamikazeMultiplier}
                  </div>
                  <div className="text-xs text-zinc-400">
                    {t.modals.files.stabilityIndex} #{seed} : 93%
                  </div>
                </div>
              )}

              {activeId === 'swampland' && (
                <div dir="ltr" className="max-w-[260px] mx-auto space-y-2 py-2">
                  {swamplandCols.map((safeCol, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-5 gap-2">
                      {Array.from({ length: 5 }).map((_, cIdx) => (
                        <div
                          key={cIdx}
                          className={`h-10 rounded-xl flex items-center justify-center text-sm border ${
                            cIdx === safeCol
                              ? 'bg-[#133826] border-[#4ade80] text-white'
                              : 'bg-[#14141a] border-white/10 text-zinc-600'
                          }`}
                        >
                          {cIdx === safeCol ? '🐸' : '~'}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-zinc-400">{t.modals.files.openGameOnBookmaker}</span>
                <div className="flex flex-wrap gap-2">
                  {BOOKMAKERS.map((bm) => (
                    <a
                      key={bm.id}
                      href={bm.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-[#191922] hover:bg-[#242430] border border-white/10 text-zinc-200 font-semibold inline-flex items-center gap-1.5"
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
                      <ExternalLink className="w-3 h-3 text-[#e5c158]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
