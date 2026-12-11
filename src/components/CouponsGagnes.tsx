import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Check, Pause, Play } from 'lucide-react';
import { WINNING_TICKETS } from '../data/mockData';
import { TicketSlip } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface CouponsGagnesProps {
  onSelectTicket: (ticket: TicketSlip) => void;
}

export const CouponsGagnes: React.FC<CouponsGagnesProps> = ({ onSelectTicket }) => {
  const { t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isAutoScroll, setIsAutoScroll] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const handleManualScroll = (direction: 'left' | 'right') => {
    const offset = direction === 'left' ? -320 : 320;
    if (isAutoScroll) {
      setIsAutoScroll(false);
      setIsPaused(false);
      requestAnimationFrame(() => {
        scrollContainerRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
      });
    } else {
      scrollContainerRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const handleTogglePlayPause = () => {
    if (!isAutoScroll) {
      setIsAutoScroll(true);
      setIsPaused(false);
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const renderTicketCard = (ticket: TicketSlip, keySuffix: string) => (
    <div
      key={`${ticket.id}-${keySuffix}`}
      onClick={() => onSelectTicket(ticket)}
      className="flex-shrink-0 w-[268px] sm:w-[288px] snap-start h-[495px] sm:h-[520px] group cursor-pointer rounded-[24px] overflow-hidden bg-white border border-white/12 hover:border-[#e5c158]/60 transition-all duration-300 relative shadow-2xl"
    >
      {/* Static full-bleed coupon screenshot inside card (no internal sliding) */}
      <div className="absolute inset-0 overflow-hidden bg-[#f4f6f9]">
        <img
          src={ticket.image}
          alt={`Coupon ${ticket.ticketNumber} - ${ticket.gains}`}
          className="w-full h-full object-cover object-top select-none transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>

      {/* Bottom dark gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none" />

      {/* Bottom payout summary */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end pointer-events-none">
        <div className="mb-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#133826]/90 border border-[#22c55e]/35 text-[#4ade80] text-[10.5px] font-extrabold tracking-wide uppercase">
            <Check className="w-3 h-3 stroke-[3]" />
            <span>{t.coupons.paidBadge}</span>
          </span>
        </div>

        <div
          dir="ltr"
          className="text-[22px] sm:text-[24px] font-extrabold text-[#4ade80] tracking-tight leading-tight"
        >
          {ticket.gains}
        </div>

        <div className="text-[11.5px] text-zinc-300/90 font-medium truncate mt-0.5">
          {ticket.eventsCount} {t.coupons.eventsWord} · {t.coupons.oddsWord} {ticket.cotes} · {t.coupons.stakeWord} {ticket.mise}
        </div>
      </div>
    </div>
  );

  const isRunning = isAutoScroll && !isPaused;

  return (
    <section id="coupons-gagnes" className="py-10 lg:py-14 bg-[#08080a] relative overflow-hidden">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#34d399] block mb-1.5">
              {t.coupons.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-[40px] font-extrabold text-white tracking-tight leading-none">
              {t.coupons.title}
            </h2>
          </div>

          {/* Controls: Play/Pause External Horizontal Glide + Prev/Next */}
          <div className="flex items-center gap-2" dir="ltr">
            <button
              type="button"
              onClick={handleTogglePlayPause}
              className="p-2.5 rounded-full bg-[#121216] border border-white/12 hover:border-[#e5c158]/40 text-zinc-200 hover:text-white transition cursor-pointer"
              aria-label={isRunning ? 'Pause' : 'Play'}
              title={isRunning ? 'Pause' : 'Play'}
            >
              {isRunning ? (
                <Pause className="w-4 h-4 text-[#e5c158]" />
              ) : (
                <Play className="w-4 h-4 text-[#e5c158]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleManualScroll('left')}
              className="p-2.5 rounded-full bg-[#121216] border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition cursor-pointer"
              aria-label={t.coupons.prevAria}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleManualScroll('right')}
              className="p-2.5 rounded-full bg-[#121216] border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition cursor-pointer"
              aria-label={t.coupons.nextAria}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {isAutoScroll ? (
        <div dir="ltr" className="coupons-marquee-viewport relative overflow-hidden pb-4 pt-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#08080a] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#08080a] to-transparent z-10" />

          <div className={`animate-coupons-horizontal ${isPaused ? 'coupons-paused' : ''}`}>
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {WINNING_TICKETS.map((ticket, idx) => renderTicketCard(ticket, `track1-${idx}`))}
            </div>
            <div className="flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5" aria-hidden="true">
              {WINNING_TICKETS.map((ticket, idx) => renderTicketCard(ticket, `track2-${idx}`))}
            </div>
          </div>
        </div>
      ) : (
        <div
          dir="ltr"
          ref={scrollContainerRef}
          className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto hide-scrollbar px-4 sm:px-6 lg:px-10 pb-4 pt-1 snap-x snap-mandatory"
        >
          {WINNING_TICKETS.map((ticket, idx) => renderTicketCard(ticket, `manual-${idx}`))}
        </div>
      )}
    </section>
  );
};
