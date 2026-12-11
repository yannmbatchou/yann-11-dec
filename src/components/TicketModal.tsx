import React from 'react';
import { X, Check, ExternalLink } from 'lucide-react';
import { TicketSlip } from '../types';
import { BOOKMAKERS, PROMO_CODE } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';

interface TicketModalProps {
  ticket: TicketSlip | null;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ ticket, onClose }) => {
  const { t } = useLanguage();

  if (!ticket) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[92vh] rounded-[24px] bg-[#121216] border border-white/12 p-4 sm:p-6 shadow-2xl overflow-hidden flex flex-col md:flex-row gap-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 text-zinc-300 hover:text-white bg-black/80 rounded-full border border-white/15 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Full-Height Coupon Screenshot */}
        <div className="flex-1 overflow-y-auto rounded-2xl bg-[#f4f6f9] border border-white/10 max-h-[55vh] md:max-h-[82vh]">
          <img
            src={ticket.image}
            alt={`Coupon ${ticket.ticketNumber}`}
            className="w-full h-auto block"
          />
        </div>

        {/* Right Breakdown */}
        <div className="w-full md:w-80 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#133826] border border-[#22c55e]/35 text-[#4ade80] text-[11px] font-extrabold uppercase">
                <Check className="w-3 h-3 stroke-[3]" />
                {t.coupons.paidBadge}
              </span>
              <span className="text-xs text-zinc-400 font-mono" dir="ltr">
                {ticket.ticketNumber}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {t.modals.ticket.title}
            </h3>

            <p className="text-xs text-zinc-400 mt-1" dir="ltr">
              {ticket.competition} · {ticket.date}
            </p>

            <div className="mt-5 space-y-3 bg-[#0b0b0e] p-4 rounded-2xl border border-white/10 text-xs">
              <div className="flex items-center justify-between text-zinc-300">
                <span>{t.modals.ticket.totalOdds}</span>
                <strong className="text-[#e5c158] font-extrabold text-base" dir="ltr">
                  {ticket.cotes}
                </strong>
              </div>

              <div className="flex items-center justify-between text-zinc-300">
                <span>{t.modals.ticket.stake}</span>
                <strong className="text-white font-bold" dir="ltr">
                  {ticket.mise}
                </strong>
              </div>

              <div className="flex items-center justify-between text-zinc-300 pt-2 border-t border-white/10">
                <span className="font-bold text-zinc-200">{t.modals.ticket.paidWinnings}</span>
                <strong className="text-[#4ade80] font-extrabold text-lg" dir="ltr">
                  {ticket.gains}
                </strong>
              </div>
            </div>

            {ticket.highlightMatch && (
              <div className="mt-4 p-3.5 bg-[#0b0b0e] rounded-2xl border border-white/10 text-xs">
                <div className="text-[11px] font-bold text-[#e5c158] mb-1">
                  {t.modals.ticket.keySelections}
                </div>
                <p className="text-zinc-400 text-[11.5px] leading-relaxed" dir="ltr">
                  {ticket.highlightMatch}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2 pt-4 border-t border-white/10">
            <a
              href={BOOKMAKERS[0].url}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-4 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <span>
                {t.modals.ticket.registerWithCode} {PROMO_CODE}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-full bg-[#191920] hover:bg-[#23232c] text-zinc-300 text-xs font-semibold cursor-pointer"
            >
              {t.modals.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
