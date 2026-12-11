import React, { useState } from 'react';
import { MessageSquare, MessageCircle, Send, X, Crown, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface FloatingActionsProps {
  onOpenVip: () => void;
  onOpenContact: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenVip }) => {
  const { t } = useLanguage();
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Quick Contact & Support Popup */}
      {chatOpen && (
        <div className="w-80 sm:w-88 rounded-[22px] bg-[#121216] border border-[#e5c158]/35 p-4 shadow-2xl mb-1 text-zinc-100">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-white p-0.5 ring-1 ring-[#e5c158]/40 shrink-0">
                <img
                  src={CONTACT_INFO.logo}
                  alt="Maxime Carter Pronos"
                  className="w-full h-full object-contain rounded-[8px]"
                />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white" dir="ltr">
                  {CONTACT_INFO.brandName}
                </h4>
                <span className="text-[11px] text-[#34d399] font-medium">
                  {t.floating.onlineSupport}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="py-3 text-xs text-zinc-300 leading-relaxed">{t.floating.promptText}</p>

          <div className="space-y-2 text-xs">
            <a
              href={CONTACT_INFO.whatsappChannelUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-between transition"
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>{t.floating.followWhatsappChannel}</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={CONTACT_INFO.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold flex items-center justify-between transition"
            >
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                <span>{t.floating.telegramChannel}</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                setChatOpen(false);
                onOpenVip();
              }}
              className="w-full py-2.5 px-3.5 rounded-xl bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold flex items-center justify-between transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>{t.floating.vipPaymentMomo}</span>
              </div>
              <span>→</span>
            </button>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/10 text-[11px] text-zinc-400 text-center">
            {t.floating.bookmakerPromoLabel}{' '}
            <strong className="text-[#e5c158]">{PROMO_CODE}</strong>
          </div>
        </div>
      )}

      {/* Exact Warm-Gold Chat Bubble in bottom-right corner */}
      <button
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        title="Maxime Carter Pronos"
        className="w-14 h-14 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] flex items-center justify-center shadow-[0_8px_28px_rgba(229,193,88,0.35)] transition transform hover:scale-105 cursor-pointer"
        aria-label="Chat"
      >
        {chatOpen ? (
          <X className="w-6 h-6 stroke-[2.3]" />
        ) : (
          <MessageSquare className="w-6 h-6 stroke-[2.2]" />
        )}
      </button>
    </div>
  );
};
