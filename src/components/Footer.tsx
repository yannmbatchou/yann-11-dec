import React from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenContact: () => void;
  onOpenVip: () => void;
  onOpenHistory: () => void;
  onOpenLegal: (tab: 'faq' | 'cgu') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onOpenVip,
  onOpenHistory,
  onOpenLegal,
}) => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#060608] border-t border-white/[0.06] text-zinc-300">
      {/* Quote Banner */}
      <div className="border-b border-white/[0.06] py-16 px-4 sm:px-6 lg:px-8 text-center bg-[#09090c]">
        <div className="max-w-3xl mx-auto space-y-3">
          <h3 className="text-2xl sm:text-[28px] font-extrabold text-white tracking-tight">
            {t.footer.quoteTitle}
          </h3>
          <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            {t.footer.quoteDisclaimer}
          </p>
        </div>
      </div>

      {/* Main 3-Column Footer */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Col 1: Brand & Official Social Links */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-[#121216] border border-[#e5c158]/35 shrink-0">
                <img
                  src={CONTACT_INFO.logo}
                  alt="Maxime Carter Pronos"
                  className="w-full h-full object-cover scale-[1.04]"
                />
              </div>
              <div className="flex items-baseline gap-1.5" dir="ltr">
                <span className="text-lg font-extrabold text-white">Maxime</span>
                <span className="text-lg font-extrabold text-[#e5c158]">Carter Pronos</span>
              </div>
            </div>

            <p className="text-xs sm:text-[13px] text-zinc-400 max-w-sm leading-relaxed">
              {t.footer.brandDesc}
            </p>

            {/* NOS RÉSEAUX */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-3">
                {t.footer.ourNetworks}
              </span>
              <div className="flex flex-wrap gap-2 text-xs">
                <a
                  href={CONTACT_INFO.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121216] border border-white/10 hover:border-white/25 text-zinc-200 transition inline-flex items-center gap-1.5"
                >
                  <span>♪</span>
                  <span>TikTok</span>
                </a>

                <a
                  href={CONTACT_INFO.whatsappChannelUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121216] border border-white/10 hover:border-white/25 text-zinc-200 transition inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#34d399]" />
                  <span>{t.footer.whatsappChannel}</span>
                </a>

                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121216] border border-white/10 hover:border-white/25 text-zinc-200 transition inline-flex items-center gap-1.5"
                >
                  <span className="font-bold">f</span>
                  <span>Facebook</span>
                </a>

                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121216] border border-white/10 hover:border-white/25 text-zinc-200 transition inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>

                <a
                  href={CONTACT_INFO.snapchatUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121216] border border-white/10 hover:border-white/25 text-zinc-200 transition inline-flex items-center gap-1.5"
                >
                  <span>👻</span>
                  <span>Snapchat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: NAVIGATION */}
          <div className="md:col-span-3 space-y-3.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block">
              {t.footer.navigationHeader}
            </span>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('matchs-du-jour')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.nav.dailySlip}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('abonnements')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.nav.subscriptions}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('marketplace')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.nav.marketplace}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('bookmakers')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.nav.bookmakers}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.footer.archives}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVip}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.footer.vipPayment}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: LÉGAL & AIDE */}
          <div className="md:col-span-4 space-y-3.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block">
              {t.footer.legalHelpHeader}
            </span>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('faq')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.footer.faq}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('cgu')}
                  className="text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  {t.footer.cgu}
                </button>
              </li>
            </ul>

            <p className="text-xs text-zinc-500 leading-relaxed pt-2">
              {t.footer.responsibleGaming}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-6 text-center text-xs text-zinc-500">
        © 2026 Maxime Carter Pronos — {t.footer.allRightsReserved}
      </div>
    </footer>
  );
};
