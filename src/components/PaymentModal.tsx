import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Smartphone,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lock,
  FileText,
  Download,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/mockData';
import type { EntitlementState, PaymentRecordClient } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import type { LanguageCode } from '../i18n/translations';
import { recordInvoiceToFirestore } from '../firebase';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string;
  title: string;
  price: string;
  amountFcfa: number;
  itemType: 'vip' | 'apk';
  clientToken: string;
  userEmail: string | null;
  defaultWhatsapp?: string;
  resumeTx?: {
    reference: string;
    externalRef?: string;
    paymentLink?: string;
    demoCappedAmount?: number;
  } | null;
  onClearResumeTx?: () => void;
  onPaymentSuccess: (entitlement: EntitlementState, itemType: 'vip' | 'apk') => void;
  onFinishAction: (itemType: 'vip' | 'apk', itemId: string) => void;
}

const INVOICE_UI_TEXT: Record<
  LanguageCode,
  {
    whatsappLabel: string;
    whatsappHint: string;
    invoiceReadyBadge: string;
    sentToClientAndAdmin: string;
    downloadInvoiceBtn: string;
    sendCopyWhatsappBtn: string;
  }
> = {
  fr: {
    whatsappLabel: '3. Numéro WhatsApp client (réception automatique de la Facture PDF)',
    whatsappHint: 'La facture PDF est envoyée automatiquement sur votre WhatsApp et archivée sur la chaîne officielle.',
    invoiceReadyBadge: 'FACTURE PDF CERTIFIÉE GÉNÉRÉE',
    sentToClientAndAdmin: 'Facture PDF transmise automatiquement sur votre WhatsApp · Chaîne officielle disponible ci-dessous',
    downloadInvoiceBtn: 'Télécharger ma Facture PDF',
    sendCopyWhatsappBtn: 'Chaîne WhatsApp Officielle',
  },
  en: {
    whatsappLabel: '3. Client WhatsApp number (for automatic PDF Invoice)',
    whatsappHint: 'Your PDF invoice is automatically dispatched to your WhatsApp & official channel updates.',
    invoiceReadyBadge: 'CERTIFIED PDF INVOICE GENERATED',
    sentToClientAndAdmin: 'PDF invoice automatically dispatched to Client WhatsApp · Official channel below',
    downloadInvoiceBtn: 'Download PDF Invoice',
    sendCopyWhatsappBtn: 'Official WhatsApp Channel',
  },
  es: {
    whatsappLabel: '3. Número WhatsApp del cliente (recepción automática de Factura PDF)',
    whatsappHint: 'La factura PDF se envía automáticamente a tu WhatsApp.',
    invoiceReadyBadge: 'FACTURA PDF CERTIFICADA GENERADA',
    sentToClientAndAdmin: 'Factura PDF enviada automáticamente al WhatsApp del Cliente',
    downloadInvoiceBtn: 'Descargar Factura PDF',
    sendCopyWhatsappBtn: 'Canal Oficial WhatsApp',
  },
  it: {
    whatsappLabel: '3. Numero WhatsApp cliente (ricezione automatica Fattura PDF)',
    whatsappHint: 'La fattura PDF viene inviata automaticamente sul tuo WhatsApp.',
    invoiceReadyBadge: 'FATTURA PDF CERTIFICATA GENERATA',
    sentToClientAndAdmin: 'Fattura PDF inviata automaticamente su WhatsApp Cliente',
    downloadInvoiceBtn: 'Scarica Fattura PDF',
    sendCopyWhatsappBtn: 'Canale WhatsApp Ufficiale',
  },
  zh: {
    whatsappLabel: '3. 客户 WhatsApp 号码（自动接收 PDF 电子发票）',
    whatsappHint: '付款确认后，PDF 发票将自动发送至您的 WhatsApp。',
    invoiceReadyBadge: '官方认证 PDF 发票已自动生成',
    sentToClientAndAdmin: 'PDF 发票已自动推送至客户 WhatsApp',
    downloadInvoiceBtn: '下载 PDF 电子发票',
    sendCopyWhatsappBtn: '官方 WhatsApp 频道',
  },
  pt: {
    whatsappLabel: '3. Número WhatsApp do cliente (receção automática da Fatura PDF)',
    whatsappHint: 'A fatura PDF é enviada automaticamente para o seu WhatsApp.',
    invoiceReadyBadge: 'FATURA PDF CERTIFICADA GERADA',
    sentToClientAndAdmin: 'Fatura PDF enviada automaticamente para WhatsApp do Cliente',
    downloadInvoiceBtn: 'Baixar Fatura PDF',
    sendCopyWhatsappBtn: 'Canal Oficial WhatsApp',
  },
  ar: {
    whatsappLabel: '3. رقم واتساب العميل (لاستلام فاتورة PDF تلقائياً)',
    whatsappHint: 'يتم إرسال فاتورة PDF تلقائياً إلى واتساب العميل.',
    invoiceReadyBadge: 'تم إصدار فاتورة PDF المعتمدة',
    sentToClientAndAdmin: 'تم إرسال فاتورة PDF تلقائياً إلى واتساب العميل',
    downloadInvoiceBtn: 'تحميل فاتورة PDF',
    sendCopyWhatsappBtn: 'قناة واتساب الرسمية',
  },
  de: {
    whatsappLabel: '3. Kunden-WhatsApp-Nummer (automatischer PDF-Rechnungsversand)',
    whatsappHint: 'Die PDF-Rechnung wird automatisch an dein WhatsApp gesendet.',
    invoiceReadyBadge: 'ZERTIFIZIERTE PDF-RECHNUNG ERSTELLT',
    sentToClientAndAdmin: 'PDF-Rechnung automatisch an Kunden-WhatsApp gesendet',
    downloadInvoiceBtn: 'PDF-Rechnung herunterladen',
    sendCopyWhatsappBtn: 'Offizieller WhatsApp-Kanal',
  },
};

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  itemId,
  title,
  price,
  amountFcfa,
  itemType,
  clientToken,
  userEmail,
  defaultWhatsapp,
  resumeTx,
  onClearResumeTx,
  onPaymentSuccess,
  onFinishAction,
}) => {
  const { lang, t } = useLanguage();
  const invText = INVOICE_UI_TEXT[lang];

  const [operator, setOperator] = useState<'MTN' | 'ORANGE'>('MTN');
  const [payerPhone, setPayerPhone] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState(
    (defaultWhatsapp || '').replace(/^237/, '')
  );
  const [whatsappTouched, setWhatsappTouched] = useState(false);
  const [step, setStep] = useState<'FORM' | 'USSD_PENDING' | 'COMPLETED'>('FORM');
  const [statusLabel, setStatusLabel] = useState('');
  const [ussdHint, setUssdHint] = useState('*126#');
  const [txRef, setTxRef] = useState('');
  const [campayExternalRef, setCampayExternalRef] = useState('');
  const [paymentLink, setPaymentLink] = useState('');
  const [demoCappedAmount, setDemoCappedAmount] = useState<number | null>(null);
  const [completedPayment, setCompletedPayment] = useState<PaymentRecordClient | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [verifyingNow, setVerifyingNow] = useState(false);

  const pollTimerRef = useRef<number | null>(null);

  const isEmbeddedIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  useEffect(() => {
    if (!isOpen) {
      if (pollTimerRef.current) {
        window.clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
      setStep('FORM');
      setErrorMsg('');
      setSubmitting(false);
      setVerifyingNow(false);
      setCompletedPayment(null);
      setPaymentLink('');
      setCampayExternalRef('');
      setDemoCappedAmount(null);
    } else if (resumeTx?.reference) {
      setTxRef(resumeTx.reference);
      setCampayExternalRef(resumeTx.externalRef || '');
      setPaymentLink(resumeTx.paymentLink || '');
      setDemoCappedAmount(resumeTx.demoCappedAmount || null);
      setStatusLabel(
        'Vérification du statut CamPay en cours... Cliquez ci-dessous si vous venez de payer sur CamPay.'
      );
      setStep('USSD_PENDING');
      startPollingStatus(resumeTx.reference);
    } else if (defaultWhatsapp && !whatsappTouched) {
      setWhatsappPhone(defaultWhatsapp.replace(/\D/g, '').replace(/^(?:00)?237/, '').slice(0, 9));
    }
  }, [isOpen, resumeTx, defaultWhatsapp, whatsappTouched]);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) {
        window.clearInterval(pollTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const handlePhoneChange = (val: string) => {
    const digits = val.replace(/\D/g, '').replace(/^(?:00)?237/, '').slice(0, 9);
    setPayerPhone(digits);
    if (!whatsappTouched) {
      setWhatsappPhone(digits);
    }
    setErrorMsg('');
    if (/^(69|655|656|657|658|659)/.test(digits)) {
      setOperator('ORANGE');
    } else if (/^(67|68|650|651|652|653|654)/.test(digits)) {
      setOperator('MTN');
    }
  };

  const handlePaymentValidated = (
    paymentObj: PaymentRecordClient,
    entitlement: EntitlementState
  ) => {
    if (pollTimerRef.current) {
      window.clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    try {
      localStorage.removeItem('mcp_pending_campay_tx');
    } catch {
      // Ignore
    }
    onClearResumeTx?.();
    setCompletedPayment(paymentObj);
    setStep('COMPLETED');
    onPaymentSuccess(entitlement, itemType);
    void recordInvoiceToFirestore(paymentObj).catch(() => {});
  };

  const startPollingStatus = (reference: string) => {
    if (pollTimerRef.current) {
      window.clearInterval(pollTimerRef.current);
    }

    pollTimerRef.current = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/payments/status/${encodeURIComponent(reference)}`);
        if (!res.ok) return;
        const data = (await res.json()) as {
          campayStatus?: 'PENDING' | 'SUCCESSFUL' | 'FAILED' | 'UNPAID_ZERO';
          error?: string;
          payment: PaymentRecordClient;
          entitlement: EntitlementState;
        };

        if (data.payment.status === 'PROCESSING') {
          setStatusLabel(t.modals.payment.processingDetected);
        } else if (data.payment.status === 'COMPLETED' && data.campayStatus === 'SUCCESSFUL') {
          handlePaymentValidated(data.payment, data.entitlement);
        } else if (
          data.payment.status === 'FAILED' ||
          data.campayStatus === 'FAILED' ||
          data.campayStatus === 'UNPAID_ZERO'
        ) {
          if (pollTimerRef.current) {
            window.clearInterval(pollTimerRef.current);
            pollTimerRef.current = null;
          }
          try {
            localStorage.removeItem('mcp_pending_campay_tx');
          } catch {
            // Ignore
          }
          onClearResumeTx?.();
          setStep('FORM');
          setErrorMsg(data.error || t.modals.payment.txFailed);
        }
      } catch {
        // Keep polling
      }
    }, 1800);
  };

  const triggerCampayRedirect = (url: string) => {
    if (!url) return;
    if (!isEmbeddedIframe) {
      window.location.assign(url);
      return;
    }
    try {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      // Fallback button remains prominently visible in modal
    }
  };

  const handleInitiatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPayer = payerPhone.replace(/\D/g, '').replace(/^(?:00)?237/, '');
    if (cleanPayer && !/^[62]\d{8}$/.test(cleanPayer)) {
      setErrorMsg(t.modals.payment.invalidPhone);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/payments/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientToken,
          userEmail: userEmail || undefined,
          itemId,
          itemType,
          title,
          amount: amountFcfa,
          operator,
          payerPhone: cleanPayer || undefined,
          whatsappPhone: whatsappPhone || cleanPayer || undefined,
          redirectUrl: window.location.href,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || t.modals.payment.initError);
        setSubmitting(false);
        return;
      }

      const nextRef = data.payment.reference as string;
      const nextExtRef = (data.externalRef || data.payment.externalRef || '') as string;
      const nextLink = (data.paymentLink || data.payment.paymentLink || '') as string;
      const nextDemoCap = (data.demoCappedAmount || null) as number | null;

      setTxRef(nextRef);
      setCampayExternalRef(nextExtRef);
      setPaymentLink(nextLink);
      setDemoCappedAmount(nextDemoCap);
      setUssdHint(data.ussdCode || (operator === 'MTN' ? '*126#' : '#150*50#'));

      if (nextLink) {
        try {
          localStorage.setItem(
            'mcp_pending_campay_tx',
            JSON.stringify({
              reference: nextRef,
              externalRef: nextExtRef,
              paymentLink: nextLink,
              demoCappedAmount: nextDemoCap,
              itemId,
              itemType,
              title,
              price,
              amountFcfa,
            })
          );
        } catch {
          // Ignore storage errors
        }

        setStatusLabel(
          isEmbeddedIframe
            ? 'Lien officiel CamPay prêt ! Si la page ne s’est pas ouverte automatiquement dans un nouvel onglet, cliquez sur le bouton doré ci-dessous puis vérifiez le statut.'
            : 'Redirection automatique vers la page officielle CamPay en cours...'
        );
        setStep('USSD_PENDING');
        setSubmitting(false);
        startPollingStatus(nextRef);
        triggerCampayRedirect(nextLink);
        return;
      }

      setStatusLabel(
        operator === 'MTN'
          ? `${t.modals.payment.pushSentMtn} ${payerPhone}...`
          : `${t.modals.payment.pushSentOrange} ${payerPhone}...`
      );
      setStep('USSD_PENDING');
      setSubmitting(false);
      startPollingStatus(nextRef);
    } catch {
      setErrorMsg(t.modals.payment.networkError);
      setSubmitting(false);
    }
  };

  const handleConfirmNow = async () => {
    if (!txRef || verifyingNow) return;
    setVerifyingNow(true);
    try {
      const res = await fetch(`/api/payments/confirm/${encodeURIComponent(txRef)}`, {
        method: 'POST',
      });
      const data = (await res.json().catch(() => ({}))) as {
        pending?: boolean;
        campayStatus?: 'PENDING' | 'SUCCESSFUL' | 'FAILED' | 'UNPAID_ZERO';
        message?: string;
        error?: string;
        payment?: PaymentRecordClient;
        entitlement?: EntitlementState;
      };

      if (res.status === 202 || data.pending) {
        if (data.message) {
          setStatusLabel(data.message);
        }
        return;
      }

      if (!res.ok) {
        if (pollTimerRef.current) {
          window.clearInterval(pollTimerRef.current);
          pollTimerRef.current = null;
        }
        try {
          localStorage.removeItem('mcp_pending_campay_tx');
        } catch {
          // Ignore
        }
        onClearResumeTx?.();
        setStep('FORM');
        setErrorMsg(data.error || t.modals.payment.txFailed);
        return;
      }

      if (data.payment && data.payment.status === 'COMPLETED' && data.entitlement) {
        handlePaymentValidated(data.payment, data.entitlement);
      }
    } catch {
      // Ignore transient network hiccup; polling continues
    } finally {
      setVerifyingNow(false);
    }
  };

  const invoicePdfHref =
    completedPayment?.invoice?.pdfUrl ||
    (txRef
      ? `/api/invoices/${encodeURIComponent(txRef)}/pdf?clientToken=${encodeURIComponent(
          clientToken
        )}`
      : '#');

  const whatsappReceiptShareUrl = CONTACT_INFO.whatsappChannelUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-lg max-h-[93vh] overflow-y-auto rounded-[24px] bg-[#121216] border border-[#e5c158]/35 p-6 sm:p-7 shadow-2xl text-zinc-100">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white bg-white/5 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'FORM' && (
          <form onSubmit={handleInitiatePayment}>
            <div className="pe-8 mb-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158] mb-1">
                <Lock className="w-3.5 h-3.5" />
                <span>CamPay · {t.modals.payment.eyebrow}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {title}
              </h3>
              <div className="flex flex-wrap items-baseline gap-2 mt-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#e5c158]" dir="ltr">
                  {price}
                </span>
                <span className="text-xs text-[#4ade80] font-semibold">
                  · {t.modals.payment.instantAutoUnlock}
                </span>
              </div>
            </div>

            {/* Operator Selector */}
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              {t.modals.payment.chooseOperator}
            </label>
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              <button
                type="button"
                onClick={() => setOperator('MTN')}
                className={`p-3.5 rounded-2xl border text-start transition cursor-pointer ${
                  operator === 'MTN'
                    ? 'bg-[#262010] border-[#e5c158] shadow-md'
                    : 'bg-[#0b0b0e] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-amber-400 text-black text-[10px] font-extrabold">
                    MTN MoMo
                  </span>
                  {operator === 'MTN' && <CheckCircle2 className="w-4 h-4 text-[#e5c158]" />}
                </div>
                <div className="font-bold text-sm text-white mt-2">MTN Mobile Money</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">
                  {t.modals.payment.ussdAutoPush} (*126#)
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOperator('ORANGE')}
                className={`p-3.5 rounded-2xl border text-start transition cursor-pointer ${
                  operator === 'ORANGE'
                    ? 'bg-orange-500/15 border-orange-500 shadow-md'
                    : 'bg-[#0b0b0e] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-orange-500 text-white text-[10px] font-extrabold">
                    OM
                  </span>
                  {operator === 'ORANGE' && <CheckCircle2 className="w-4 h-4 text-orange-400" />}
                </div>
                <div className="font-bold text-sm text-white mt-2">Orange Money</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">
                  {t.modals.payment.ussdAutoPush} (#150*50#)
                </div>
              </button>
            </div>

            {/* Debited Mobile Money Number */}
            <div className="mb-3.5">
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                {t.modals.payment.phoneToDebit} ({operator === 'MTN' ? 'MTN MoMo' : 'Orange Money'})
              </label>
              <div
                dir="ltr"
                className="flex items-center rounded-2xl bg-[#0b0b0e] border border-white/14 focus-within:border-[#e5c158] overflow-hidden"
              >
                <span className="px-3.5 py-2.5 text-xs font-bold text-zinc-400 bg-white/[0.03] border-r border-white/10 select-none">
                  +237
                </span>
                <Smartphone className="w-4 h-4 text-zinc-500 ml-3 shrink-0" />
                <input
                  type="tel"
                  value={payerPhone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder={operator === 'MTN' ? '671 23 45 67' : '691 23 45 67'}
                  className="w-full bg-transparent px-3 py-2.5 text-sm font-mono font-bold text-white placeholder-zinc-600 focus:outline-none"
                />
              </div>
            </div>

            {/* WhatsApp Number for Automatic PDF Invoice Delivery */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                {invText.whatsappLabel}
              </label>
              <div
                dir="ltr"
                className="flex items-center rounded-2xl bg-[#0b0b0e] border border-emerald-500/30 focus-within:border-emerald-400 overflow-hidden"
              >
                <span className="px-3.5 py-2.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 border-r border-white/10 select-none">
                  +237
                </span>
                <MessageCircle className="w-4 h-4 text-emerald-400 ml-3 shrink-0" />
                <input
                  type="tel"
                  value={whatsappPhone}
                  onChange={(e) => {
                    setWhatsappTouched(true);
                    setWhatsappPhone(
                      e.target.value.replace(/\D/g, '').replace(/^(?:00)?237/, '').slice(0, 9)
                    );
                  }}
                  placeholder="671 23 45 67"
                  className="w-full bg-transparent px-3 py-2.5 text-sm font-mono font-bold text-white placeholder-zinc-600 focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-zinc-400 mt-1">{invText.whatsappHint}</p>
            </div>

            {/* Merchant Account Verification Info */}
            <div className="p-3.5 rounded-2xl bg-[#0b0b0e] border border-white/[0.08] text-[11.5px] text-zinc-400 space-y-1 mb-4">
              <div className="flex items-center justify-between gap-2">
                <span>{t.modals.payment.certifiedMerchant}</span>
                <strong className="text-zinc-200 text-end">
                  {operator === 'MTN' ? CONTACT_INFO.mtnMoney.name : CONTACT_INFO.orangeMoney.name}
                </strong>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>
                  {t.modals.payment.receiverAccount} {operator} :
                </span>
                <span className="font-mono text-[#e5c158] font-bold" dir="ltr">
                  {operator === 'MTN' ? CONTACT_INFO.mtnMoney.number : CONTACT_INFO.orangeMoney.number}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/35 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-5 rounded-full bg-[#e5c158] hover:bg-[#edd074] disabled:opacity-60 text-[#0c0c0e] font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>
                    {t.modals.payment.connectingApi} ({operator})...
                  </span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {t.modals.payment.payNow} ({price})
                  </span>
                </>
              )}
            </button>
          </form>
        )}

        {step === 'USSD_PENDING' && (
          <div className="py-3 text-center space-y-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e5c158]">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>
                  {t.modals.payment.txInProgress} · {txRef}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-white">
                {paymentLink ? 'Finalisez le paiement sur CamPay' : t.modals.payment.confirmOnPhone}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                {statusLabel}
              </p>
            </div>

            <div className="space-y-2.5">
              {paymentLink && (
                <a
                  href={paymentLink}
                  target={isEmbeddedIframe ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-lg"
                >
                  <span>Ouvrir la page de paiement CamPay</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              <button
                type="button"
                disabled={verifyingNow}
                onClick={handleConfirmNow}
                className="w-full py-3 px-4 rounded-full bg-[#191922] hover:bg-[#242430] disabled:opacity-60 border border-[#4ade80]/35 text-xs font-bold text-[#4ade80] flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {verifyingNow ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4ade80]" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                )}
                <span>
                  {paymentLink
                    ? 'Vérifier si le paiement CamPay est SUCCESSFUL'
                    : t.modals.payment.enteredPinBtn}
                </span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b0b0e] border border-white/10 text-start text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{t.modals.payment.amountLabel}</span>
                <strong className="text-[#e5c158] font-bold" dir="ltr">
                  {price}
                </strong>
              </div>
              {demoCappedAmount !== null && (
                <div className="flex items-center justify-between gap-2 text-[11px] text-amber-300/90">
                  <span>Passerelle CamPay Test (Demo) :</span>
                  <strong className="font-mono" dir="ltr">
                    {demoCappedAmount} XAF
                  </strong>
                </div>
              )}
              {campayExternalRef ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-400">Référence CamPay :</span>
                  <strong
                    className="font-mono text-[11px] text-white bg-white/10 px-2 py-0.5 rounded truncate max-w-[200px]"
                    dir="ltr"
                  >
                    {campayExternalRef}
                  </strong>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">{t.modals.payment.directUssdLabel}</span>
                  <strong className="font-mono text-white bg-white/10 px-2 py-0.5 rounded" dir="ltr">
                    {ussdHint}
                  </strong>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{t.modals.payment.unlockAfterPin}</span>
                <strong className="text-[#4ade80]">{t.modals.payment.automatic100}</strong>
              </div>
            </div>
          </div>
        )}

        {step === 'COMPLETED' && (
          <div className="py-3 text-center space-y-4">
            <div className="w-15 h-15 rounded-full bg-[#133826] border border-[#22c55e]/40 text-[#4ade80] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4ade80]">
                {t.modals.payment.paymentConfirmed} ·{' '}
                {completedPayment?.invoice?.invoiceNumber || txRef}
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                {t.modals.payment.unlockedAutoTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                {itemType === 'vip'
                  ? t.modals.payment.vipSuccessDesc
                  : t.modals.payment.apkSuccessDesc}
              </p>
            </div>

            {/* Automatic WhatsApp PDF Invoice Card */}
            <div className="p-4 rounded-2xl bg-[#0b130f] border border-[#22c55e]/35 text-start space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#4ade80]">
                <FileText className="w-4 h-4 shrink-0" />
                <span>
                  {invText.invoiceReadyBadge} (
                  {completedPayment?.invoice?.invoiceNumber || `FAC-${txRef}`})
                </span>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed">
                {invText.sentToClientAndAdmin}
                {completedPayment?.invoice?.clientWhatsapp && (
                  <span className="block font-mono text-[11px] text-[#e5c158] mt-1" dir="ltr">
                    WhatsApp Client : +{completedPayment.invoice.clientWhatsapp}
                  </span>
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={invoicePdfHref}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3.5 rounded-full bg-[#191922] hover:bg-[#242432] border border-[#e5c158]/40 text-[#e5c158] text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{invText.downloadInvoiceBtn}</span>
                </a>

                <a
                  href={whatsappReceiptShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{invText.sendCopyWhatsappBtn}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onFinishAction(itemType, itemId)}
              className="w-full py-3.5 px-5 rounded-full bg-[#e5c158] hover:bg-[#edd074] text-[#0c0c0e] font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>
                {itemType === 'vip'
                  ? t.modals.payment.accessVipBtn
                  : t.modals.payment.openApkFilesBtn}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
