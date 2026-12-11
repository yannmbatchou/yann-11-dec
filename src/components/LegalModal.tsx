import React from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalModalProps {
  tab: 'faq' | 'cgu' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ tab, onClose }) => {
  const { t } = useLanguage();

  if (!tab) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[24px] bg-[#121216] border border-white/12 p-6 sm:p-7 shadow-2xl text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {tab === 'faq' ? (
          <div className="space-y-4 pe-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
                {t.modals.legal.faqEyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-white">{t.modals.legal.faqTitle}</h3>
            </div>

            <div className="space-y-3 text-xs sm:text-[13px] text-zinc-300">
              <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 space-y-1">
                <div className="font-bold text-white">{t.modals.legal.q1}</div>
                <p className="text-zinc-400 leading-relaxed">{t.modals.legal.a1}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 space-y-1">
                <div className="font-bold text-white">{t.modals.legal.q2}</div>
                <p className="text-zinc-400 leading-relaxed">{t.modals.legal.a2}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 space-y-1">
                <div className="font-bold text-white">{t.modals.legal.q3}</div>
                <p className="text-zinc-400 leading-relaxed">{t.modals.legal.a3}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pe-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
                {t.modals.legal.cguEyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-white">{t.modals.legal.cguTitle}</h3>
            </div>

            <div className="space-y-3 text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
              <p>{t.modals.legal.cgu1}</p>
              <p>{t.modals.legal.cgu2}</p>
              <p>{t.modals.legal.cgu3}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
