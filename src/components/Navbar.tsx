import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Send,
  Crown,
  FolderDown,
  CheckCircle2,
  Check,
  Globe,
} from 'lucide-react';
import { CONTACT_INFO, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenVip: () => void;
  onOpenContact: () => void;
  onOpenFiles: () => void;
  onCopyPromo: () => void;
  vipActive: boolean;
  unlockedApksCount: number;
  userEmail: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  onOpenVip,
  onOpenContact,
  onOpenFiles,
  onCopyPromo,
  vipActive,
  unlockedApksCount,
  userEmail,
}) => {
  const { lang, setLang, t, currentLanguage, languages } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');
  const [langOpen, setLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (mobileLangRef.current && !mobileLangRef.current.contains(e.target as Node)) {
        setMobileLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollTo = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0b0b0e]/95 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] gap-3">
          {/* Left: Exact SF Pronostics Logo & Brand Placement */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-[10px] overflow-hidden bg-[#121216] border border-[#e5c158]/35 shadow-sm shrink-0 flex items-center justify-center">
              <img
                src={CONTACT_INFO.logo}
                alt="Maxime Carter Pronos"
                className="w-full h-full object-cover scale-[1.04]"
              />
            </div>
            <div className="flex items-baseline gap-1.5 whitespace-nowrap" dir="ltr">
              <span className="text-[16px] sm:text-[17px] font-extrabold tracking-tight text-white">
                Maxime
              </span>
              <span className="text-[16px] sm:text-[17px] font-extrabold tracking-tight text-[#e5c158]">
                Carter Pronos
              </span>
            </div>
          </button>

          {/* Center: Exact 7 Navigation Links of sfpronostics.com */}
          <nav className="hidden xl:flex items-center gap-1 text-[13.5px]">
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className={`px-3.5 py-1.5 rounded-full font-semibold transition cursor-pointer ${
                activeNav === 'hero'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('matchs-du-jour')}
              className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer leading-tight ${
                activeNav === 'matchs-du-jour'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.dailySlip}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('coupons-gagnes')}
              className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer leading-tight ${
                activeNav === 'coupons-gagnes'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.winningPicks}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('abonnements')}
              className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
                activeNav === 'abonnements'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.subscriptions}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('marketplace')}
              className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
                activeNav === 'marketplace'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.marketplace}
            </button>
            <button
              type="button"
              onClick={() => scrollTo('bookmakers')}
              className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${
                activeNav === 'bookmakers'
                  ? 'bg-[#2b2314] text-[#e5c158]'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              {t.nav.bookmakers}
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-3 py-1.5 rounded-full font-medium text-zinc-300 hover:text-white transition cursor-pointer"
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Right: Exact 3 Pills of sfpronostics.com (+ Mes fichiers badge if APKs unlocked) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {unlockedApksCount > 0 && (
              <button
                type="button"
                onClick={onOpenFiles}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#4ade80] bg-[#133826]/70 border border-[#22c55e]/35 hover:bg-[#133826] rounded-full transition cursor-pointer"
              >
                <FolderDown className="w-3.5 h-3.5" />
                <span>
                  {t.nav.myFiles} ({unlockedApksCount})
                </span>
              </button>
            )}

            {/* 8-Language Selector Dropdown matching SF Pronostics header pill */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-[#111115] border border-white/12 hover:border-white/25 rounded-full transition cursor-pointer"
              >
                <span>{currentLanguage.nativeName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div
                  dir="ltr"
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#141419] border border-white/12 py-1.5 shadow-2xl z-50 text-xs overflow-hidden"
                >
                  {languages.map((item) => {
                    const isSelected = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 hover:bg-white/[0.06] flex items-center justify-between gap-2 transition cursor-pointer ${
                          isSelected ? 'bg-[#2b2314]/60 text-[#e5c158] font-bold' : 'text-zinc-200'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm leading-none">{item.flag}</span>
                          <span>{item.nativeName}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-zinc-500">
                            {item.shortCode}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#e5c158]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Se connecter / Mon compte */}
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-4 py-2 text-xs sm:text-[13px] font-semibold text-white bg-[#111115] border border-white/14 hover:border-white/30 rounded-full transition cursor-pointer leading-tight"
            >
              {userEmail ? userEmail.split('@')[0] : t.nav.login}
            </button>

            {/* Devenir VIP / VIP Actif */}
            <button
              type="button"
              onClick={vipActive ? () => scrollTo('matchs-du-jour') : onOpenVip}
              className={`px-5 py-2 text-xs sm:text-[13px] font-bold rounded-full transition cursor-pointer leading-tight shadow-sm flex items-center gap-1.5 ${
                vipActive
                  ? 'bg-[#133826] text-[#4ade80] border border-[#22c55e]/40 hover:bg-[#184630]'
                  : 'bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e]'
              }`}
            >
              {vipActive ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.nav.vipActive}</span>
                </>
              ) : (
                <span>{t.nav.becomeVip}</span>
              )}
            </button>
          </div>

          {/* Mobile Controls (includes quick language selector + VIP + Menu) */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            {unlockedApksCount > 0 && (
              <button
                type="button"
                onClick={onOpenFiles}
                className="px-2.5 py-1.5 text-[11px] font-bold text-[#4ade80] bg-[#133826] border border-[#22c55e]/40 rounded-full cursor-pointer"
              >
                APK ({unlockedApksCount})
              </button>
            )}

            {/* Quick Mobile Language Switcher */}
            <div ref={mobileLangRef} className="relative">
              <button
                type="button"
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
                className="px-2.5 py-1.5 text-[11px] font-semibold text-zinc-200 bg-[#111115] border border-white/12 rounded-full flex items-center gap-1 cursor-pointer"
                aria-label={t.nav.languageLabel}
              >
                <Globe className="w-3 h-3 text-[#e5c158]" />
                <span>{currentLanguage.shortCode}</span>
              </button>

              {mobileLangOpen && (
                <div
                  dir="ltr"
                  className="absolute right-0 mt-2 w-44 rounded-2xl bg-[#141419] border border-white/12 py-1.5 shadow-2xl z-50 text-xs overflow-hidden"
                >
                  {languages.map((item) => {
                    const isSelected = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code);
                          setMobileLangOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 hover:bg-white/[0.06] flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected ? 'bg-[#2b2314]/60 text-[#e5c158] font-bold' : 'text-zinc-200'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{item.flag}</span>
                          <span>{item.nativeName}</span>
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#e5c158]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={vipActive ? () => scrollTo('matchs-du-jour') : onOpenVip}
              className={`px-3 py-1.5 text-xs font-bold rounded-full cursor-pointer ${
                vipActive
                  ? 'bg-[#133826] text-[#4ade80] border border-[#22c55e]/40'
                  : 'bg-[#e5c158] text-[#0c0c0e]'
              }`}
            >
              {vipActive ? t.nav.vipActive : t.nav.becomeVip}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5 transition cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c10] border-b border-white/10 px-4 pt-3 pb-6 space-y-1.5">
          <div className="p-3 bg-[#191610] border border-[#e5c158]/30 rounded-xl flex items-center justify-between mb-3">
            <div>
              <div className="text-[11px] text-zinc-400">{t.nav.officialPromoLabel}</div>
              <div className="text-base font-extrabold text-[#e5c158]">{PROMO_CODE}</div>
            </div>
            <button
              type="button"
              onClick={onCopyPromo}
              className="px-3 py-1.5 bg-[#e5c158] text-[#0c0c0e] text-xs font-bold rounded-full cursor-pointer"
            >
              {t.nav.copy}
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-semibold text-[#e5c158] bg-[#2b2314]"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('matchs-du-jour')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.dailySlip}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('coupons-gagnes')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.winningPicks}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('abonnements')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.subscriptions}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('marketplace')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.marketplace}
          </button>
          <button
            type="button"
            onClick={() => scrollTo('bookmakers')}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.bookmakers}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:bg-white/5"
          >
            {t.nav.contact}
          </button>

          {unlockedApksCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenFiles();
              }}
              className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-bold text-[#4ade80] bg-[#133826]/60"
            >
              {t.nav.myFiles} APK ({unlockedApksCount} {t.nav.unlockedLabel})
            </button>
          )}

          {/* Language Grid inside Mobile Menu */}
          <div className="pt-3 mt-2 border-t border-white/10">
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
              {t.nav.languageLabel}
            </div>
            <div className="grid grid-cols-4 gap-1.5" dir="ltr">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition cursor-pointer flex items-center justify-center gap-1 ${
                    lang === item.code
                      ? 'bg-[#2b2314] border-[#e5c158] text-[#e5c158]'
                      : 'bg-[#121216] border-white/10 text-zinc-300'
                  }`}
                >
                  <span>{item.flag}</span>
                  <span>{item.shortCode}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (vipActive) {
                  scrollTo('matchs-du-jour');
                } else {
                  onOpenVip();
                }
              }}
              className="w-full py-2.5 bg-[#e5c158] text-[#0c0c0e] font-bold text-sm rounded-full flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4" />
              <span>{vipActive ? t.nav.viewVipPicks : t.nav.becomeVip}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full py-2.5 bg-[#121216] border border-white/12 text-white font-medium text-sm rounded-full"
            >
              {userEmail ? `${t.nav.connectedAs} : ${userEmail}` : t.nav.login}
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={CONTACT_INFO.whatsappChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.footer.whatsappChannel}</span>
              </a>
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 bg-sky-500/15 text-sky-400 border border-sky-500/30 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
