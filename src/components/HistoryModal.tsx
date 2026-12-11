import React from 'react';
import { X, CheckCircle2, XCircle } from 'lucide-react';
import { VERIFIED_HISTORY } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVip: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, onOpenVip }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[90vh] rounded-[24px] bg-[#121216] border border-[#e5c158]/35 p-6 shadow-2xl flex flex-col justify-between text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pe-8 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
            {t.modals.history.eyebrow}
          </span>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">
            {t.modals.history.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1">{t.modals.history.subtitle}</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pe-1 my-2">
          {VERIFIED_HISTORY.map((row, idx) => {
            const isWin = row.result.startsWith('Gagné');
            const scoreMatch = row.result.match(/\(([^)]+)\)/);
            const scorePart = scoreMatch ? ` (${scoreMatch[1]})` : '';
            const localizedResult = `${
              isWin ? t.modals.history.wonWord : t.modals.history.lostWord
            }${scorePart}`;

            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-[#0b0b0e] border border-white/[0.08] flex items-center justify-between text-xs gap-3"
              >
                <div className="flex items-center gap-3">
                  {isWin ? (
                    <CheckCircle2 className="w-4 h-4 text-[#4ade80] shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                  <div>
                    <div className="font-bold text-white text-xs sm:text-[13px]" dir="ltr">
                      {row.match}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {row.prono} · {row.date}
                    </div>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <div className="font-bold text-[#e5c158]">
                    {t.bot.oddsLabel} {row.cote}
                  </div>
                  <div className={`text-[11px] font-bold ${isWin ? 'text-[#4ade80]' : 'text-red-400'}`}>
                    {localizedResult}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-zinc-400">
            {t.modals.history.winRateLabel}{' '}
            <strong className="text-[#e5c158]" dir="ltr">
              90.9%
            </strong>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenVip();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold text-xs cursor-pointer"
            >
              {t.nav.becomeVip}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-[#191920] hover:bg-[#23232c] text-zinc-300 text-xs cursor-pointer"
            >
              {t.modals.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
