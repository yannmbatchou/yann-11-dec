import React from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { VIP_PLANS } from '../data/mockData';
import { VipPlan } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface AbonnementsProps {
  onSelectPlan: (plan: VipPlan) => void;
  vipActive: boolean;
  vipPlanId: string | null;
}

export const Abonnements: React.FC<AbonnementsProps> = ({
  onSelectPlan,
  vipActive,
  vipPlanId,
}) => {
  const { t } = useLanguage();

  const getPlanTranslation = (plan: VipPlan) => {
    if (plan.id === 'vip-1m') return t.abonnements.plans.vip1m;
    if (plan.id === 'vip-3m') return t.abonnements.plans.vip3m;
    return t.abonnements.plans.vip12m;
  };

  return (
    <section id="abonnements" className="py-16 lg:py-20 bg-[#08080a] border-t border-white/[0.06]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] block mb-2">
            {t.abonnements.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight">
            {t.abonnements.title}
          </h2>
          <p className="text-sm sm:text-[15px] text-zinc-400 mt-2.5">
            {t.abonnements.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {VIP_PLANS.map((plan) => {
            const isCurrentPlan = vipActive && vipPlanId === plan.id;
            const localized = getPlanTranslation(plan);
            return (
              <div
                key={plan.id}
                className={`rounded-[22px] p-7 sm:p-8 flex flex-col justify-between relative transition ${
                  isCurrentPlan
                    ? 'bg-[#111c16] border border-[#22c55e]/50 shadow-xl'
                    : plan.isPopular
                    ? 'bg-[#191610] border border-[#e5c158]/40 shadow-[0_0_50px_rgba(229,193,88,0.1)]'
                    : 'bg-[#121216] border border-white/[0.08] hover:border-white/15'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#e5c158] text-[#0c0c0e] shadow-sm">
                      {t.abonnements.popularBadge}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-lg sm:text-[19px] font-bold text-white tracking-tight">
                    {localized.title}
                  </h3>

                  <div className="mt-3">
                    <div
                      dir="ltr"
                      className="text-3xl sm:text-[34px] font-extrabold text-[#e5c158] tracking-tight leading-none inline-block"
                    >
                      {plan.price}
                    </div>
                    <span className="text-xs text-zinc-400 mt-2 block">
                      {t.abonnements.noCommitment}
                    </span>
                  </div>

                  <ul className="py-6 space-y-3 text-[13.5px] text-zinc-300">
                    {localized.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#e5c158] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  {isCurrentPlan ? (
                    <div className="w-full py-3 px-4 rounded-full bg-[#133826] border border-[#22c55e]/40 text-[#4ade80] font-bold text-xs sm:text-[13.5px] flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t.abonnements.activeSubscription}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectPlan({ ...plan, title: localized.title })}
                      className={`w-full py-3 px-4 rounded-full font-bold text-xs sm:text-[13.5px] transition cursor-pointer ${
                        plan.isPopular
                          ? 'bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] shadow-md'
                          : 'bg-[#18181f] hover:bg-[#22222c] text-white border border-white/10'
                      }`}
                    >
                      {t.abonnements.subscribeBtn}
                    </button>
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
