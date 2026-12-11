import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { Navbar } from './components/Navbar';
import { Ticker } from './components/Ticker';
import { Hero } from './components/Hero';
import { CouponsGagnes } from './components/CouponsGagnes';
import { MatchsDuJour } from './components/MatchsDuJour';
import { PronoBot } from './components/PronoBot';
import { Marketplace } from './components/Marketplace';
import { Bookmakers } from './components/Bookmakers';
import { Abonnements } from './components/Abonnements';
import { Footer } from './components/Footer';
import { PaymentModal } from './components/PaymentModal';
import { TicketModal } from './components/TicketModal';
import { HistoryModal } from './components/HistoryModal';
import { AuthModal } from './components/AuthModal';
import { ContactModal } from './components/ContactModal';
import { MesFichiersModal } from './components/MesFichiersModal';
import { LegalModal } from './components/LegalModal';
import { FloatingActions } from './components/FloatingActions';
import type {
  TicketSlip,
  ApkGame,
  VipPlan,
  EntitlementState,
  AuthenticatedClient,
} from './types';
import { PROMO_CODE } from './data/mockData';
import { useLanguage } from './i18n/LanguageContext';
import { auth, syncUserProfileToFirestore } from './firebase';
import { Check } from 'lucide-react';

function getOrCreateClientToken(): string {
  try {
    const existing = localStorage.getItem('mcp_client_token');
    if (existing) return existing;
    const generated = `mcp_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
    localStorage.setItem('mcp_client_token', generated);
    return generated;
  } catch {
    return `mcp_session_${Date.now()}`;
  }
}

export default function App() {
  const { t, currentLanguage } = useLanguage();
  const [clientToken, setClientToken] = useState<string>(getOrCreateClientToken);
  const [currentUser, setCurrentUser] = useState<AuthenticatedClient | null>(() => {
    try {
      const saved = localStorage.getItem('mcp_auth_user');
      if (saved) return JSON.parse(saved) as AuthenticatedClient;
    } catch {
      // Ignore
    }
    return null;
  });

  const [entitlement, setEntitlement] = useState<EntitlementState>(() => {
    try {
      const saved = localStorage.getItem('mcp_entitlement');
      if (saved) return JSON.parse(saved) as EntitlementState;
    } catch {
      // Ignore
    }
    return {
      clientToken: getOrCreateClientToken(),
      vipActive: false,
      vipPlanId: null,
      vipPlanTitle: null,
      vipExpiresAt: null,
      unlockedApks: [],
      transactions: [],
    };
  });

  const [selectedTicket, setSelectedTicket] = useState<TicketSlip | null>(null);
  const [paymentModalState, setPaymentModalState] = useState<{
    isOpen: boolean;
    itemId: string;
    title: string;
    price: string;
    amountFcfa: number;
    itemType: 'vip' | 'apk';
  }>({
    isOpen: false,
    itemId: 'vip-1m',
    title: 'VIP 1 mois',
    price: '15 000 FCFA',
    amountFcfa: 15000,
    itemType: 'vip',
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [initialResetParams, setInitialResetParams] = useState<{
    email?: string;
    token?: string;
    oobCode?: string;
  } | null>(null);
  const [resumeCampayTx, setResumeCampayTx] = useState<{
    reference: string;
    externalRef?: string;
    paymentLink?: string;
    demoCappedAmount?: number;
  } | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [filesModalState, setFilesModalState] = useState<{
    isOpen: boolean;
    initialGameId: string | null;
  }>({ isOpen: false, initialGameId: null });
  const [legalTab, setLegalTab] = useState<'faq' | 'cgu' | null>(null);
  const [copiedPromoToast, setCopiedPromoToast] = useState(false);

  // Detect password-reset email link & CamPay redirect_url return (?campay_ref=...) on page load
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const oobCode = params.get('oobCode');
      const mode = params.get('mode');
      const rEmail = params.get('resetEmail');
      const rToken = params.get('resetToken');
      const campayRefParam = params.get('campay_ref');

      if (oobCode && (!mode || mode === 'resetPassword')) {
        setInitialResetParams({ oobCode });
        setAuthModalOpen(true);
      } else if (rEmail && rToken) {
        setInitialResetParams({ email: rEmail, token: rToken });
        setAuthModalOpen(true);
      }

      if (campayRefParam) {
        let restored: {
          reference: string;
          externalRef?: string;
          paymentLink?: string;
          demoCappedAmount?: number;
          itemId?: string;
          itemType?: 'vip' | 'apk';
          title?: string;
          price?: string;
          amountFcfa?: number;
        } | null = null;

        try {
          const savedRaw = localStorage.getItem('mcp_pending_campay_tx');
          if (savedRaw) {
            const parsed = JSON.parse(savedRaw);
            if (parsed?.reference === campayRefParam) {
              restored = parsed;
            }
          }
        } catch {
          // Ignore
        }

        if (restored?.itemId && restored?.itemType && restored?.title && restored?.price) {
          setPaymentModalState({
            isOpen: true,
            itemId: restored.itemId,
            title: restored.title,
            price: restored.price,
            amountFcfa: restored.amountFcfa || 15000,
            itemType: restored.itemType,
          });
          setResumeCampayTx({
            reference: restored.reference,
            externalRef: restored.externalRef,
            paymentLink: restored.paymentLink,
            demoCappedAmount: restored.demoCappedAmount,
          });
        } else {
          fetch(`/api/payments/status/${encodeURIComponent(campayRefParam)}`)
            .then((r) => (r.ok ? r.json() : null))
            .then(
              (
                d: {
                  payment?: {
                    reference: string;
                    externalRef?: string;
                    paymentLink?: string;
                    demoCappedAmount?: number;
                    itemId: string;
                    itemType: 'vip' | 'apk';
                    title: string;
                    amount: number;
                  };
                } | null
              ) => {
                if (d?.payment) {
                  setPaymentModalState({
                    isOpen: true,
                    itemId: d.payment.itemId,
                    title: d.payment.title,
                    price: `${d.payment.amount.toLocaleString('fr-FR')} FCFA`,
                    amountFcfa: d.payment.amount,
                    itemType: d.payment.itemType,
                  });
                  setResumeCampayTx({
                    reference: d.payment.reference,
                    externalRef: d.payment.externalRef,
                    paymentLink: d.payment.paymentLink,
                    demoCappedAmount: d.payment.demoCappedAmount,
                  });
                }
              }
            )
            .catch(() => {});
        }

        try {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete('campay_ref');
          cleanUrl.searchParams.delete('reference');
          cleanUrl.searchParams.delete('status');
          window.history.replaceState({}, '', cleanUrl.pathname + cleanUrl.search);
        } catch {
          // Ignore
        }
      }
    } catch {
      // Ignore
    }
  }, []);

  // Verify saved session token on boot
  useEffect(() => {
    try {
      const sessionToken = localStorage.getItem('mcp_session_token');
      if (!sessionToken) return;
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${sessionToken}` },
      })
        .then((res) => {
          if (!res.ok) {
            localStorage.removeItem('mcp_session_token');
            localStorage.removeItem('mcp_auth_user');
            setCurrentUser(null);
            return null;
          }
          return res.json();
        })
        .then(
          (
            data: {
              user?: AuthenticatedClient;
              entitlement?: EntitlementState;
            } | null
          ) => {
            if (data?.user && data?.entitlement) {
              setCurrentUser(data.user);
              setClientToken(data.user.clientToken);
              setEntitlement(data.entitlement);
              localStorage.setItem('mcp_client_token', data.user.clientToken);
              localStorage.setItem('mcp_auth_user', JSON.stringify(data.user));
              localStorage.setItem('mcp_entitlement', JSON.stringify(data.entitlement));
            }
          }
        )
        .catch(() => {});
    } catch {
      // Ignore
    }
  }, []);

  // Sync entitlements from backend API whenever clientToken changes
  useEffect(() => {
    fetch(`/api/entitlements?clientToken=${encodeURIComponent(clientToken)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { entitlement?: EntitlementState } | null) => {
        if (data?.entitlement) {
          setEntitlement(data.entitlement);
          try {
            localStorage.setItem('mcp_entitlement', JSON.stringify(data.entitlement));
          } catch {
            // Ignore
          }
        }
      })
      .catch(() => {
        // Keep local cache if offline
      });
  }, [clientToken]);

  // Keep Firebase Auth & Cloud Firestore profile synchronized
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser && fbUser.uid) {
        void syncUserProfileToFirestore({
          user: fbUser,
          clientToken,
          whatsappPhone: currentUser?.whatsappPhone,
          entitlement,
        }).catch(() => {});
      }
    });
    return () => unsub();
  }, [clientToken, currentUser?.whatsappPhone, entitlement]);

  const handleCopyPromo = () => {
    navigator.clipboard.writeText(PROMO_CODE);
    setCopiedPromoToast(true);
    setTimeout(() => setCopiedPromoToast(false), 3000);
  };

  const handleSelectPlan = (plan: VipPlan) => {
    setPaymentModalState({
      isOpen: true,
      itemId: plan.id,
      title: plan.title,
      price: plan.price,
      amountFcfa: plan.amountFcfa,
      itemType: 'vip',
    });
  };

  const handleOpenVipDefault = () => {
    setPaymentModalState({
      isOpen: true,
      itemId: 'vip-1m',
      title: t.abonnements.plans.vip1m.title,
      price: '15 000 FCFA',
      amountFcfa: 15000,
      itemType: 'vip',
    });
  };

  const handleBuyApk = (game: ApkGame) => {
    setPaymentModalState({
      isOpen: true,
      itemId: game.id,
      title: game.title,
      price: game.price,
      amountFcfa: game.amountFcfa,
      itemType: 'apk',
    });
  };

  const handlePaymentSuccess = (newEntitlement: EntitlementState, _itemType: 'vip' | 'apk') => {
    setEntitlement(newEntitlement);
    try {
      localStorage.setItem('mcp_entitlement', JSON.stringify(newEntitlement));
    } catch {
      // Ignore
    }
  };

  const handlePaymentFinishAction = (itemType: 'vip' | 'apk', itemId: string) => {
    setPaymentModalState((prev) => ({ ...prev, isOpen: false }));
    if (itemType === 'apk') {
      setFilesModalState({
        isOpen: true,
        initialGameId: itemId === 'combo' ? 'aviator' : itemId,
      });
    } else {
      const el = document.getElementById('matchs-du-jour');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAuthSession = (
    user: AuthenticatedClient,
    sessionToken: string,
    newEntitlement: EntitlementState
  ) => {
    setCurrentUser(user);
    setClientToken(user.clientToken);
    setEntitlement(newEntitlement);
    try {
      localStorage.setItem('mcp_session_token', sessionToken);
      localStorage.setItem('mcp_auth_user', JSON.stringify(user));
      localStorage.setItem('mcp_client_token', user.clientToken);
      localStorage.setItem('mcp_entitlement', JSON.stringify(newEntitlement));
    } catch {
      // Ignore
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    const freshToken = `mcp_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
    setClientToken(freshToken);
    setEntitlement({
      clientToken: freshToken,
      vipActive: false,
      vipPlanId: null,
      vipPlanTitle: null,
      vipExpiresAt: null,
      unlockedApks: [],
      transactions: [],
    });
    try {
      localStorage.removeItem('mcp_session_token');
      localStorage.removeItem('mcp_auth_user');
      localStorage.setItem('mcp_client_token', freshToken);
      localStorage.removeItem('mcp_entitlement');
    } catch {
      // Ignore
    }
  };

  return (
    <div
      dir={currentLanguage.dir}
      className="min-h-screen bg-[#08080a] text-zinc-100 flex flex-col font-sans selection:bg-[#e5c158] selection:text-black"
    >
      {/* 1. Exact SF Pronostics Header */}
      <Navbar
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenVip={handleOpenVipDefault}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenFiles={() => setFilesModalState({ isOpen: true, initialGameId: null })}
        onCopyPromo={handleCopyPromo}
        vipActive={entitlement.vipActive}
        unlockedApksCount={entitlement.unlockedApks.length}
        userEmail={currentUser?.email || null}
      />

      {/* 2. Exact Live Ticker Strip */}
      <Ticker
        onCopyPromo={handleCopyPromo}
        onOpenHistory={() => setHistoryModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* 3. Hero + 14-Day Stats Card */}
        <Hero
          onOpenVip={handleOpenVipDefault}
          onOpenHistory={() => setHistoryModalOpen(true)}
          vipActive={entitlement.vipActive}
        />

        {/* 4. Coupons Gagnés (Vertical Sliding Wall + Carousel) */}
        <CouponsGagnes onSelectTicket={(ticket) => setSelectedTicket(ticket)} />

        {/* 5. Les meilleurs matchs du jour (Free Coupon + Auto-Unlocked VIP Card) */}
        <MatchsDuJour
          onOpenVip={handleOpenVipDefault}
          vipActive={entitlement.vipActive}
        />

        {/* 6. Bot Pronostics Maxime Carter (Live Odds + Auto-Unlocked VIP Signals) */}
        <PronoBot
          onOpenVip={handleOpenVipDefault}
          vipActive={entitlement.vipActive}
        />

        {/* 7. Jeux Maxime Carter (Marketplace APKs + Instant Download After Payment) */}
        <Marketplace
          onBuyApk={handleBuyApk}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenFiles={(gameId) =>
            setFilesModalState({ isOpen: true, initialGameId: gameId || null })
          }
          unlockedApks={entitlement.unlockedApks}
          clientToken={clientToken}
        />

        {/* 8. Bookmakers — s’inscrire */}
        <Bookmakers
          onCopyPromo={handleCopyPromo}
          copiedPromo={copiedPromoToast}
        />

        {/* 9. Abonnements VIP */}
        <Abonnements
          onSelectPlan={handleSelectPlan}
          vipActive={entitlement.vipActive}
          vipPlanId={entitlement.vipPlanId}
        />
      </main>

      {/* 10. Footer */}
      <Footer
        onOpenContact={() => setContactModalOpen(true)}
        onOpenVip={handleOpenVipDefault}
        onOpenHistory={() => setHistoryModalOpen(true)}
        onOpenLegal={(tab) => setLegalTab(tab)}
      />

      {/* 11. Floating Chat & Social Bubble */}
      <FloatingActions
        onOpenVip={handleOpenVipDefault}
        onOpenContact={() => setContactModalOpen(true)}
      />

      {/* Modals */}
      <TicketModal
        ticket={selectedTicket}
        onClose={() => setSelectedTicket(null)}
      />

      <PaymentModal
        isOpen={paymentModalState.isOpen}
        onClose={() => {
          setResumeCampayTx(null);
          setPaymentModalState((prev) => ({ ...prev, isOpen: false }));
        }}
        itemId={paymentModalState.itemId}
        title={paymentModalState.title}
        price={paymentModalState.price}
        amountFcfa={paymentModalState.amountFcfa}
        itemType={paymentModalState.itemType}
        clientToken={clientToken}
        userEmail={currentUser?.email || null}
        defaultWhatsapp={currentUser?.whatsappPhone}
        resumeTx={resumeCampayTx}
        onClearResumeTx={() => setResumeCampayTx(null)}
        onPaymentSuccess={handlePaymentSuccess}
        onFinishAction={handlePaymentFinishAction}
      />

      <MesFichiersModal
        isOpen={filesModalState.isOpen}
        onClose={() => setFilesModalState({ isOpen: false, initialGameId: null })}
        unlockedApks={entitlement.unlockedApks}
        clientToken={clientToken}
        initialGameId={filesModalState.initialGameId}
      />

      <HistoryModal
        isOpen={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        onOpenVip={handleOpenVipDefault}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onOpenVip={handleOpenVipDefault}
        onOpenFiles={() => setFilesModalState({ isOpen: true, initialGameId: null })}
        currentClientToken={clientToken}
        currentUser={currentUser}
        entitlement={entitlement}
        initialResetParams={initialResetParams}
        onClearResetParams={() => {
          setInitialResetParams(null);
          try {
            window.history.replaceState({}, '', window.location.pathname);
          } catch {
            // Ignore
          }
        }}
        onAuthSession={handleAuthSession}
        onLogout={handleLogout}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <LegalModal
        tab={legalTab}
        onClose={() => setLegalTab(null)}
      />

      {/* Toast Notification when Promo Code 15MAR Copied */}
      {copiedPromoToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#141418] border border-[#e5c158]/50 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2.5 backdrop-blur-md">
          <div className="w-5 h-5 rounded-full bg-[#e5c158] text-black flex items-center justify-center font-bold">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="text-xs sm:text-sm font-medium">
            <strong className="text-[#e5c158] font-extrabold">{PROMO_CODE}</strong> — {t.modals.promoCopiedToast}
          </span>
        </div>
      )}
    </div>
  );
}
