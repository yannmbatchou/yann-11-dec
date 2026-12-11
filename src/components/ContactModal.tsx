import React from 'react';
import { X, MessageCircle, Send, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-[24px] bg-[#121216] border border-[#e5c158]/35 p-6 sm:p-7 shadow-2xl text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pe-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-1">
            {t.modals.contact.eyebrow}
          </span>
          <h3 className="text-2xl font-extrabold text-white tracking-tight" dir="ltr">
            Maxime Carter Pronos
          </h3>
          <p className="text-xs text-zinc-400 mt-1">{t.modals.contact.subtitle}</p>
        </div>

        <div className="space-y-2.5">
          <a
            href={CONTACT_INFO.whatsappChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-[#0b0b0e] border border-white/10 hover:border-emerald-500/40 text-white flex items-center justify-between transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">
                  {t.modals.contact.officialWhatsappChannel}
                </div>
                <div className="text-xs text-emerald-400">{t.modals.contact.freePicksDaily}</div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-400" />
          </a>

          <a
            href={CONTACT_INFO.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="p-3.5 rounded-2xl bg-[#0b0b0e] border border-white/10 hover:border-sky-500/40 text-white flex items-center justify-between transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
                <Send className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-white">
                  {t.modals.contact.telegramChannel}
                </div>
                <div className="text-xs text-sky-400" dir="ltr">
                  @Maxime_Mindset
                </div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-400" />
          </a>

          <div className="grid grid-cols-3 gap-2 pt-2">
            <a
              href={CONTACT_INFO.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[#0b0b0e] border border-white/10 hover:border-white/25 text-center text-xs transition"
            >
              <div className="font-bold text-white">TikTok</div>
              <div className="text-[10px] text-zinc-400 mt-0.5" dir="ltr">
                @maximeprono7
              </div>
            </a>

            <a
              href={CONTACT_INFO.snapchatUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[#0b0b0e] border border-white/10 hover:border-white/25 text-center text-xs transition"
            >
              <div className="font-bold text-white">Snapchat</div>
              <div className="text-[10px] text-zinc-400 mt-0.5" dir="ltr">
                maxime_carter02
              </div>
            </a>

            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl bg-[#0b0b0e] border border-white/10 hover:border-white/25 text-center text-xs transition"
            >
              <div className="font-bold text-white">Facebook</div>
              <div className="text-[10px] text-zinc-400 mt-0.5">
                {t.modals.contact.officialPage}
              </div>
            </a>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <span>{t.modals.contact.support247}</span>
          <button
            type="button"
            onClick={onClose}
            className="text-[#e5c158] hover:text-[#f0d27a] font-bold cursor-pointer"
          >
            {t.modals.close}
          </button>
        </div>
      </div>
    </div>
  );
};
