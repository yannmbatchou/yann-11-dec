import React from 'react';
import { PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface TickerProps {
  onCopyPromo: () => void;
  onOpenHistory: () => void;
}

export const Ticker: React.FC<TickerProps> = ({ onCopyPromo, onOpenHistory }) => {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const items: Array<{
    text: string;
    tag: 'LIVE' | 'VIP';
    onClick?: () => void;
  }> = [
    { text: t.ticker.crashLuckyJet, tag: 'LIVE', onClick: () => scrollTo('marketplace') },
    {
      text: `${t.ticker.partnerBookmakersCode} ${PROMO_CODE}`,
      tag: 'LIVE',
      onClick: () => {
        onCopyPromo();
        scrollTo('bookmakers');
      },
    },
    { text: t.ticker.publicArchives, tag: 'LIVE', onClick: onOpenHistory },
    { text: t.ticker.playResponsibly, tag: 'LIVE' },
    { text: t.ticker.photoSlip, tag: 'LIVE', onClick: () => scrollTo('coupons-gagnes') },
    { text: t.ticker.photoSlip, tag: 'VIP', onClick: () => scrollTo('matchs-du-jour') },
    { text: t.ticker.photoSlip, tag: 'VIP', onClick: () => scrollTo('abonnements') },
  ];

  return (
    <div
      dir="ltr"
      className="bg-[#050507] border-b border-white/[0.06] overflow-hidden py-2.5 text-[12.5px] select-none"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, index) => (
          <div
            key={index}
            onClick={item.onClick}
            className={`inline-flex items-center gap-2 transition ${
              item.onClick ? 'cursor-pointer hover:opacity-80' : ''
            }`}
          >
            <span className="text-zinc-200 font-semibold tracking-tight">
              {item.text}
            </span>
            <span
              className={`text-[11px] font-extrabold uppercase tracking-wide ${
                item.tag === 'VIP' ? 'text-[#e5c158]' : 'text-[#22c55e]'
              }`}
            >
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
