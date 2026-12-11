import React from 'react';
import { Lock, Smartphone, Sparkles, Download, CheckCircle2, FolderOpen } from 'lucide-react';
import { APK_GAMES } from '../data/mockData';
import { ApkGame } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface MarketplaceProps {
  onBuyApk: (game: ApkGame) => void;
  onOpenAuth: () => void;
  onOpenFiles: (gameId?: string) => void;
  unlockedApks: string[];
  clientToken: string;
}

export const Marketplace: React.FC<MarketplaceProps> = ({
  onBuyApk,
  onOpenAuth,
  onOpenFiles,
  unlockedApks,
  clientToken,
}) => {
  const { t } = useLanguage();
  const allFiveUnlocked = ['aviator', 'mines', 'apple', 'kamikaze', 'swampland'].every((id) =>
    unlockedApks.includes(id)
  );

  const getLocalizedSubtitle = (id: string, fallback: string) => {
    const map = t.marketplace.apkSubtitles as Record<string, string | undefined>;
    return map[id] || fallback;
  };

  return (
    <section id="marketplace" className="py-16 bg-[#08080a] border-t border-white/[0.06]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-white tracking-tight">
              {t.marketplace.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-zinc-400 mt-1.5">
              {t.marketplace.subtitle}
            </p>
          </div>

          {unlockedApks.length > 0 && (
            <button
              type="button"
              onClick={() => onOpenFiles()}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#133826] hover:bg-[#194730] border border-[#22c55e]/40 text-[#4ade80] text-xs font-extrabold transition cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" />
              <span>
                {t.marketplace.openMyFilesBtn} ({unlockedApks.length} APK)
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {APK_GAMES.map((game) => {
            const isUnlocked = game.isCombo
              ? allFiveUnlocked
              : unlockedApks.includes(game.id);

            const directDownloadUrl = !game.isCombo
              ? `/api/downloads/${encodeURIComponent(game.id)}?clientToken=${encodeURIComponent(
                  clientToken
                )}`
              : undefined;

            return (
              <div
                key={game.id}
                className={`rounded-[22px] p-6 sm:p-7 flex flex-col justify-between relative transition ${
                  isUnlocked
                    ? 'bg-[#111c16] border border-[#22c55e]/40 shadow-lg'
                    : game.isCombo
                    ? 'bg-[#191610] border border-[#e5c158]/35 shadow-[0_0_40px_rgba(229,193,88,0.08)]'
                    : 'bg-[#121216] border border-white/[0.08] hover:border-white/15'
                }`}
              >
                {game.isCombo && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3.5 py-0.5 rounded-full bg-[#e5c158] text-[#0c0c0e] text-[11px] font-extrabold shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>Combo</span>
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 rounded-full overflow-hidden flex items-center justify-center shrink-0 border ${
                        game.isCombo
                          ? 'bg-[#1a160c] border-[#e5c158]/45'
                          : 'bg-[#1a1a22] border-white/15'
                      }`}
                    >
                      {game.logoImage ? (
                        <img
                          src={game.logoImage}
                          alt={game.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover scale-105"
                        />
                      ) : (
                        <span className="text-3xl">{game.icon}</span>
                      )}
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#e5c158]">
                        <Smartphone className="w-3 h-3" />
                        <span>APK</span>
                      </div>
                      <h3 className="text-lg sm:text-[19px] font-extrabold text-white tracking-tight mt-0.5">
                        {game.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-[13px] text-zinc-400 mt-4 leading-relaxed">
                    {getLocalizedSubtitle(game.id, game.subtitle)}
                  </p>

                  <div className="mt-4">
                    {isUnlocked ? (
                      <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#4ade80]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t.marketplace.autoUnlocked}</span>
                      </div>
                    ) : (
                      <>
                        <div
                          dir="ltr"
                          className="text-2xl sm:text-[28px] font-extrabold text-[#e5c158] tracking-tight leading-tight inline-block"
                        >
                          {game.price}
                        </div>
                        <div dir="ltr" className="text-xs text-zinc-500 line-through mt-0.5">
                          {game.oldPrice}
                        </div>
                      </>
                    )}
                  </div>

                  {game.isCombo && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {APK_GAMES.filter((g) => !g.isCombo).map((item) => (
                        <span
                          key={item.id}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121216] border text-xs ${
                            item.id === 'aviator'
                              ? 'border-[#ef4444]/35 text-white font-semibold'
                              : 'border-white/10 text-zinc-200'
                          }`}
                        >
                          {item.logoImage ? (
                            <span className="w-4 h-4 rounded-full overflow-hidden shrink-0 inline-block">
                              <img
                                src={item.logoImage}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover scale-105"
                              />
                            </span>
                          ) : (
                            <span>{item.icon}</span>
                          )}
                          <span>{item.title.replace(' MC', '')}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Area: Automatic Unlock State vs Instant Mobile Money Purchase */}
                <div className="pt-6 text-center space-y-2.5">
                  {isUnlocked ? (
                    <div className="space-y-2">
                      {directDownloadUrl && (
                        <a
                          href={directDownloadUrl}
                          className="w-full py-3 px-4 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-extrabold text-xs sm:text-[13px] flex items-center justify-center gap-2 transition"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.marketplace.downloadApkNow}</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenFiles(game.isCombo ? 'aviator' : game.id)}
                        className="w-full py-2.5 px-4 rounded-full bg-[#17171d] hover:bg-[#22222c] border border-white/12 text-white font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <FolderOpen className="w-3.5 h-3.5 text-[#4ade80]" />
                        <span>{t.marketplace.openPredictorInFiles}</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onBuyApk(game)}
                        className="w-full py-3 px-4 rounded-full bg-[#17171d] hover:bg-[#212129] border border-white/12 text-white font-semibold text-xs sm:text-[13px] flex items-center justify-center gap-2 transition cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-[#e5c158]" />
                        <span>
                          {t.marketplace.buyAndUnlock} ({game.price})
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={onOpenAuth}
                        className="text-xs font-medium text-[#e5c158] hover:text-[#f0d27a] underline underline-offset-4 cursor-pointer"
                      >
                        {t.marketplace.noAccountRegister}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
